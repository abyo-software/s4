#!/usr/bin/env bash
# Regenerate docs/THIRD_PARTY_LICENSES.html and fail if the committed copy
# is stale. The report covers the GPU feature superset (nvcomp-gpu adds
# cudarc + libloading), so one file serves both the CPU and GPU images.
# Dev-dependencies are excluded and targets are set in about.toml.
#
#   scripts/check-third-party-licenses.sh          # check (CI)
#   scripts/check-third-party-licenses.sh --write  # regenerate in place
#
# The page is cargo-about's report plus the notices cargo-about does not
# render (scripts/third_party_notices.py): NOTICE/COPYRIGHT/AUTHORS files,
# every license file a crate ships (including bundled C code such as zstd,
# AWS-LC and ring's BoringSSL parts), and the real license text where
# cargo-about fell back to a generic template with <year>/<owner>
# placeholders. Reviewed upstream copies for crates that ship no license
# file, and the SHA-256 review pins for bundled license files, live in
# third-party-licenses/. Generation runs offline against Cargo.lock.
set -euo pipefail
# Generated with cargo-about 0.9.0 (install: cargo install cargo-about
# --locked --version =0.9.0 --features cli); other versions change the text.
v=$(cargo about --version 2>/dev/null || true)
[[ "$v" == "cargo-about 0.9.0" ]] || { echo "error: need cargo-about 0.9.0, found '${v:-none}'" >&2; exit 1; }
cd "$(dirname "$0")/.."

mode=check
case "${1:-}" in
  "") ;;
  --write) mode=write ;;
  *) echo "usage: $0 [--write]" >&2; exit 2 ;;
esac

out=docs/THIRD_PARTY_LICENSES.html
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

# Make sure every crate source is in the local registry, then generate
# fully offline against the locked graph.
cargo fetch --locked >/dev/null
args=(--frozen --fail -c about.toml --features s4-server/nvcomp-gpu)
cargo about generate "${args[@]}" --format json -o "$tmp/about.json"
cargo about generate "${args[@]}" -o "$tmp/about.html" about.hbs
python3 scripts/third_party_notices.py --self-test >/dev/null
python3 scripts/third_party_notices.py "$tmp/about.json" "$tmp/about.html" \
  third-party-licenses > "$tmp/THIRD_PARTY_LICENSES.html"

if [[ "$mode" == write ]]; then
  cp "$tmp/THIRD_PARTY_LICENSES.html" "$out"
  echo "wrote $out"
elif ! diff -q "$tmp/THIRD_PARTY_LICENSES.html" "$out" >/dev/null; then
  echo "error: $out is stale; run scripts/check-third-party-licenses.sh --write" >&2
  diff -u "$out" "$tmp/THIRD_PARTY_LICENSES.html" | head -40 >&2 || true
  exit 1
else
  echo "$out is up to date"
fi
