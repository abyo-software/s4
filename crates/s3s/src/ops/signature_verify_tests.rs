//! v0.13.0-s4.2: end-to-end signature verification tests.
//!
//! These drive the full request lifecycle (`ops::call`) with a
//! `SimpleAuth` provider and signature verification ON (the s4-server
//! default since 1.5.3), and check that:
//!
//! * correctly signed SigV4 header / presigned and SigV2 header / presigned
//!   requests are accepted;
//! * unsigned, wrongly signed, unknown-key, stale and mislabelled requests
//!   are rejected before the S3 implementation is called;
//! * the signed-header coverage rules hold (unsigned `x-amz-*` headers,
//!   unsigned `host`, signed-but-missing headers are rejected) — the
//!   signed-header coverage defect class, e.g. a presigned `PUT` replayed with an
//!   extra `x-amz-copy-source` header.
//!
//! Valid signatures are produced with s3s' own `sig_v4` / `sig_v2` helpers,
//! which are pinned to the AWS reference vectors in their own unit tests.
//! The s4-server crate additionally exercises the same paths with the
//! independent `aws-sdk-s3` signer.

use crate::auth::{SecretKey, SimpleAuth};
use crate::config::{S3Config, S3ConfigProvider, StaticConfigProvider};
use crate::http::{Body, OrderedHeaders, OrderedQs, Request, Response};
use crate::ops::CallContext;
use crate::protocol::{S3Request, S3Response};
use crate::sig_v2;
use crate::sig_v4::{self, AmzDate};

use std::sync::Arc;
use std::sync::atomic::{AtomicUsize, Ordering};

use hyper::Method;
use hyper::StatusCode;

const AK: &str = "AKIAS4TESTKEY0000001";
const SK: &str = "s4-test-secret-key/0123456789abcdefghij";
const REGION: &str = "us-east-1";
const EMPTY_SHA256: &str = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
const BUCKET_PATH: &str = "/test-bucket/test-key.txt";

#[derive(Default)]
struct CountingS3 {
    calls: AtomicUsize,
}

impl CountingS3 {
    fn calls(&self) -> usize {
        self.calls.load(Ordering::SeqCst)
    }
}

#[async_trait::async_trait]
impl crate::s3_trait::S3 for CountingS3 {
    async fn get_object(
        &self,
        _req: S3Request<crate::dto::GetObjectInput>,
    ) -> crate::error::S3Result<S3Response<crate::dto::GetObjectOutput>> {
        self.calls.fetch_add(1, Ordering::SeqCst);
        Ok(S3Response::new(crate::dto::GetObjectOutput::default()))
    }

    async fn put_object(
        &self,
        _req: S3Request<crate::dto::PutObjectInput>,
    ) -> crate::error::S3Result<S3Response<crate::dto::PutObjectOutput>> {
        self.calls.fetch_add(1, Ordering::SeqCst);
        Ok(S3Response::new(crate::dto::PutObjectOutput::default()))
    }

    async fn copy_object(
        &self,
        _req: S3Request<crate::dto::CopyObjectInput>,
    ) -> crate::error::S3Result<S3Response<crate::dto::CopyObjectOutput>> {
        self.calls.fetch_add(1, Ordering::SeqCst);
        Ok(S3Response::new(crate::dto::CopyObjectOutput::default()))
    }
}

struct Harness {
    s3: Arc<CountingS3>,
    dyn_s3: Arc<dyn crate::s3_trait::S3>,
    config: Arc<dyn S3ConfigProvider>,
    auth: SimpleAuth,
}

impl Harness {
    fn new() -> Self {
        let s3 = Arc::new(CountingS3::default());
        let dyn_s3: Arc<dyn crate::s3_trait::S3> = s3.clone();
        let config: Arc<dyn S3ConfigProvider> =
            Arc::new(StaticConfigProvider::new(Arc::new(S3Config::default())));
        let auth = SimpleAuth::from_single(AK, SecretKey::from(SK));
        Self {
            s3,
            dyn_s3,
            config,
            auth,
        }
    }

    async fn send(&self, req: hyper::Request<Body>, skip_verification: bool) -> Response {
        let ccx = CallContext {
            s3: &self.dyn_s3,
            config: &self.config,
            host: None,
            auth: Some(&self.auth),
            access: None,
            route: None,
            validation: None,
            skip_signature_verification: skip_verification,
        };
        let mut req = Request::from(req);
        super::call(&mut req, &ccx).await.expect("call")
    }
}

