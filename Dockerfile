# S4 (CPU build) — multi-stage Dockerfile
#
# Build:
#   docker build -t s4:cpu .
# Run (S4_ACCESS_KEY_ID / S4_SECRET_ACCESS_KEY are the client key pair S3
# clients sign with; S4 verifies every signature and will not start without
# client credentials — see SECURITY.md):
#   docker run --rm -p 8014:8014 \
#     -e S4_ACCESS_KEY_ID=... -e S4_SECRET_ACCESS_KEY=... \
#     s4:cpu --endpoint-url https://s3.us-east-1.amazonaws.com --host 0.0.0.0
#
# For GPU build see Dockerfile.gpu.

# ---- builder ----
FROM rust:1.95-slim-bookworm AS builder
WORKDIR /usr/src/s4

# build deps for zstd-sys + ring/openssl-free TLS via rustls
RUN apt-get update && apt-get install -y --no-install-recommends \
    pkg-config build-essential ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Cache deps separately for fast rebuilds
COPY Cargo.toml Cargo.lock ./
COPY crates ./crates
COPY scripts ./scripts

RUN cargo build --release -p s4-server --bin s4

# ---- runtime ----
FROM debian:bookworm-slim
# `wget` is consumed by the HEALTHCHECK below — debian-slim does not ship
# either wget or curl out of the box, so without this install the
# healthcheck CMD would exit 127 and Docker / `compose` would mark the
# container unhealthy on every probe even when the gateway is serving
# `/health` happily. `ca-certificates` is needed by the s4 binary's
# rustls HTTPS path when talking to the real S3 backend.
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates wget \
    && rm -rf /var/lib/apt/lists/*

COPY --from=builder /usr/src/s4/target/release/s4 /usr/local/bin/s4
COPY LICENSE NOTICE docs/THIRD_PARTY_LICENSES.html /usr/share/doc/s4/

# Run as non-root
RUN useradd -r -u 10001 s4
USER s4

EXPOSE 8014
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD wget -qO- http://localhost:8014/health || exit 1

ENTRYPOINT ["/usr/local/bin/s4"]
CMD ["--host", "0.0.0.0", "--port", "8014", "--log-format", "json"]
