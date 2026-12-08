//! Client (front-door) authentication for the S3 listener.
//!
//! 1.5.3 security fix (GHSA pending): s4-server 1.4.1 – 1.5.2 installed
//! `AcceptAnyAuth` + `set_skip_signature_verification(true)` unconditionally,
//! so any caller who could reach the listener could read, write and delete
//! everything the gateway's *backend* credentials reach, with a made-up
//! access key and signature. From 1.5.3 the gateway verifies SigV2 / SigV4
//! signatures by default against client credentials the operator
//! configures, and refuses to start when none are configured. Turning
//! verification off is an explicit, loudly logged opt-in.
//!
//! Client credentials are **separate from the backend credentials**: the
//! gateway still talks to the backend with its own SDK credential chain
//! (instance role / IRSA / env), and clients sign with the keys below.
//!
//! Sources (combined; duplicate access-key ids are an error):
//!
//! * `--credentials FILE` — JSON array:
//!   `[{"access_key_id": "...", "secret_access_key": "..."}, ...]`
//! * `S4_ACCESS_KEY_ID` + `S4_SECRET_ACCESS_KEY` environment variables — a
//!   single key pair (convenient for containers / Kubernetes secrets).

use std::collections::HashMap;
use std::path::Path;

use s3s::auth::{SecretKey, SimpleAuth};
use s3s::service::S3ServiceBuilder;
use serde::Deserialize;

/// Environment variable holding a single client access-key id.
pub const ENV_ACCESS_KEY_ID: &str = "S4_ACCESS_KEY_ID";
/// Environment variable holding the matching client secret.
pub const ENV_SECRET_ACCESS_KEY: &str = "S4_SECRET_ACCESS_KEY";

/// Minimum secret length accepted. AWS secrets are 40 characters; MinIO
/// requires at least 8. A short secret makes offline brute force of a
/// captured signature practical, so refuse anything shorter than 8.
pub const MIN_SECRET_LEN: usize = 8;

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
struct CredentialEntry {
    access_key_id: String,
    secret_access_key: String,
}

/// Client credential set loaded from the operator's configuration.
#[derive(Default)]
pub struct ClientCredentials {
    keys: HashMap<String, String>,
}

impl std::fmt::Debug for ClientCredentials {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        // Never print secrets.
        let mut ids: Vec<&str> = self.keys.keys().map(String::as_str).collect();
        ids.sort_unstable();
        f.debug_struct("ClientCredentials")
            .field("access_key_ids", &ids)
            .finish()
    }
}

impl ClientCredentials {
    /// Number of configured access keys.
    #[must_use]
    pub fn len(&self) -> usize {
        self.keys.len()
    }

    /// True when no access key is configured.
    #[must_use]
    pub fn is_empty(&self) -> bool {
        self.keys.is_empty()
    }

    /// Adds one key pair after validating it.
    ///
    /// # Errors
    /// Empty id, short secret, or a duplicate id.
    pub fn insert(
        &mut self,
        access_key_id: &str,
        secret: &str,
        origin: &str,
    ) -> Result<(), String> {
        let id = access_key_id.trim();
        if id.is_empty() {
            return Err(format!("{origin}: empty access_key_id"));
        }
        if id.contains('/') || id.chars().any(char::is_whitespace) {
            return Err(format!(
                "{origin}: access_key_id {id:?} must not contain '/' or whitespace"
            ));
        }
        if secret.len() < MIN_SECRET_LEN {
            return Err(format!(
                "{origin}: secret for access key {id:?} is shorter than {MIN_SECRET_LEN} characters"
            ));
        }
        if self.keys.contains_key(id) {
            return Err(format!("{origin}: duplicate access_key_id {id:?}"));
        }
        self.keys.insert(id.to_owned(), secret.to_owned());
        Ok(())
    }

    /// Parses the `--credentials` JSON document.
    ///
    /// # Errors
    /// Malformed JSON, unknown fields, an empty list, or an invalid entry.
    pub fn from_json(json: &str, origin: &str) -> Result<Self, String> {
        let entries: Vec<CredentialEntry> =
            serde_json::from_str(json).map_err(|e| format!("{origin}: {e}"))?;
        if entries.is_empty() {
            return Err(format!("{origin}: credential list is empty"));
        }
        let mut out = Self::default();
        for e in entries {
            out.insert(&e.access_key_id, &e.secret_access_key, origin)?;
        }
        Ok(out)
    }

    /// Builds the s3s auth provider.
    #[must_use]
    pub fn to_simple_auth(&self) -> SimpleAuth {
        let mut auth = SimpleAuth::new();
        for (id, secret) in &self.keys {
            auth.register(id.clone(), SecretKey::from(secret.as_str()));
        }
        auth
    }
}