async fn body_text(resp: &mut Response) -> String {
    let bytes = resp
        .body
        .store_all_limited(1 << 20)
        .await
        .expect("read body");
    String::from_utf8_lossy(&bytes).into_owned()
}

async fn assert_ok(resp: &mut Response) {
    if resp.status != StatusCode::OK {
        let status = resp.status;
        panic!("expected 200, got {status}: {}", body_text(resp).await);
    }
}

fn amz_date_at(t: time::OffsetDateTime) -> AmzDate {
    let s = format!(
        "{:04}{:02}{:02}T{:02}{:02}{:02}Z",
        t.year(),
        u8::from(t.month()),
        t.day(),
        t.hour(),
        t.minute(),
        t.second()
    );
    AmzDate::parse(&s).expect("amz date")
}

fn now_amz_date() -> AmzDate {
    amz_date_at(time::OffsetDateTime::now_utc())
}

/// SigV4 header-auth signer. `headers` are the request headers (lowercase
/// names); `signed` lists which of them go into `SignedHeaders`.
#[allow(clippy::too_many_arguments)]
fn v4_authorization(
    algorithm: &str,
    method: &Method,
    path: &str,
    headers: &[(&str, &str)],
    signed: &[&str],
    payload: sig_v4::Payload<'_>,
    amz_date: &AmzDate,
    secret: &str,
) -> String {
    let mut signed_sorted: Vec<&str> = signed.to_vec();
    signed_sorted.sort_unstable();
    let subset: Vec<(&str, &str)> = headers
        .iter()
        .copied()
        .filter(|(n, _)| signed_sorted.contains(n))
        .collect();
    let hs = OrderedHeaders::from_slice_unchecked(&subset);
    let no_qs: &[(String, String)] = &[];
    let canonical = sig_v4::create_canonical_request(method, path, no_qs, &hs, payload);
    let sts = sig_v4::create_string_to_sign(&canonical, amz_date, REGION, "s3");
    let sig = sig_v4::calculate_signature(&sts, &SecretKey::from(secret), amz_date, REGION, "s3");
    format!(
        "{algorithm} Credential={AK}/{}/{REGION}/s3/aws4_request, SignedHeaders={}, Signature={sig}",
        amz_date.fmt_date(),
        signed_sorted.join(";"),
    )
}

/// Builds a header-signed SigV4 request. `extra_unsigned` headers are added
/// to the request after signing.
fn v4_request(
    method: Method,
    amz_date: &AmzDate,
    signed: &[&str],
    extra_unsigned: &[(&str, &str)],
    secret: &str,
    algorithm: &str,
) -> hyper::Request<Body> {
    let date = amz_date.fmt_iso8601();
    let headers: Vec<(&str, &str)> = vec![
        ("host", "localhost"),
        ("x-amz-content-sha256", EMPTY_SHA256),
        ("x-amz-date", date.as_str()),
    ];
    let authz = v4_authorization(
        algorithm,
        &method,
        BUCKET_PATH,
        &headers,
        signed,
        sig_v4::Payload::SingleChunk(EMPTY_SHA256),
        amz_date,
        secret,
    );
    let mut b = hyper::Request::builder()
        .method(method)
        .uri(format!("http://localhost{BUCKET_PATH}"));
    for (n, v) in &headers {
        b = b.header(*n, *v);
    }
    for (n, v) in extra_unsigned {
        b = b.header(*n, *v);
    }
    b.header("authorization", authz)
        .body(Body::empty())
        .unwrap()
}

const ALL_SIGNED: &[&str] = &["host", "x-amz-content-sha256", "x-amz-date"];

/// Builds a presigned SigV4 URL query for `method` on `BUCKET_PATH`.
fn v4_presigned_query(method: &Method, amz_date: &AmzDate, expires: u32, secret: &str) -> String {
    let credential = format!("{AK}/{}/{REGION}/s3/aws4_request", amz_date.fmt_date());
    let date = amz_date.fmt_iso8601();
    let params: Vec<(String, String)> = vec![
        ("X-Amz-Algorithm".into(), "AWS4-HMAC-SHA256".into()),
        ("X-Amz-Credential".into(), credential.clone()),
        ("X-Amz-Date".into(), date.to_string()),
        ("X-Amz-Expires".into(), expires.to_string()),
        ("X-Amz-SignedHeaders".into(), "host".into()),
    ];
    let hs = OrderedHeaders::from_slice_unchecked(&[("host", "localhost")]);
    let canonical = sig_v4::create_presigned_canonical_request(method, BUCKET_PATH, &params, &hs);
    let sts = sig_v4::create_string_to_sign(&canonical, amz_date, REGION, "s3");
    let sig = sig_v4::calculate_signature(&sts, &SecretKey::from(secret), amz_date, REGION, "s3");
    format!(
        "X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential={}&X-Amz-Date={date}&X-Amz-Expires={expires}&X-Amz-SignedHeaders=host&X-Amz-Signature={sig}",
        credential.replace('/', "%2F"),
    )
}

