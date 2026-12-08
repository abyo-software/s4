//! 1.5.3 security fix: client signature verification, end to end over HTTP.
//!
//! s4-server 1.4.1 – 1.5.2 accepted any SigV2 / SigV4 signature from any
//! access key (`AcceptAnyAuth` + NoVerify, installed unconditionally in
//! `run_server`). These tests wire the listener exactly as `run_server`
//! does — `s4_server::client_auth::apply` on an `S3ServiceBuilder`, wrapped
//! in `HealthRouter` — around a counting stub backend, and drive it with the
//! independent `aws-sdk-s3` signer and with raw forged requests.
//!
//! The last tests spawn the real `s4` binary to check the boot-time
//! fail-closed behaviour.
//!
//! No Docker / network access needed.

use std::sync::Arc;
use std::sync::atomic::{AtomicUsize, Ordering};
use std::time::Duration;

use aws_sdk_s3::config::{BehaviorVersion, Credentials, Region};
use aws_sdk_s3::presigning::PresigningConfig;
use hyper_util::rt::{TokioExecutor, TokioIo};
use hyper_util::server::conn::auto::Builder as ConnBuilder;
use s3s::dto::{GetObjectInput, GetObjectOutput, PutObjectInput, PutObjectOutput};
use s3s::service::S3ServiceBuilder;
use s3s::{S3, S3Request, S3Response, S3Result};
use s4_server::client_auth::{self, ClientAuthMode, ClientCredentials};
use s4_server::routing::HealthRouter;
use tokio::net::TcpListener;

const CLIENT_AK: &str = "AKIAS4CLIENT0000001";
const CLIENT_SK: &str = "s4-client-secret/0123456789abcdefghij";

#[derive(Default)]
struct Stub {
    calls: AtomicUsize,
    copies: AtomicUsize,
}

#[async_trait::async_trait]
impl S3 for Stub {
    async fn get_object(
        &self,
        _req: S3Request<GetObjectInput>,
    ) -> S3Result<S3Response<GetObjectOutput>> {
        self.calls.fetch_add(1, Ordering::SeqCst);
        Ok(S3Response::new(GetObjectOutput::default()))
    }

    async fn put_object(
        &self,
        _req: S3Request<PutObjectInput>,
    ) -> S3Result<S3Response<PutObjectOutput>> {
        self.calls.fetch_add(1, Ordering::SeqCst);
        Ok(S3Response::new(PutObjectOutput::default()))
    }

    async fn copy_object(
        &self,
        _req: S3Request<s3s::dto::CopyObjectInput>,
    ) -> S3Result<S3Response<s3s::dto::CopyObjectOutput>> {
        self.calls.fetch_add(1, Ordering::SeqCst);
        self.copies.fetch_add(1, Ordering::SeqCst);
        Ok(S3Response::new(s3s::dto::CopyObjectOutput::default()))
    }

    async fn create_bucket(
        &self,
        _req: S3Request<s3s::dto::CreateBucketInput>,
    ) -> S3Result<S3Response<s3s::dto::CreateBucketOutput>> {
        self.calls.fetch_add(1, Ordering::SeqCst);
        Ok(S3Response::new(s3s::dto::CreateBucketOutput::default()))
    }
}

/// Stub handle shared with the server (the service builder takes the S3
/// impl by value, so hand it an `Arc` wrapper).
struct Shared(Arc<Stub>);

#[async_trait::async_trait]
impl S3 for Shared {
    async fn get_object(
        &self,
        req: S3Request<GetObjectInput>,
    ) -> S3Result<S3Response<GetObjectOutput>> {
        self.0.get_object(req).await
    }
    async fn put_object(
        &self,
        req: S3Request<PutObjectInput>,
    ) -> S3Result<S3Response<PutObjectOutput>> {
        self.0.put_object(req).await
    }
    async fn copy_object(
        &self,
        req: S3Request<s3s::dto::CopyObjectInput>,
    ) -> S3Result<S3Response<s3s::dto::CopyObjectOutput>> {
        self.0.copy_object(req).await
    }
    async fn create_bucket(
        &self,
        req: S3Request<s3s::dto::CreateBucketInput>,
    ) -> S3Result<S3Response<s3s::dto::CreateBucketOutput>> {
        self.0.create_bucket(req).await
    }
}