/// How the S3 listener authenticates clients.
#[derive(Debug)]
pub enum ClientAuthMode {
    /// Verify SigV2 / SigV4 signatures against these credentials (default).
    Verify(ClientCredentials),
    /// `--insecure-skip-signature-verification`: accept any signature.
    InsecureSkipVerification,
}

/// Inputs for [`resolve`], split out so tests need no process environment.
#[derive(Debug, Default)]
pub struct ClientAuthInputs<'a> {
    pub credentials_file: Option<&'a Path>,
    pub env_access_key_id: Option<String>,
    pub env_secret_access_key: Option<String>,
    pub insecure_skip_signature_verification: bool,
}

impl ClientAuthInputs<'_> {
    /// Fills the env fields from the process environment.
    #[must_use]
    pub fn with_process_env(mut self) -> Self {
        self.env_access_key_id = std::env::var(ENV_ACCESS_KEY_ID)
            .ok()
            .filter(|s| !s.is_empty());
        self.env_secret_access_key = std::env::var(ENV_SECRET_ACCESS_KEY)
            .ok()
            .filter(|s| !s.is_empty());
        self
    }
}

/// Text of the startup error when nothing is configured.
pub const NO_CREDENTIALS_ERROR: &str = "no client credentials configured: S4 verifies SigV2/SigV4 \
signatures on every request and needs at least one client access key. Provide \
`--credentials FILE` (JSON: [{\"access_key_id\":\"...\",\"secret_access_key\":\"...\"}]) or \
set S4_ACCESS_KEY_ID and S4_SECRET_ACCESS_KEY. These are the keys your S3 clients sign with; \
they are separate from the backend credentials. (Not recommended: \
`--insecure-skip-signature-verification` accepts ANY signature and gives every client that can \
reach the port full access to the backend bucket.)";

/// Decides the client-auth mode from configuration.
///
/// # Errors
/// No credentials and no explicit opt-out; credentials together with the
/// opt-out; half-set environment pair; unreadable or invalid file.
pub fn resolve(inputs: &ClientAuthInputs<'_>) -> Result<ClientAuthMode, String> {
    let mut creds = ClientCredentials::default();

    if let Some(path) = inputs.credentials_file {
        let origin = format!("--credentials {}", path.display());
        let text = std::fs::read_to_string(path).map_err(|e| format!("{origin}: {e}"))?;
        creds = ClientCredentials::from_json(&text, &origin)?;
    }

    match (&inputs.env_access_key_id, &inputs.env_secret_access_key) {
        (Some(id), Some(secret)) => {
            creds.insert(id, secret, "S4_ACCESS_KEY_ID / S4_SECRET_ACCESS_KEY")?;
        }
        (None, None) => {}
        _ => {
            return Err(format!(
                "{ENV_ACCESS_KEY_ID} and {ENV_SECRET_ACCESS_KEY} must be set together"
            ));
        }
    }

    if inputs.insecure_skip_signature_verification {
        if !creds.is_empty() {
            return Err(
                "--insecure-skip-signature-verification cannot be combined with client \
                 credentials (--credentials / S4_ACCESS_KEY_ID): the credentials would be ignored"
                    .to_owned(),
            );
        }
        return Ok(ClientAuthMode::InsecureSkipVerification);
    }

    if creds.is_empty() {
        return Err(NO_CREDENTIALS_ERROR.to_owned());
    }
    Ok(ClientAuthMode::Verify(creds))
}

/// Installs the auth mode on an s3s service builder.
pub fn apply(builder: &mut S3ServiceBuilder, mode: &ClientAuthMode) {
    match mode {
        ClientAuthMode::Verify(creds) => {
            builder.set_auth(creds.to_simple_auth());
            builder.set_skip_signature_verification(false);
        }
        ClientAuthMode::InsecureSkipVerification => {
            builder.set_auth(s3s::auth::AcceptAnyAuth::new());
            builder.set_skip_signature_verification(true);
        }
    }
}

/// The banner logged (at ERROR) and printed to stderr at startup when the
/// insecure mode is on.
#[must_use]
pub fn insecure_banner(listen_host: &str) -> String {
    let exposure = if is_loopback_host(listen_host) {
        "The listener is bound to a loopback address."
    } else {
        "The listener is NOT bound to a loopback address: anyone who can reach this port can \
         read, overwrite and delete every object the backend credentials can reach."
    };
    format!(
        "!!! INSECURE: --insecure-skip-signature-verification is set. S4 is NOT verifying \
         SigV2/SigV4 signatures; any access key and any signature are accepted, and bucket \
         policies / rate limits keyed on the access key can be bypassed by naming another key. \
         {exposure} Use this only behind a component that authenticates every request. !!!"
    )
}

