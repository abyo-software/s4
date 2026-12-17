# Security Policy

## Reporting a vulnerability

S4 handles untrusted byte streams (S3 object bodies, sidecar indices, multipart
frames) and is intended for production deployment in front of paid AWS S3
buckets. We take security seriously and welcome coordinated disclosure.

**Please do not open a public GitHub issue for vulnerabilities.**

Instead, report it privately through GitHub private vulnerability reporting:
**<https://github.com/abyo-software/s4/security/advisories/new>**. If you
cannot use GitHub, email **contact@abyo.net** instead. Please include:

- A description of the vulnerability
- Steps to reproduce (or a minimal proof-of-concept)
- Affected versions / commits
- Any suggested mitigation

We aim to acknowledge within **3 business days** and provide an initial
assessment within **7 days**. Critical issues will be fixed and disclosed
within **30 days**; lower-severity issues within **90 days**.

We follow a coordinated disclosure model and credit reporters in the security
advisory unless requested otherwise.

## Supported versions

S4 is at **v1.0** with a SemVer-stable surface (see [README.md §Stability](README.md#stability--v10-guarantees)). We provide security fixes for the **latest minor release on the v1.x line** plus the previous minor (rolling window of two minors). Patch releases (e.g. v1.0.1) are cut from the affected minor's release branch. The `main` branch always carries the most recent fixes; if you need a fix that hasn't been backported yet, file an issue and we'll prioritize the backport.

## Security advisories

| Advisory | Affected | Fixed | Summary |
|---|---|---|---|
| [GHSA-wqj5-2f9g-wm79](https://github.com/abyo-software/s4/security/advisories/GHSA-wqj5-2f9g-wm79) (CVE requested) | s4-server 1.4.1 – 1.5.2 (container images, Helm chart, AWS Marketplace container / AMI, source builds) | 1.5.3 | The S3 listener did not verify SigV2 / SigV4 signatures: `run_server()` installed `AcceptAnyAuth` with signature verification skipped, unconditionally. Anyone able to reach the listener could read, overwrite and delete every object the gateway's backend credentials reach, using a made-up access key and signature; `--policy` / `--rate-limit` principals were caller-chosen. 1.5.3 verifies signatures by default against configured client credentials (`--credentials` / `S4_ACCESS_KEY_ID`) and refuses to start without them. The vendored s3s also gained signed-header coverage checks, an algorithm check and a 15-minute `x-amz-date` replay window. Reported by Oren Yomtov. |

## Known hardening

The current codebase has shipped these security-relevant fixes:

| Issue | Class | Mitigation | Discovery |
|---|---|---|---|
| `FrameIter` infinite-loop on 1-byte input | DoS | `fused: bool` flag; iterator stops returning Err after first error | proptest fuzz |
| `cpu_zstd::decompress` zstd bomb | OOM-DoS | `Decoder + take(manifest.original_size + 1024)` caps output regardless of attacker manifest | added defensively + verified by `cpu_zstd_bomb_caps_at_manifest_size` proptest |
| Range GET on S4-managed object before sidecar support | Silent corruption | `InvalidRange` reject (Phase 1) → sidecar frame index (Phase 2.1) | manual review |
| `copy_object` with `MetadataDirective::REPLACE` | Silent corruption | source `s4-*` metadata force-merged into destination | manual review + E2E test |
| SigV2 / SigV4 signatures not verified (1.4.1 – 1.5.2) | Authentication bypass | 1.5.3: `SimpleAuth` against operator-configured client credentials by default; fail-closed boot without credentials; NoVerify only via `--insecure-skip-signature-verification` (logged at ERROR) | external report (Oren Yomtov) |
| Client-chosen `SignedHeaders` let unsigned headers through (e.g. presigned PUT + `x-amz-copy-source` → CopyObject) | Request tampering | 1.5.3 / vendored s3s 0.13.0-s4.2: `host` and every `x-amz-*` header must be signed; signed headers must be present | external report (Oren Yomtov) |
| Header-signed requests valid forever | Replay | 1.5.3: `x-amz-date` must be within ±15 min (`RequestTimeTooSkewed`) | external report (Oren Yomtov) |

## Threat model

S4 assumes:

- The **backend S3 bucket** is trusted (you own it / IAM-controlled).
- The **client** is authenticated: SigV2 / SigV4 signatures (header and
  presigned URL) are verified by the vendored `s3s` against the client
  credentials the operator configures (`--credentials FILE` /
  `S4_ACCESS_KEY_ID` + `S4_SECRET_ACCESS_KEY`), and SigV4a by
  `crate::sigv4a` against `--sigv4a-credentials`. The server refuses to
  start without client credentials. **Exception:** with
  `--insecure-skip-signature-verification` no client authentication takes
  place and the network boundary is the only control. **s4-server 1.4.1 –
  1.5.2 behaved that way unconditionally** (see the advisory above).
- **Client credentials are not backend credentials.** The gateway talks to
  the backend with its own SDK credential chain; every authenticated
  client can reach everything those backend credentials reach, subject to
  `--policy`.
- The **sidecar `<key>.s4index`** may be tampered with by an attacker who
  has write access to the backend bucket — S4 must still fail safely
  (no OOM, no out-of-bounds reads).
- The **manifest in S3 metadata** may be tampered with — same constraint.
- The **frame headers** in the object body may be tampered with — same.

S4 does **not** currently provide:

- End-to-end encryption (use `SSE-S3` / `SSE-KMS` on the backend bucket)
- Authentication beyond static client key pairs (`SimpleAuth` over the
  `--credentials` set; no STS / IAM federation; multi-tenant IAM is
  Phase 3)
- Client-side anti-replay protection (covered by SigV4 timestamp + S3 backend)

## Fuzz infrastructure

S4 runs continuous fuzz testing as part of CI:

- **Per-push CI**: `cargo test` + `PROPTEST_CASES=10000` stress run (~1.3 min)
- **Nightly fuzz**: `PROPTEST_CASES=1000000` (~6 h) + `cargo-bolero` libfuzzer
  coverage-guided fuzz on 5 parser targets (30 min/target matrix). Nightly
  runs before 2026-12-17 did not fuzz: the bolero step exited on a
  cargo-bolero CLI error that was not reported as a failure (fixed in #158).

A crash or fuzzer error fails the nightly run. This repository is public, so
crash inputs are not published (no crash artifacts, no automatic issue);
crashes are reproduced with a local run. See [docs/testing.md](docs/testing.md)
for the test and fuzz tiers.

## See also

- [LICENSE](LICENSE) — Apache-2.0
- [NOTICE](NOTICE) — third-party attributions
- [CONTRIBUTING.md](CONTRIBUTING.md) — development setup