fn verify_mode() -> ClientAuthMode {
    let creds = ClientCredentials::from_json(
        &format!(r#"[{{"access_key_id":"{CLIENT_AK}","secret_access_key":"{CLIENT_SK}"}}]"#),
        "test",
    )
    .expect("creds");
    ClientAuthMode::Verify(creds)
}

async fn spawn(mode: &ClientAuthMode) -> (String, Arc<Stub>) {
    let stub = Arc::new(Stub::default());
    let mut b = S3ServiceBuilder::new(Shared(Arc::clone(&stub)));
    client_auth::apply(&mut b, mode);
    let service = HealthRouter::new(b.build(), None);

    let listener = TcpListener::bind("127.0.0.1:0").await.expect("bind");
    let local = listener.local_addr().expect("addr");
    tokio::spawn(async move {
        let http = ConnBuilder::new(TokioExecutor::new());
        loop {
            let Ok((socket, _)) = listener.accept().await else {
                break;
            };
            let conn = http
                .serve_connection(TokioIo::new(socket), service.clone())
                .into_owned();
            tokio::spawn(async move {
                let _ = conn.await;
            });
        }
    });
    (format!("http://{local}"), stub)
}

fn sdk_client(endpoint: &str, ak: &str, sk: &str) -> aws_sdk_s3::Client {
    let conf = aws_sdk_s3::Config::builder()
        .behavior_version(BehaviorVersion::latest())
        .endpoint_url(endpoint)
        .credentials_provider(Credentials::new(ak, sk, None, None, "test"))
        .region(Region::new("us-east-1"))
        .force_path_style(true)
        .build();
    aws_sdk_s3::Client::from_conf(conf)
}

fn amz_now() -> (String, String) {
    let now = chrono::Utc::now();
    (
        now.format("%Y%m%dT%H%M%SZ").to_string(),
        now.format("%Y%m%d").to_string(),
    )
}

fn forged_authz(key: &str, day: &str, sig_char: char) -> String {
    format!(
        "AWS4-HMAC-SHA256 Credential={key}/{day}/us-east-1/s3/aws4_request, \
         SignedHeaders=host;x-amz-content-sha256;x-amz-date, Signature={}",
        sig_char.to_string().repeat(64)
    )
}

#[tokio::test]
async fn sdk_signed_requests_with_configured_key_are_accepted() {
    let (ep, stub) = spawn(&verify_mode()).await;
    let c = sdk_client(&ep, CLIENT_AK, CLIENT_SK);
    c.put_object()
        .bucket("test-bucket")
        .key("k.txt")
        .body(aws_sdk_s3::primitives::ByteStream::from_static(b"hello"))
        .send()
        .await
        .expect("PUT with the configured key must succeed");
    c.get_object()
        .bucket("test-bucket")
        .key("k.txt")
        .send()
        .await
        .expect("GET with the configured key must succeed");
    assert_eq!(stub.calls.load(Ordering::SeqCst), 2);
}

#[tokio::test]
async fn sdk_wrong_secret_is_rejected() {
    let (ep, stub) = spawn(&verify_mode()).await;
    let c = sdk_client(&ep, CLIENT_AK, "not-the-right-secret-at-all");
    let err = c
        .get_object()
        .bucket("test-bucket")
        .key("k.txt")
        .send()
        .await
        .expect_err("wrong secret must be rejected");
    let raw = err.raw_response().map(|r| r.status().as_u16());
    assert_eq!(raw, Some(403), "{err:?}");
    assert_eq!(stub.calls.load(Ordering::SeqCst), 0);
}

#[tokio::test]
async fn sdk_unknown_access_key_is_rejected() {
    let (ep, stub) = spawn(&verify_mode()).await;
    let c = sdk_client(&ep, "AKIAUNKNOWN", CLIENT_SK);
    let err = c
        .put_object()
        .bucket("test-bucket")
        .key("k.txt")
        .body(aws_sdk_s3::primitives::ByteStream::from_static(b"x"))
        .send()
        .await
        .expect_err("unknown key must be rejected");
    assert_eq!(err.raw_response().map(|r| r.status().as_u16()), Some(403));
    assert_eq!(stub.calls.load(Ordering::SeqCst), 0);
}

/// The reporter's proof of concept, request for request: create a bucket,
/// write an object and read it back with made-up access keys and
/// signatures of 64 `a`s / `b`s, then the dated-2020 replay control.
#[tokio::test]
async fn reporter_poc_is_rejected() {
    let (ep, stub) = spawn(&verify_mode()).await;
    let http = reqwest::Client::new();
    let (d, day) = amz_now();

    let r = http
        .put(format!("{ep}/poc-bucket"))
        .header(
            "authorization",
            forged_authz("ATTACKER-NEVER-REGISTERED", &day, 'a'),
        )
        .header("x-amz-date", &d)
        .header(
            "x-amz-content-sha256",
            "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
        )
        .send()
        .await
        .unwrap();
    assert_eq!(r.status().as_u16(), 403);

    let r = http
        .put(format!("{ep}/poc-bucket/owned.txt"))
        .header(
            "authorization",
            forged_authz("ATTACKER-NEVER-REGISTERED", &day, 'a'),
        )
        .header("x-amz-date", &d)
        .header("x-amz-content-sha256", "UNSIGNED-PAYLOAD")
        .body("ARBITRARY-SIGNATURE-ACCEPTED")
        .send()
        .await
        .unwrap();
    assert_eq!(r.status().as_u16(), 403);

    let r = http
        .get(format!("{ep}/poc-bucket/owned.txt"))
        .header(
            "authorization",
            forged_authz("SOME-OTHER-FAKE-KEY", &day, 'b'),
        )
        .header("x-amz-date", &d)
        .header("x-amz-content-sha256", "UNSIGNED-PAYLOAD")
        .send()
        .await
        .unwrap();
    assert_eq!(r.status().as_u16(), 403);

    // Same, but naming the *configured* access key: still a bad signature.
    let r = http
        .get(format!("{ep}/poc-bucket/owned.txt"))
        .header("authorization", forged_authz(CLIENT_AK, &day, 'a'))
        .header("x-amz-date", &d)
        .header("x-amz-content-sha256", "UNSIGNED-PAYLOAD")
        .send()
        .await
        .unwrap();
    assert_eq!(r.status().as_u16(), 403);
    assert!(r.text().await.unwrap().contains("SignatureDoesNotMatch"));

    // Replay control: scope + x-amz-date from 2020.
    let r = http
        .get(format!("{ep}/poc-bucket/owned.txt"))
        .header("authorization", forged_authz(CLIENT_AK, "20200101", 'a'))
        .header("x-amz-date", "20200101T000000Z")
        .header("x-amz-content-sha256", "UNSIGNED-PAYLOAD")
        .send()
        .await
        .unwrap();
    assert_eq!(r.status().as_u16(), 403);

    // No Authorization at all.
    let r = http
        .get(format!("{ep}/poc-bucket/owned.txt"))
        .send()
        .await
        .unwrap();
    assert_eq!(r.status().as_u16(), 403);

    assert_eq!(
        stub.calls.load(Ordering::SeqCst),
        0,
        "backend must never be reached"
    );
}

#[tokio::test]
async fn sdk_presigned_get_and_put_are_accepted() {
    let (ep, stub) = spawn(&verify_mode()).await;
    let c = sdk_client(&ep, CLIENT_AK, CLIENT_SK);
    let cfg = PresigningConfig::expires_in(Duration::from_secs(300)).unwrap();
    let http = reqwest::Client::new();

    let get = c
        .get_object()
        .bucket("test-bucket")
        .key("k.txt")
        .presigned(cfg.clone())
        .await
        .unwrap();
    let r = http.get(get.uri()).send().await.unwrap();
    assert_eq!(
        r.status().as_u16(),
        200,
        "{}",
        r.text().await.unwrap_or_default()
    );

    let put = c
        .put_object()
        .bucket("test-bucket")
        .key("k.txt")
        .presigned(cfg)
        .await
        .unwrap();
    let mut req = http.put(put.uri()).body("payload");
    for (n, v) in put.headers() {
        req = req.header(n, v);
    }
    let r = req.send().await.unwrap();
    assert_eq!(
        r.status().as_u16(),
        200,
        "{}",
        r.text().await.unwrap_or_default()
    );
    assert_eq!(stub.calls.load(Ordering::SeqCst), 2);
}

#[tokio::test]
async fn presigned_url_with_tampered_signature_is_rejected() {
    let (ep, stub) = spawn(&verify_mode()).await;
    let c = sdk_client(&ep, CLIENT_AK, CLIENT_SK);
    let cfg = PresigningConfig::expires_in(Duration::from_secs(300)).unwrap();
    let get = c
        .get_object()
        .bucket("test-bucket")
        .key("k.txt")
        .presigned(cfg)
        .await
        .unwrap();
    let uri = get.uri().to_string();
    let i = uri.find("X-Amz-Signature=").unwrap() + "X-Amz-Signature=".len();
    let mut tampered = uri.clone();
    let flip = if &uri[i..=i] == "0" { "1" } else { "0" };
    tampered.replace_range(i..=i, flip);
    let r = reqwest::get(&tampered).await.unwrap();
    assert_eq!(r.status().as_u16(), 403);

    // Different object key with the same signature.
    let other = uri.replace("/test-bucket/k.txt", "/test-bucket/other.txt");
    let r = reqwest::get(&other).await.unwrap();
    assert_eq!(r.status().as_u16(), 403);
    assert_eq!(stub.calls.load(Ordering::SeqCst), 0);
}

/// Signed-header coverage over the wire: a legitimately presigned PUT URL
/// replayed with an added `x-amz-copy-source` header must not become a
/// CopyObject (signed-header coverage).
#[tokio::test]
async fn presigned_put_replayed_as_copy_is_rejected() {
    let (ep, stub) = spawn(&verify_mode()).await;
    let c = sdk_client(&ep, CLIENT_AK, CLIENT_SK);
    let cfg = PresigningConfig::expires_in(Duration::from_secs(300)).unwrap();
    let put = c
        .put_object()
        .bucket("test-bucket")
        .key("k.txt")
        .presigned(cfg)
        .await
        .unwrap();
    let r = reqwest::Client::new()
        .put(put.uri())
        .header("x-amz-copy-source", "victim-bucket/secret.txt")
        .send()
        .await
        .unwrap();
    assert_eq!(r.status().as_u16(), 403);
    assert!(r.text().await.unwrap().contains("x-amz-copy-source"));
    assert_eq!(stub.copies.load(Ordering::SeqCst), 0);
    assert_eq!(stub.calls.load(Ordering::SeqCst), 0);
}

/// Adds a header *after* the SDK has signed the request.
#[derive(Debug)]
struct AddHeaderAfterSigning(&'static str, &'static str);

impl aws_sdk_s3::config::Intercept for AddHeaderAfterSigning {
    fn name(&self) -> &'static str {
        "add-header-after-signing"
    }

    fn modify_before_transmit(
        &self,
        ctx: &mut aws_sdk_s3::config::interceptors::BeforeTransmitInterceptorContextMut<'_>,
        _rc: &aws_sdk_s3::config::RuntimeComponents,
        _cfg: &mut aws_sdk_s3::config::ConfigBag,
    ) -> Result<(), aws_sdk_s3::error::BoxError> {
        ctx.request_mut().headers_mut().insert(self.0, self.1);
        Ok(())
    }
}

