S4 - Squished S3 compression gateway (AWS Marketplace AMI)
==========================================================

S4 listens on port 8014 and speaks the S3 API. Point your S3 clients at
http://<this-instance-private-ip>:8014 and S4 compresses objects
transparently before storing them in your S3 bucket.

CLIENT CREDENTIALS (required since S4 1.5.3, GHSA-wqj5-2f9g-wm79)
-----------------------------------------------------------------
S4 verifies the SigV2 / SigV4 signature of every client request. Clients
must sign with the key pair stored in:

    /etc/s4/client-credentials.env   (root only, mode 0600)

    sudo cat /etc/s4/client-credentials.env

A random pair was generated on first boot (also when launched with the
Marketplace CloudFormation Quick Launch template, which takes no
credential parameters). To use your own pair, edit the file and run
sudo systemctl restart s4.

Use them as the client's AWS access key, e.g.

    export AWS_ACCESS_KEY_ID=<S4_ACCESS_KEY_ID>
    export AWS_SECRET_ACCESS_KEY=<S4_SECRET_ACCESS_KEY>
    aws s3 ls --endpoint-url http://<instance-ip>:8014

These are NOT the credentials S4 uses towards S3. S4 reaches your bucket
with the instance profile (IAM role) attached to this instance; attach a
role allowing the S3 actions you need on your bucket.

To rotate: edit /etc/s4/client-credentials.env (keep mode 0600), then
    sudo systemctl restart s4

CONFIGURATION
-------------
/etc/s4/s4.env      codec, dispatcher, backend endpoint, image
                    (S4_BACKEND_ENDPOINT defaults to the regional S3
                    endpoint of this instance)
systemctl status s4 / journalctl -u s4    service status and logs

Documentation: https://github.com/abyo-software/s4#readme
Operations runbook: https://github.com/abyo-software/s4/blob/main/docs/ops/runbook.md
Support: https://github.com/abyo-software/s4/issues
