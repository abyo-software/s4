#!/usr/bin/env bash
# Regenerate docs/THIRD_PARTY_LICENSES.html and fail if the committed copy
# is stale. The report covers the GPU feature superset (nvcomp-gpu adds
# cudarc + libloading), so one file serves both the CPU and GPU images.
#
#   scripts/check-third-party-licenses.sh          # check (CI)
#   scripts/check-third-party-licenses.sh --write  # regenerate in place
set -euo pipefail
cd "$(dirname "$0")/.."
out=docs/THIRD_PARTY_LICENSES.html
tmp=$(mktemp)
trap 'rm -f "$tmp"' EXIT
cargo about generate --locked --features s4-server/nvcomp-gpu about.hbs -o "$tmp"
if [[ "${1:-}" == "--write" ]]; then
  cp "$tmp" "$out"
  echo "wrote $out"
elif ! diff -q "$tmp" "$out" >/dev/null; then
  echo "error: $out is stale; run scripts/check-third-party-licenses.sh --write" >&2
  diff -u "$out" "$tmp" | head -40 >&2 || true
  exit 1
else
  echo "$out is up to date"
fi