/// Header-signed request with an `x-amz-*` header added after signing:
/// rejected, and the `CopyObject` it would turn into is never dispatched.
#[tokio::test]
async fn header_signed_request_with_unsigned_amz_header_is_rejected() {
    let (ep, stub) = spawn(&verify_mode()).await;
    let c = sdk_client(&ep, CLIENT_AK, CLIENT_SK);
    let err = c
        .put_object()
        .bucket("test-bucket")
        .key("k.txt")
        .body(aws_sdk_s3::primitives::ByteStream::from_static(b"x"))
        .customize()
        .interceptor(AddHeaderAfterSigning(
            "x-amz-copy-source",
            "victim-bucket/secret.txt",
        ))
        .send()
        .await
        .expect_err("unsigned x-amz-copy-source must be rejected");
    assert_eq!(err.raw_response().map(|r| r.status().as_u16()), Some(403));
    assert_eq!(stub.calls.load(Ordering::SeqCst), 0);
    assert_eq!(stub.copies.load(Ordering::SeqCst), 0);

    // Control: the same request without the extra header, and one whose
    // x-amz-meta-* header the SDK signs itself, are accepted.
    c.put_object()
        .bucket("test-bucket")
        .key("k.txt")
        .metadata("color", "blue")
        .body(aws_sdk_s3::primitives::ByteStream::from_static(b"x"))
        .send()
        .await
        .expect("signed x-amz-meta-* must be accepted");
    assert_eq!(stub.calls.load(Ordering::SeqCst), 1);
}

