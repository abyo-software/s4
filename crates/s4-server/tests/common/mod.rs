//! Shared helpers for the MinIO-backed integration tests.
//!
//! `testcontainers-modules`' `MinIO` image defaults to
//! `minio/minio:RELEASE.2025-02-28T09-55-16Z`, which is no longer
//! pullable: the `minio/minio` repository on Docker Hub now answers
//! 401 / "pull access denied" and `quay.io/minio/minio` requires auth.
//! We keep the module (same `server /data` command, env vars and
//! readiness probe) but point it at the community-maintained MinIO
//! build published as `pgsty/minio`, which ships the same binary,
//! entrypoint and ports. Pinned to a release tag so CI is reproducible;
//! keep in sync with `MINIO_IMAGE` in `.github/workflows/ci.yml`.

use testcontainers_modules::minio::MinIO;
use testcontainers_modules::testcontainers::{ContainerRequest, ImageExt};

pub const MINIO_IMAGE_NAME: &str = "pgsty/minio";
pub const MINIO_IMAGE_TAG: &str = "RELEASE.2026-08-04T00-00-00Z";

/// A `MinIO` container request using the pinned, pullable image.
pub fn minio() -> ContainerRequest<MinIO> {
    MinIO::default()
        .with_name(MINIO_IMAGE_NAME)
        .with_tag(MINIO_IMAGE_TAG)
}