fn url_encode_b64(s: &str) -> String {
    s.replace('+', "%2B")
        .replace('/', "%2F")
        .replace('=', "%3D")
}

fn http_date_now() -> String {
    let t = time::OffsetDateTime::now_utc();
    let fmt = time::format_description::parse_borrowed::<1>(
        "[weekday repr:short], [day] [month repr:short] [year] [hour]:[minute]:[second] GMT",
    )
    .unwrap();
    t.format(&fmt).unwrap()
}

fn v2_header_request(secret: &str) -> hyper::Request<Body> {
    let date = http_date_now();
    let hs =
        OrderedHeaders::from_slice_unchecked(&[("date", date.as_str()), ("host", "localhost")]);
    let sts = sig_v2::create_string_to_sign(
        sig_v2::Mode::HeaderAuth,
        &Method::GET,
        BUCKET_PATH,
        None,
        &hs,
        None,
    );
    let sig = sig_v2::calculate_signature(&SecretKey::from(secret), &sts);
    hyper::Request::builder()
        .method(Method::GET)
        .uri(format!("http://localhost{BUCKET_PATH}"))
        .header("host", "localhost")
        .header("date", date)
        .header("authorization", format!("AWS {AK}:{sig}"))
        .body(Body::empty())
        .unwrap()
}

fn v2_presigned_request(secret: &str) -> hyper::Request<Body> {
    let expires = (time::OffsetDateTime::now_utc().unix_timestamp() + 600).to_string();
    let qs_for_sign = OrderedQs::parse(&format!("AWSAccessKeyId={AK}&Expires={expires}")).unwrap();
    let hs = OrderedHeaders::from_slice_unchecked(&[("host", "localhost")]);
    let sts = sig_v2::create_string_to_sign(
        sig_v2::Mode::PresignedUrl,
        &Method::GET,
        BUCKET_PATH,
        Some(&qs_for_sign),
        &hs,
        None,
    );
    let sig = sig_v2::calculate_signature(&SecretKey::from(secret), &sts);
    hyper::Request::builder()
        .method(Method::GET)
        .uri(format!(
            "http://localhost{BUCKET_PATH}?AWSAccessKeyId={AK}&Expires={expires}&Signature={}",
            url_encode_b64(&sig)
        ))
        .header("host", "localhost")
        .body(Body::empty())
        .unwrap()
}

// ---------------------------------------------------------------- SigV4 header

#[tokio::test]
async fn v4_header_valid_signature_accepted() {
    let h = Harness::new();
    let req = v4_request(
        Method::GET,
        &now_amz_date(),
        ALL_SIGNED,
        &[],
        SK,
        "AWS4-HMAC-SHA256",
    );
    let mut resp = h.send(req, false).await;
    assert_ok(&mut resp).await;
    assert_eq!(h.s3.calls(), 1);
}

#[tokio::test]
async fn v4_header_wrong_secret_rejected() {
    let h = Harness::new();
    let req = v4_request(
        Method::GET,
        &now_amz_date(),
        ALL_SIGNED,
        &[],
        "not-the-secret",
        "AWS4-HMAC-SHA256",
    );
    let mut resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    assert!(body_text(&mut resp).await.contains("SignatureDoesNotMatch"));
    assert_eq!(h.s3.calls(), 0);
}

/// The reporter's PoC: a never-registered access key and a signature of 64
/// letter `a`s.
#[tokio::test]
async fn v4_header_forged_key_and_signature_rejected() {
    let h = Harness::new();
    let d = now_amz_date();
    let date = d.fmt_iso8601();
    let authz = format!(
        "AWS4-HMAC-SHA256 Credential=ATTACKER-NEVER-REGISTERED/{}/us-east-1/s3/aws4_request, SignedHeaders=host;x-amz-content-sha256;x-amz-date, Signature={}",
        d.fmt_date(),
        "a".repeat(64)
    );
    let req = hyper::Request::builder()
        .method(Method::GET)
        .uri(format!("http://localhost{BUCKET_PATH}"))
        .header("host", "localhost")
        .header("x-amz-content-sha256", EMPTY_SHA256)
        .header("x-amz-date", date.as_str())
        .header("authorization", authz)
        .body(Body::empty())
        .unwrap();
    let mut resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    assert!(body_text(&mut resp).await.contains("NotSignedUp"));
    assert_eq!(h.s3.calls(), 0);
}

