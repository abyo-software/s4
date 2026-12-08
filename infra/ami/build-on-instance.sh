#!/usr/bin/env bash
# build-on-instance.sh - provision an AMI build instance for the S4
# Marketplace AMI listings. Run ON the temporary build instance as root,
# from a copy of infra/ami/ (see security-drafts/MARKETPLACE-AMI-PLAN.md or
# docs/marketplace/listing.md "Per-release update" for the host-side steps:
# launch, copy, run, stop, create-image, terminate).
#
#   sudo ./build-on-instance.sh gpu 1.5.3   # on the DL Base GPU AMI (AL2023)
#   sudo ./build-on-instance.sh cpu 1.5.3   # on stock Amazon Linux 2023
#
# The script installs the pinned image, the systemd units and the operator
# README, then hardens the instance for imaging. It NEVER writes client
# credentials into the image: /etc/s4/client-credentials.env is generated
# (or supplied by Quick Launch UserData) on the buyer's first boot.
#
# After it finishes, do not log in again: stop the instance from the host
# and run `aws ec2 create-image --no-reboot`.
set -euo pipefail

flavor="${1:?usage: build-on-instance.sh <gpu|cpu> <version>}"
version="${2:?usage: build-on-instance.sh <gpu|cpu> <version>}"
here="$(cd "$(dirname "$0")" && pwd)"

case "$flavor" in
  gpu) image="ghcr.io/abyo-software/s4:${version}-gpu"; codec=nvcomp-zstd; gpu=1 ;;
  cpu) image="ghcr.io/abyo-software/s4:${version}";     codec=cpu-zstd;    gpu=0 ;;
  *) echo "flavor must be gpu or cpu" >&2; exit 2 ;;
esac

[ "$(id -u)" = 0 ] || { echo "run as root" >&2; exit 1; }

# --- docker -----------------------------------------------------------------
if ! command -v docker >/dev/null 2>&1; then
  dnf install -y docker
fi
systemctl enable --now docker

if [ "$gpu" = 1 ]; then
  # The DL Base GPU AMI ships the NVIDIA driver + container toolkit. The
  # builder itself is a CPU type, so only check the toolkit is installed.
  if ! command -v nvidia-ctk >/dev/null 2>&1; then
    echo "WARNING: nvidia-ctk not found - is this the DL Base GPU AMI?" >&2
  fi
fi

docker pull "$image"
digest="$(docker image inspect --format '{{index .RepoDigests 0}}' "$image")"
echo "pulled $digest"

# Smoke: 1.5.3+ must refuse to start without client credentials. On a CPU
# builder the GPU image still runs its CPU fallback for this check.
if docker run --rm "$image" --host 127.0.0.1 --port 18014 \
     --endpoint-url https://s3.amazonaws.com >/tmp/s4-smoke.log 2>&1; then
  echo "ERROR: image started without client credentials - wrong image?" >&2
  exit 1
fi
grep -qi 'credential' /tmp/s4-smoke.log || {
  echo "ERROR: unexpected failure mode:" >&2; cat /tmp/s4-smoke.log >&2; exit 1; }
rm -f /tmp/s4-smoke.log

# --- files ------------------------------------------------------------------
install -d -m 755 /etc/s4
install -m 755 "$here/files/s4-ensure-credentials" /usr/local/sbin/s4-ensure-credentials
install -m 755 "$here/files/s4-run" /usr/local/sbin/s4-run
install -m 644 "$here/files/s4-credentials.service" /etc/systemd/system/s4-credentials.service
install -m 644 "$here/files/s4.service" /etc/systemd/system/s4.service
install -m 644 -o ec2-user -g ec2-user "$here/files/README-S4.txt" /home/ec2-user/README-S4.txt

cat >/etc/s4/s4.env <<EOF
# S4 gateway settings (AMI defaults). Edit, then: sudo systemctl restart s4
# Client credentials live in /etc/s4/client-credentials.env (not here).
S4_IMAGE=${digest}
S4_VERSION=${version}
S4_GPU=${gpu}
S4_HOST=0.0.0.0
S4_PORT=8014
S4_CODEC=${codec}
S4_DISPATCHER=sampling
S4_LOG_FORMAT=json
# Leave empty to use https://s3.<instance-region>.amazonaws.com
S4_BACKEND_ENDPOINT=
# Extra gateway flags, space separated (e.g. --policy ...)
S4_EXTRA_ARGS=
EOF
chmod 644 /etc/s4/s4.env

systemctl daemon-reload
systemctl enable s4-credentials.service s4.service

# --- end-to-end check on the builder (credentials generated, then wiped) ----
systemctl start s4.service
ok=0
for _ in $(seq 1 30); do
  if curl -fsS -m 2 http://127.0.0.1:8014/health >/dev/null 2>&1; then ok=1; break; fi
  sleep 2
done
systemctl stop s4.service
[ "$ok" = 1 ] || { echo "ERROR: s4 did not become healthy" >&2; journalctl -u s4 --no-pager | tail -50 >&2; exit 1; }
echo "s4 health OK on the builder"

# --- harden for imaging -----------------------------------------------------
rm -f /etc/s4/client-credentials.env /etc/s4/runtime.env /etc/s4/.cred.*
docker ps -aq | xargs -r docker rm -f
rm -f /home/ec2-user/.ssh/authorized_keys /root/.ssh/authorized_keys
rm -f /etc/ssh/ssh_host_*            # regenerated on next boot (sshd-keygen)
rm -f /home/ec2-user/.bash_history /root/.bash_history
journalctl --rotate && journalctl --vacuum-time=1s || true
find /var/log -type f \( -name '*.log' -o -name 'messages*' -o -name 'secure*' \) -exec truncate -s 0 {} +
cloud-init clean --logs --seed
rm -rf /tmp/* /var/tmp/*

echo "DONE flavor=$flavor version=$version image=$digest"
echo "Log out now (history -c), stop the instance from the host, then create-image --no-reboot."
