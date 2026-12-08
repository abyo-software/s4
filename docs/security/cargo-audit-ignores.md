# cargo audit — accepted advisory ignores

`cargo audit` is gated as a hard merge-block in CI
(`.github/workflows/ci.yml::security-audit`). The job runs:

```
cargo audit \
  --ignore RUSTSEC-2025-0134 \
  --ignore RUSTSEC-2026-0387 \
  --ignore RUSTSEC-2026-0435
```

Each ignore is an **accepted risk** with the rationale + mitigation
+ upstream-tracking documented here. Removing an ignore from the CI
list MUST happen the moment its upstream fix lands; this doc is the
record of *why* each one is still here.

The titles below match `cargo audit` output exactly; the
"Reachable from S4" line cites the actual dep path verified with
`cargo tree -i <crate>@<version>`.

## Resolved ignores

- **RUSTSEC-2026-0098 / 2026-0099 / 2026-0104** (`rustls-webpki 0.101.7`, three
  CVEs on the legacy rustls 0.21 TLS path pulled transitively by the AWS SDK) —
  **removed 2026-07-06** (issue #91). The legacy path turned out to be
  feature-gated, not hard-wired: the aws-sdk crates' default `rustls` feature
  maps to `aws-smithy-runtime/tls-rustls` (rustls 0.21 / hyper 0.14 legacy
  connector), while TLS is actually served by `default-https-client`
  (rustls 0.23). Setting `default-features = false` on `aws-sdk-s3` (workspace
  + `crates/s3s-aws`), `aws-sdk-kms`, `aws-sdk-sns`, `aws-sdk-sqs` and
  `aws-sdk-marketplacemetering` — keeping their remaining default features —
  drops rustls 0.21 / rustls-webpki 0.101.7 / hyper-rustls 0.24 /
  tokio-rustls 0.24 from `Cargo.lock` entirely. Verified:
  `cargo tree -i rustls-webpki@0.101.7` → no matching package; only
  rustls-webpki 0.103.x remains.

## RUSTSEC-2025-0134 — rustls-pemfile is unmaintained

| Field | Value |
|---|---|
| Crate | `rustls-pemfile 2.x` (currently pinned at `2.2.0` per Cargo.lock; declared in `crates/s4-server/Cargo.toml` as `rustls-pemfile = "2"`). |
| Severity | Unmaintained warning (not an exploitable advisory; the crate's API surface still works correctly, but upstream is no longer actively patched). |
| Reachable from S4 | Yes, runtime dependency of `s4-server`. Used in `crates/s4-server/src/tls.rs` at lines 32, 38, 63, 68 to load the PEM-encoded TLS certificate + private key for the HTTPS listener (`--tls-cert` + `--tls-key` flags). NOT dev-only — this is on the production HTTPS startup path. |
| Why ignored | "Unmaintained" is a caretaker advisory, not an exploit notice. The crate's parsing logic has been stable for years; there is no known bug. The replacement is `rustls-pki-types`'s PEM parser, but the migration touches our `tls.rs` and is scoped for v1.x. |
| Mitigation | The TLS cert + key files are operator-controlled (paths passed via `--tls-cert` + `--tls-key`, read at startup). PEM input is therefore trusted operator-controlled material, not adversary-controlled — even a hypothetical parsing bug in rustls-pemfile would not be reachable from an unauthenticated network attacker. The risk window is closer to "operator misconfigures their own TLS material" than a remote vulnerability. |
| Upstream tracking | Issue #92 in this repo (migrate `tls.rs` to `rustls-pki-types`'s PEM API). |
| Re-evaluate by | When the migration to `rustls-pki-types` lands in v1.x. |

## RUSTSEC-2026-0387 — crypto-bigint: multiple timing variability issues in operations intended to be constant-time

| Field | Value |
|---|---|
| Crate | `crypto-bigint 0.4.9` and `0.5.5` (patched: `>= 0.7.6`, a semver-incompatible major). |
| Severity | Timing side channel (no fixed version reachable inside the current semver ranges). |
| Reachable from S4 | Transitive only, two paths. (a) The AWS SDK's SigV4a *signer*: `crypto-bigint 0.4.9` ← `elliptic-curve 0.12` ← `ecdsa 0.14` ← `p256 0.11` ← `aws-sigv4 1.4.x` (`sigv4a` feature, enabled by `aws-runtime`), and `crypto-bigint 0.5.5` ← `aws-sigv4` directly. (b) `crypto-bigint 0.5.5` ← `elliptic-curve 0.13` ← `p256 0.13`, which `s4-server` uses in `src/sigv4a.rs` to *verify* incoming SigV4a (ECDSA P-256) signatures when `--sigv4a-credentials` is set. S4 never calls crypto-bigint directly. |
| Why ignored | No release in the current semver ranges is fixed. Newer `aws-sigv4` releases still depend on the old P-256 stack, need rustc 1.94.1 (above the 1.92 MSRV) and conflict with the `hmac = "=0.13.0-rc.5"` pin in the vendored `s3s` crate, so clearing path (a) would mean forking the AWS SDK dependency graph (policy condition 1). Moving path (b) to `p256 0.14` alone would not clear the advisory while (a) remains. |
| Mitigation | Path (a): S4 signs backend requests with plain SigV4 (HMAC-SHA256) against a single configured endpoint; no S4 code path selects SigV4a signing, and a client-side timing leak would need an attacker able to time S4's own outgoing signing. Path (b): ECDSA *verification* only processes public data (the client's public key, the message and the signature); no secret scalar is involved, so timing variability there does not expose key material. |
| Upstream tracking | aws-sdk-rust moving `aws-sigv4`'s `sigv4a` feature to a `crypto-bigint >= 0.7` stack; then bump `p256` / `ecdsa` in `crates/s4-server/Cargo.toml` to the matching release. |
| Re-evaluate by | **2027-03-08**, or as soon as an `aws-sigv4` release compatible with our MSRV and `s3s` pins drops crypto-bigint < 0.7. |

## RUSTSEC-2026-0435 — thrift: unbounded memory allocation in binary protocol `read_bytes`

| Field | Value |
|---|---|
| Crate | `thrift 0.17.0` (patched: `>= 0.23.0`). |
| Severity | Denial of service (memory exhaustion) when decoding a crafted Thrift payload. |
| Reachable from S4 | Only with the **off-by-default** `parquet-recompact` feature of `s4-server`: `thrift 0.17` ← `parquet 55` (Parquet footer metadata decoding). The default build, the published container images and the Helm chart do not enable the feature, so `thrift` is not compiled into them. |
| Why ignored | The fix requires `parquet >= 57.3.3` (a semver-major bump of `parquet` + `arrow` from 55), which is an API migration of `s4 parquet-recompact`, not a lockfile update. |
| Mitigation | `s4 parquet-recompact` is an operator-invoked offline batch command, not a network-facing code path: a hostile Parquet object can at worst make that one batch process run out of memory, it cannot affect the gateway. Operators can restrict the command to buckets they control. |
| Upstream tracking | This repo: bump `parquet` / `arrow` to >= 57.3.3 (also clears the `arrow-data` / `parquet` *unsound* warnings RUSTSEC-2026-0442 / RUSTSEC-2026-0595). |
| Re-evaluate by | **2027-03-08**, or when the parquet/arrow bump lands. |

## Policy: when to add a new ignore

A new ignore is added **only when all three** hold:

1. The advisory is reachable from S4 only through a transitive
   dependency that we cannot bump without forking an upstream
   maintained by a stable, responsive third party (= AWS SDK,
   rustls workspace, hyper, tokio).
2. The threat model document
   [`docs/security/threat-model.md`](threat-model.md) describes a
   mitigation (typically: the vulnerable code path is unreachable
   in the deployments S4 ships Helm / Docker manifests for).
3. The upstream fix is tracked (GitHub / GitLab issue link).

If any of (1)–(3) does not hold, the advisory **must** trigger a
release-blocker, not an ignore.

## Removing an ignore

When an upstream bump lands:

1. Drop the `--ignore RUSTSEC-XXXX-XXXX` line from
   `.github/workflows/ci.yml::security-audit`.
2. Drop the section from this file.
3. Bump the affected dependency in `Cargo.toml`.
4. Verify `cargo audit` is clean without the ignore.
5. Note the drop in `CHANGELOG.md` under `### Security`.

## Verification

To re-verify the facts in this doc:

```
cargo audit --json | jq '.vulnerabilities.list[].advisory.title, .warnings.unmaintained[].advisory.title'
cargo tree -i rustls-webpki@0.101.7
cargo tree -i rustls-pemfile
grep -n rustls-pemfile crates/s4-server/Cargo.toml
grep -rn 'rustls_pemfile' crates/s4-server/src/
```