fn is_loopback_host(host: &str) -> bool {
    let h = host.trim_start_matches('[').trim_end_matches(']');
    h.eq_ignore_ascii_case("localhost")
        || h.parse::<std::net::IpAddr>()
            .is_ok_and(|ip| ip.is_loopback())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn inputs() -> ClientAuthInputs<'static> {
        ClientAuthInputs::default()
    }

    #[test]
    fn nothing_configured_fails_closed() {
        let err = resolve(&inputs()).unwrap_err();
        assert!(err.contains("no client credentials configured"), "{err}");
    }

    #[test]
    fn env_pair_selects_verify() {
        let mut i = inputs();
        i.env_access_key_id = Some("AKIACLIENT".into());
        i.env_secret_access_key = Some("client-secret-123".into());
        match resolve(&i).unwrap() {
            ClientAuthMode::Verify(c) => assert_eq!(c.len(), 1),
            ClientAuthMode::InsecureSkipVerification => panic!("must verify"),
        }
    }

    #[test]
    fn half_env_pair_is_an_error() {
        let mut i = inputs();
        i.env_access_key_id = Some("AKIACLIENT".into());
        assert!(resolve(&i).is_err());
    }

    #[test]
    fn insecure_requires_explicit_flag_and_no_creds() {
        let mut i = inputs();
        i.insecure_skip_signature_verification = true;
        assert!(matches!(
            resolve(&i).unwrap(),
            ClientAuthMode::InsecureSkipVerification
        ));
        i.env_access_key_id = Some("AKIACLIENT".into());
        i.env_secret_access_key = Some("client-secret-123".into());
        assert!(resolve(&i).is_err());
    }

    #[test]
    fn credentials_file_parses_and_merges_with_env() {
        let dir = tempfile::tempdir().unwrap();
        let p = dir.path().join("creds.json");
        std::fs::write(
            &p,
            r#"[{"access_key_id":"AKIAONE","secret_access_key":"secret-one-xx"},
                {"access_key_id":"AKIATWO","secret_access_key":"secret-two-xx"}]"#,
        )
        .unwrap();
        let mut i = ClientAuthInputs {
            credentials_file: Some(&p),
            ..ClientAuthInputs::default()
        };
        i.env_access_key_id = Some("AKIATHREE".into());
        i.env_secret_access_key = Some("secret-three".into());
        match resolve(&i).unwrap() {
            ClientAuthMode::Verify(c) => {
                assert_eq!(c.len(), 3);
                let auth = c.to_simple_auth();
                assert_eq!(auth.lookup("AKIATWO").unwrap().expose(), "secret-two-xx");
            }
            ClientAuthMode::InsecureSkipVerification => panic!("must verify"),
        }
    }

    #[test]
    fn credentials_file_rejects_bad_entries() {
        for bad in [
            "[]",
            "not json",
            r#"[{"access_key_id":"","secret_access_key":"longenough"}]"#,
            r#"[{"access_key_id":"AK","secret_access_key":"short"}]"#,
            r#"[{"access_key_id":"A/K","secret_access_key":"longenough"}]"#,
            r#"[{"access_key_id":"AK","secret_access_key":"longenough","extra":1}]"#,
            r#"[{"access_key_id":"AK","secret_access_key":"longenough"},
                {"access_key_id":"AK","secret_access_key":"longenough2"}]"#,
        ] {
            assert!(ClientCredentials::from_json(bad, "t").is_err(), "{bad}");
        }
    }

    #[test]
    fn missing_file_is_an_error() {
        let i = ClientAuthInputs {
            credentials_file: Some(Path::new("/definitely/not/here.json")),
            ..ClientAuthInputs::default()
        };
        assert!(resolve(&i).is_err());
    }

    #[test]
    fn debug_does_not_leak_secrets() {
        let c = ClientCredentials::from_json(
            r#"[{"access_key_id":"AKIAONE","secret_access_key":"TOP-SECRET-VALUE"}]"#,
            "t",
        )
        .unwrap();
        let d = format!("{:?}", ClientAuthMode::Verify(c));
        assert!(d.contains("AKIAONE"));
        assert!(!d.contains("TOP-SECRET-VALUE"));
    }

    #[test]
    fn banner_mentions_exposure() {
        assert!(insecure_banner("127.0.0.1").contains("loopback address."));
        assert!(insecure_banner("::1").contains("loopback address."));
        assert!(insecure_banner("0.0.0.0").contains("NOT bound to a loopback"));
    }
}