#[tokio::test]
async fn v4_header_registered_key_garbage_signature_rejected() {
    let h = Harness::new();
    let d = now_amz_date();
    let date = d.fmt_iso8601();
    let authz = format!(
        "AWS4-HMAC-SHA256 Credential={AK}/{}/us-east-1/s3/aws4_request, SignedHeaders=host;x-amz-content-sha256;x-amz-date, Signature={}",
        d.fmt_date(),
        "a".repeat(64)
    );
    let req = hyper::Request::builder()
        .method(Method::GET)
        .uri(format!("http://localhost{BUCKET_PATH}"))
        .header("host", "localhost")
        .header("x-amz-content-sha256", EMPTY_SHA256)
        .header("x-amz-date", date.as_str())
        .header("authorization", authz)
        .body(Body::empty())
        .unwrap();
    let mut resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    assert!(body_text(&mut resp).await.contains("SignatureDoesNotMatch"));
    assert_eq!(h.s3.calls(), 0);
}

#[tokio::test]
async fn unsigned_request_rejected() {
    let h = Harness::new();
    let req = hyper::Request::builder()
        .method(Method::GET)
        .uri(format!("http://localhost{BUCKET_PATH}"))
        .header("host", "localhost")
        .body(Body::empty())
        .unwrap();
    let resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    assert_eq!(h.s3.calls(), 0);
}

/// Replay window: a correctly signed request dated 2020-01-01 (the
/// reporter's second control) is refused.
#[tokio::test]
async fn v4_header_stale_date_rejected() {
    let h = Harness::new();
    let old = AmzDate::parse("20200101T000000Z").unwrap();
    let req = v4_request(Method::GET, &old, ALL_SIGNED, &[], SK, "AWS4-HMAC-SHA256");
    let mut resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    assert!(body_text(&mut resp).await.contains("RequestTimeTooSkewed"));
    assert_eq!(h.s3.calls(), 0);
}

#[tokio::test]
async fn v4_header_within_skew_accepted() {
    let h = Harness::new();
    let ten_min_ago = time::OffsetDateTime::now_utc() - time::Duration::minutes(10);
    let req = v4_request(
        Method::GET,
        &amz_date_at(ten_min_ago),
        ALL_SIGNED,
        &[],
        SK,
        "AWS4-HMAC-SHA256",
    );
    let resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::OK);
}

#[tokio::test]
async fn v4_header_unknown_algorithm_rejected() {
    let h = Harness::new();
    let req = v4_request(
        Method::GET,
        &now_amz_date(),
        ALL_SIGNED,
        &[],
        SK,
        "AWS4-HMAC-SHA512",
    );
    let resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::NOT_IMPLEMENTED);
    assert_eq!(h.s3.calls(), 0);
}

// ------------------------------------------------------- header coverage (v4)

#[tokio::test]
async fn v4_header_unsigned_x_amz_header_rejected() {
    let h = Harness::new();
    let req = v4_request(
        Method::PUT,
        &now_amz_date(),
        ALL_SIGNED,
        &[("x-amz-copy-source", "victim-bucket/secret.txt")],
        SK,
        "AWS4-HMAC-SHA256",
    );
    let mut resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    let body = body_text(&mut resp).await;
    assert!(body.contains("not signed"), "{body}");
    assert_eq!(h.s3.calls(), 0);
}

#[tokio::test]
async fn v4_header_unsigned_content_sha256_rejected() {
    let h = Harness::new();
    let req = v4_request(
        Method::GET,
        &now_amz_date(),
        &["host", "x-amz-date"],
        &[],
        SK,
        "AWS4-HMAC-SHA256",
    );
    let resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    assert_eq!(h.s3.calls(), 0);
}

#[tokio::test]
async fn v4_header_host_not_signed_rejected() {
    let h = Harness::new();
    let req = v4_request(
        Method::GET,
        &now_amz_date(),
        &["x-amz-content-sha256", "x-amz-date"],
        &[],
        SK,
        "AWS4-HMAC-SHA256",
    );
    let mut resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    assert!(body_text(&mut resp).await.contains("host"));
    assert_eq!(h.s3.calls(), 0);
}

