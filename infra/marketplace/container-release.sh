#!/usr/bin/env bash
# container-release.sh - push one s4 release to the AWS Marketplace ECR for
# the container product (prod-nimrbd77e4xfs). Implements steps 1-2 of
# docs/marketplace/listing.md "Per-release update":
#
#   1. mirror ghcr.io/abyo-software/s4:<version> as <mp-ecr>/abyo-software/s4:<version>-<rev>
#      (multi-arch index rebuilt from the per-platform manifests only, so
#      provenance/SBOM attestation manifests are not copied - the
#      Marketplace scanner rejects "unknown/unknown" platforms)
#   2. build the Marketplace chart variant (name s4-helm, image baked to the
#      Marketplace ECR, renders without --set) and push it as
#      oci://<mp-ecr>/abyo-software/s4-helm:<chart-version>
#
# Requires: aws (credentials for the seller account), docker with buildx,
# helm >= 3.8, python3 with PyYAML, jq. Run from the repo root at tag
# v<version>. Does not touch the Catalog API - see changeset.py for that.
#
#   MP_PRODUCT_CODE=<code> ./infra/marketplace/container-release.sh 1.5.3 0.6.0 [rev]
#
# MP_PRODUCT_CODE: the container product's product code (Catalog API
# describe-entity prod-nimrbd77e4xfs -> Description.ProductCode, or copy it
# from the previous chart: helm show values oci://<mp-ecr>/abyo-software/s4-helm --version 0.3.6).
set -euo pipefail

version="${1:?usage: container-release.sh <app-version> <chart-version> [rev]}"
chart_version="${2:?usage: container-release.sh <app-version> <chart-version> [rev]}"
rev="${3:-1}"
: "${MP_PRODUCT_CODE:?set MP_PRODUCT_CODE}"

mp_registry=709825985650.dkr.ecr.us-east-1.amazonaws.com
mp_image="$mp_registry/abyo-software/s4"
mp_tag="${version}-${rev}"
src="ghcr.io/abyo-software/s4:${version}"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

grep -q "^appVersion: \"${version}\"" charts/s4/Chart.yaml \
  || { echo "charts/s4 appVersion is not ${version} - check out tag v${version}" >&2; exit 1; }
grep -q "^version: ${chart_version}\$" charts/s4/Chart.yaml \
  || { echo "charts/s4 version is not ${chart_version}" >&2; exit 1; }

aws ecr get-login-password --region us-east-1 \
  | docker login --username AWS --password-stdin "$mp_registry"
aws ecr get-login-password --region us-east-1 \
  | helm registry login --username AWS --password-stdin "$mp_registry"

# --- 1. image ---------------------------------------------------------------
platform_refs=()
while read -r d; do platform_refs+=("$src@$d"); done < <(
  docker buildx imagetools inspect --raw "$src" \
    | jq -r '.manifests[] | select(.platform.os != "unknown") | .digest')
[ "${#platform_refs[@]}" -ge 2 ] || { echo "expected amd64+arm64 manifests in $src" >&2; exit 1; }
docker buildx imagetools create -t "$mp_image:$mp_tag" "${platform_refs[@]}"
image_digest="$(docker buildx imagetools inspect "$mp_image:$mp_tag" --format '{{json .Manifest}}' | jq -r .digest)"
echo "image  $mp_image:$mp_tag  $image_digest"

# --- 2. chart variant -------------------------------------------------------
cp -r charts/s4 "$work/s4-helm"
python3 - "$work/s4-helm" "$mp_image" "$mp_tag" "$MP_PRODUCT_CODE" <<'PY'
import sys, yaml, pathlib
root, repo, tag, code = sys.argv[1:]
root = pathlib.Path(root)
chart = yaml.safe_load((root / "Chart.yaml").read_text(encoding="utf-8"))
chart["name"] = "s4-helm"
(root / "Chart.yaml").write_text(yaml.safe_dump(chart, sort_keys=False), encoding="utf-8")
v = yaml.safe_load((root / "values.yaml").read_text(encoding="utf-8"))
v["image"]["repository"] = repo
v["image"]["tag"] = tag
v["backend"]["endpointUrl"] = "https://s3.us-east-1.amazonaws.com"
v["serviceAccount"]["create"] = False
v["serviceAccount"]["name"] = "s4"
v["marketplace"]["productCode"] = code
v["marketplace"]["usageDimension"] = "PID1"
# 1.5.3: the buyer creates this Secret before install (UsageInstructions).
v["auth"]["existingSecret"] = "s4-client-credentials"
(root / "values.yaml").write_text(yaml.safe_dump(v, sort_keys=False), encoding="utf-8")
PY
helm lint "$work/s4-helm"
helm template s4 "$work/s4-helm" >/dev/null
helm package "$work/s4-helm" -d "$work"
helm push "$work/s4-helm-${chart_version}.tgz" "oci://$mp_registry/abyo-software" 2>&1 | tee "$work/push.log"  # helm prints Pushed/Digest on stderr
chart_digest="$(grep -o 'sha256:[0-9a-f]*' "$work/push.log" | tail -1)"
echo "chart  $mp_registry/abyo-software/s4-helm:$chart_version  $chart_digest"

cat <<EOF

Next: python3 infra/marketplace/changeset.py container-add \\
        --previous <describe-change-set JSON of the last container AddDeliveryOptions> \\
        --image $mp_image:$mp_tag --chart $mp_registry/abyo-software/s4-helm:$chart_version \\
        --version-title $version > add.json
      aws marketplace-catalog start-change-set --catalog AWSMarketplace \\
        --change-set "file://add.json" --change-set-name "s4 $version container"
EOF