/// Explicit opt-in keeps the old behaviour — documented, not endorsed.
#[tokio::test]
async fn insecure_mode_accepts_forged_signatures() {
    let (ep, stub) = spawn(&ClientAuthMode::InsecureSkipVerification).await;
    let (d, day) = amz_now();
    let r = reqwest::Client::new()
        .get(format!("{ep}/poc-bucket/owned.txt"))
        .header("authorization", forged_authz("ANY", &day, 'a'))
        .header("x-amz-date", &d)
        .header("x-amz-content-sha256", "UNSIGNED-PAYLOAD")
        .send()
        .await
        .unwrap();
    assert_eq!(r.status().as_u16(), 200);
    assert_eq!(stub.calls.load(Ordering::SeqCst), 1);
}

fn s4_bin() -> std::process::Command {
    let mut c = std::process::Command::new(env!("CARGO_BIN_EXE_s4"));
    c.env_remove(client_auth::ENV_ACCESS_KEY_ID)
        .env_remove(client_auth::ENV_SECRET_ACCESS_KEY);
    c
}

#[test]
fn binary_refuses_to_start_without_client_credentials() {
    let out = s4_bin()
        .args(["--endpoint-url", "http://127.0.0.1:1", "--port", "0"])
        .output()
        .expect("run s4");
    assert!(!out.status.success());
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert!(
        stderr.contains("no client credentials configured"),
        "stderr: {stderr}"
    );
}

#[test]
fn binary_refuses_insecure_flag_combined_with_credentials() {
    let out = s4_bin()
        .args([
            "--endpoint-url",
            "http://127.0.0.1:1",
            "--insecure-skip-signature-verification",
        ])
        .env(client_auth::ENV_ACCESS_KEY_ID, CLIENT_AK)
        .env(client_auth::ENV_SECRET_ACCESS_KEY, CLIENT_SK)
        .output()
        .expect("run s4");
    assert!(!out.status.success());
    assert!(String::from_utf8_lossy(&out.stderr).contains("cannot be combined"));
}

#[test]
fn binary_prints_insecure_banner() {
    // No --endpoint-url: boot stops right after the auth step, which is
    // enough to observe the banner without starting a listener.
    let out = s4_bin()
        .args([
            "--insecure-skip-signature-verification",
            "--host",
            "0.0.0.0",
        ])
        .output()
        .expect("run s4");
    let stderr = String::from_utf8_lossy(&out.stderr);
    assert!(stderr.contains("INSECURE"), "stderr: {stderr}");
    assert!(
        stderr.contains("NOT bound to a loopback"),
        "stderr: {stderr}"
    );
}