#[tokio::test]
async fn v4_header_signed_header_missing_from_request_rejected() {
    let h = Harness::new();
    let req = v4_request(
        Method::GET,
        &now_amz_date(),
        &[
            "host",
            "x-amz-content-sha256",
            "x-amz-date",
            "x-amz-meta-ghost",
        ],
        &[],
        SK,
        "AWS4-HMAC-SHA256",
    );
    let mut resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    assert!(body_text(&mut resp).await.contains("missing"));
    assert_eq!(h.s3.calls(), 0);
}

#[tokio::test]
async fn v4_header_signed_extra_x_amz_header_accepted() {
    // An x-amz-* header that *is* signed is fine.
    let h = Harness::new();
    let d = now_amz_date();
    let date = d.fmt_iso8601();
    let headers: Vec<(&str, &str)> = vec![
        ("host", "localhost"),
        ("x-amz-content-sha256", EMPTY_SHA256),
        ("x-amz-date", date.as_str()),
        ("x-amz-meta-color", "blue"),
    ];
    let signed = [
        "host",
        "x-amz-content-sha256",
        "x-amz-date",
        "x-amz-meta-color",
    ];
    let authz = v4_authorization(
        "AWS4-HMAC-SHA256",
        &Method::PUT,
        BUCKET_PATH,
        &headers,
        &signed,
        sig_v4::Payload::SingleChunk(EMPTY_SHA256),
        &d,
        SK,
    );
    let mut b = hyper::Request::builder()
        .method(Method::PUT)
        .uri(format!("http://localhost{BUCKET_PATH}"));
    for (n, v) in &headers {
        b = b.header(*n, *v);
    }
    let req = b
        .header("content-length", "0")
        .header("authorization", authz)
        .body(Body::empty())
        .unwrap();
    let mut resp = h.send(req, false).await;
    assert_ok(&mut resp).await;
    assert_eq!(h.s3.calls(), 1);
}

// --------------------------------------------------------------- presigned v4

#[tokio::test]
async fn v4_presigned_get_valid_accepted() {
    let h = Harness::new();
    let q = v4_presigned_query(&Method::GET, &now_amz_date(), 600, SK);
    let req = hyper::Request::builder()
        .method(Method::GET)
        .uri(format!("http://localhost{BUCKET_PATH}?{q}"))
        .header("host", "localhost")
        .body(Body::empty())
        .unwrap();
    let mut resp = h.send(req, false).await;
    assert_ok(&mut resp).await;
    assert_eq!(h.s3.calls(), 1);
}

#[tokio::test]
async fn v4_presigned_wrong_secret_rejected() {
    let h = Harness::new();
    let q = v4_presigned_query(&Method::GET, &now_amz_date(), 600, "wrong-secret");
    let req = hyper::Request::builder()
        .method(Method::GET)
        .uri(format!("http://localhost{BUCKET_PATH}?{q}"))
        .header("host", "localhost")
        .body(Body::empty())
        .unwrap();
    let mut resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    assert!(body_text(&mut resp).await.contains("SignatureDoesNotMatch"));
    assert_eq!(h.s3.calls(), 0);
}

#[tokio::test]
async fn v4_presigned_expired_rejected() {
    let h = Harness::new();
    let an_hour_ago = time::OffsetDateTime::now_utc() - time::Duration::hours(1);
    let q = v4_presigned_query(&Method::GET, &amz_date_at(an_hour_ago), 60, SK);
    let req = hyper::Request::builder()
        .method(Method::GET)
        .uri(format!("http://localhost{BUCKET_PATH}?{q}"))
        .header("host", "localhost")
        .body(Body::empty())
        .unwrap();
    let mut resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    assert!(body_text(&mut resp).await.contains("expired"));
    assert_eq!(h.s3.calls(), 0);
}

#[tokio::test]
async fn v4_presigned_put_valid_accepted() {
    let h = Harness::new();
    let q = v4_presigned_query(&Method::PUT, &now_amz_date(), 600, SK);
    let req = hyper::Request::builder()
        .method(Method::PUT)
        .uri(format!("http://localhost{BUCKET_PATH}?{q}"))
        .header("host", "localhost")
        .header("content-length", "0")
        .body(Body::empty())
        .unwrap();
    let mut resp = h.send(req, false).await;
    assert_ok(&mut resp).await;
    assert_eq!(h.s3.calls(), 1);
}

/// The reporter's coverage case: a presigned `PUT` URL replayed with an
/// added `x-amz-copy-source` header must not become a `CopyObject`.
#[tokio::test]
async fn v4_presigned_put_replayed_with_copy_source_rejected() {
    let h = Harness::new();
    let q = v4_presigned_query(&Method::PUT, &now_amz_date(), 600, SK);
    let req = hyper::Request::builder()
        .method(Method::PUT)
        .uri(format!("http://localhost{BUCKET_PATH}?{q}"))
        .header("host", "localhost")
        .header("content-length", "0")
        .header("x-amz-copy-source", "victim-bucket/secret.txt")
        .body(Body::empty())
        .unwrap();
    let mut resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    let body = body_text(&mut resp).await;
    assert!(body.contains("x-amz-copy-source"), "{body}");
    assert_eq!(h.s3.calls(), 0, "CopyObject must not be dispatched");
}

/// Coverage is enforced even in the explicit NoVerify mode, so the
/// opt-in insecure mode cannot be used to smuggle unsigned headers past a
/// front proxy that verifies signatures itself.
#[tokio::test]
async fn coverage_enforced_even_in_skip_mode() {
    let h = Harness::new();
    let q = v4_presigned_query(&Method::PUT, &now_amz_date(), 600, SK);
    let req = hyper::Request::builder()
        .method(Method::PUT)
        .uri(format!("http://localhost{BUCKET_PATH}?{q}"))
        .header("host", "localhost")
        .header("content-length", "0")
        .header("x-amz-copy-source", "victim-bucket/secret.txt")
        .body(Body::empty())
        .unwrap();
    let resp = h.send(req, true).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    assert_eq!(h.s3.calls(), 0);
}

#[tokio::test]
async fn v4_presigned_unsigned_content_sha256_tolerated() {
    let h = Harness::new();
    let q = v4_presigned_query(&Method::GET, &now_amz_date(), 600, SK);
    let req = hyper::Request::builder()
        .method(Method::GET)
        .uri(format!("http://localhost{BUCKET_PATH}?{q}"))
        .header("host", "localhost")
        .header("x-amz-content-sha256", "UNSIGNED-PAYLOAD")
        .body(Body::empty())
        .unwrap();
    let resp = h.send(req, false).await;
    assert_eq!(resp.status, StatusCode::OK);
}

// --------------------------------------------------------------------- SigV2

#[tokio::test]
async fn v2_header_valid_accepted() {
    let h = Harness::new();
    let mut resp = h.send(v2_header_request(SK), false).await;
    assert_ok(&mut resp).await;
    assert_eq!(h.s3.calls(), 1);
}

#[tokio::test]
async fn v2_header_wrong_secret_rejected() {
    let h = Harness::new();
    let mut resp = h.send(v2_header_request("wrong-secret"), false).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    assert!(body_text(&mut resp).await.contains("SignatureDoesNotMatch"));
    assert_eq!(h.s3.calls(), 0);
}

#[tokio::test]
async fn v2_presigned_valid_accepted() {
    let h = Harness::new();
    let mut resp = h.send(v2_presigned_request(SK), false).await;
    assert_ok(&mut resp).await;
    assert_eq!(h.s3.calls(), 1);
}

#[tokio::test]
async fn v2_presigned_wrong_secret_rejected() {
    let h = Harness::new();
    let resp = h.send(v2_presigned_request("wrong-secret"), false).await;
    assert_eq!(resp.status, StatusCode::FORBIDDEN);
    assert_eq!(h.s3.calls(), 0);
}

// --------------------------------------------------------- explicit NoVerify

/// Documents what the opt-in insecure mode does: a forged signature is
/// accepted. s4-server only enables this behind
/// `--insecure-skip-signature-verification`.
#[tokio::test]
async fn skip_mode_accepts_bad_signature_by_design() {
    let h = Harness::new();
    let req = v4_request(
        Method::GET,
        &now_amz_date(),
        ALL_SIGNED,
        &[],
        "not-the-secret",
        "AWS4-HMAC-SHA256",
    );
    let resp = h.send(req, true).await;
    assert_eq!(resp.status, StatusCode::OK);
}

#[test]
fn signature_eq_basics() {
    assert!(super::signature::signature_eq("abc", "abc"));
    assert!(!super::signature::signature_eq("abc", "abd"));
    assert!(!super::signature::signature_eq("abc", "abcd"));
    assert!(!super::signature::signature_eq("", "a"));
}
