#!/usr/bin/env python3
"""Architecture diagrams for the S4 KV and S4 Weights CloudFormation Quick Launch.

The diagrams draw exactly what ../quicklaunch/s4kv.yaml and
../quicklaunch/s4weights.yaml (served as
s3://abyo-mp-cft-393886308285/cft/{s4kv,s4weights}-20261208.yaml) deploy: one
AWS::EC2::SecurityGroup, one AWS::IAM::Role with its AWS::IAM::InstanceProfile,
and one AWS::EC2::Instance (encrypted gp3 root and cache volumes, IMDSv2) in a
VPC and subnet the buyer picks. No load balancer, NAT or gateway is created.
S4 Weights also shows the buyer's existing S3 checkpoint bucket, which the
template does not create. (templates/ holds the old 2026-07 templates.)

Icons come from the official AWS Architecture Icons package
(https://aws.amazon.com/architecture/icons/, release 07312026) and are
embedded as data URIs, so the SVGs are self-contained.

  python build_diagrams.py <unzipped Icon-package dir> <out dir>

Render the PNGs (1280x720) with headless Chrome, e.g.
  chrome --headless --hide-scrollbars --window-size=1280,720 \
      --screenshot=s4kv.png file:///.../s4kv.svg
"""
from __future__ import annotations

import base64
import sys
from pathlib import Path

W, H = 1280, 720
FONT = "Arial, Helvetica, sans-serif"
INK = "#232F3E"
MUTED = "#545B64"

ICONS = {
    "cloud": "Architecture-Group-Icons_07312026/AWS-Cloud-logo_32.svg",
    "region": "Architecture-Group-Icons_07312026/Region_32.svg",
    "vpc": "Architecture-Group-Icons_07312026/Virtual-private-cloud-VPC_32.svg",
    "subnet": "Architecture-Group-Icons_07312026/Private-subnet_32.svg",
    "ec2": "Architecture-Service-Icons_07312026/Arch_Compute/48/Arch_Amazon-EC2_48.svg",
    "ebs": "Resource-Icons_07312026/Res_Storage/Res_Amazon-Elastic-Block-Store_Volume-gp3_48.svg",
    "cfn": "Architecture-Service-Icons_07312026/Arch_Management-Tools/48/Arch_AWS-CloudFormation_48.svg",
    "s3": "Architecture-Service-Icons_07312026/Arch_Storage/48/Arch_Amazon-Simple-Storage-Service_48.svg",
    "users": "Resource-Icons_07312026/Res_General-Icons/Res_48_Light/Res_Users_48_Light.svg",
    "iamrole": "Resource-Icons_07312026/Res_Security-Identity/Res_AWS-Identity-Access-Management_Role_48.svg",
}


def esc(s: str) -> str:
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


class Doc:
    def __init__(self, icon_root: Path):
        self.root = icon_root
        self.parts: list[str] = []

    def icon(self, name: str, x: float, y: float, size: float) -> None:
        data = (self.root / ICONS[name]).read_bytes()
        uri = "data:image/svg+xml;base64," + base64.b64encode(data).decode()
        self.parts.append(f'<image x="{x}" y="{y}" width="{size}" height="{size}" href="{uri}"/>')

    def text(self, x, y, s, size=13, weight="normal", fill=INK, anchor="start") -> None:
        self.parts.append(
            f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" '
            f'fill="{fill}" text-anchor="{anchor}">{esc(s)}</text>')

    def lines(self, x, y, rows, size=13, gap=17, **kw) -> None:
        for i, r in enumerate(rows):
            self.text(x, y + i * gap, r, size=size, **kw)

    def group(self, x, y, w, h, color, label, icon=None, dashed=False, fill="none") -> None:
        dash = ' stroke-dasharray="6,4"' if dashed else ""
        self.parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" '
                          f'stroke="{color}" stroke-width="1.5"{dash}/>')
        tx = x + 8
        if icon:
            self.icon(icon, x, y, 32)
            tx = x + 40
        self.text(tx, y + 21, label, size=13, weight="bold", fill=color if not icon else INK)

    def arrow(self, x1, y1, x2, y2, color=INK, dashed=False, both=False) -> None:
        dash = ' stroke-dasharray="5,4"' if dashed else ""
        start = ' marker-start="url(#arrowStart)"' if both else ""
        self.parts.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" '
                          f'stroke-width="1.6"{dash}{start} marker-end="url(#arrow)"/>')

    def render(self) -> str:
        defs = (
            '<defs>'
            f'<marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">'
            f'<path d="M0,0 L10,5 L0,10 z" fill="{INK}"/></marker>'
            f'<marker id="arrowStart" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="8" markerHeight="8" orient="auto">'
            f'<path d="M10,0 L0,5 L10,10 z" fill="{INK}"/></marker>'
            '</defs>')
        return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">'
                f'{defs}<rect width="{W}" height="{H}" fill="#FFFFFF"/>' + "".join(self.parts) + "</svg>\n")


def build(icon_root: Path, product: str) -> str:
    kv = product == "s4kv"
    d = Doc(icon_root)
    title = ("S4 KV (vLLM) - AWS Marketplace CloudFormation Quick Launch" if kv
             else "S4 Weights - AWS Marketplace CloudFormation Quick Launch")
    d.text(30, 38, title, size=22, weight="bold")

    # client outside the AWS Cloud
    d.icon("users", 52, 340, 64)
    d.lines(84, 425, ["Users / applications", "(AllowedCidr; SSH: SshCidr)"] if kv
            else ["Administrators / monitoring", "(AllowedCidr; SSH: SshCidr)"],
            size=12, anchor="middle")

    # groups
    d.group(200, 60, 1060, 615, INK, "AWS Cloud", icon="cloud")
    d.group(220, 105, 1020, 555, "#00A4A6", "AWS Region (the Region you launch the stack in)",
            icon="region", dashed=True)
    d.group(500, 150, 720, 490, "#8C4FFF", "VPC (existing - VpcId parameter)", icon="vpc")
    d.group(520, 198, 680, 422, "#00A4A6", "Subnet (existing - SubnetId parameter)", icon="subnet",
            fill="#E6F6F7")
    d.group(560, 250, 520, 340, "#DD344C", "Security group (created by the stack)", fill="#FFFFFF")
    ports = (["Inbound tcp 8000 (OpenAI API) from AllowedCidr only,", "tcp 22 (SSH) from SshCidr only"] if kv
             else ["Inbound tcp 8080 (health) from AllowedCidr only,", "tcp 22 (SSH) from SshCidr only"])
    d.lines(568, 292, ports, size=12, fill="#DD344C")

    # CloudFormation stack
    d.icon("cfn", 250, 160, 56)
    d.lines(250, 236, ["AWS CloudFormation", "Quick Launch stack"], size=13, weight="bold")
    d.lines(250, 274, ["Creates only:", "- 1 security group", "- 1 IAM role + instance profile",
                       "- 1 EC2 instance with " + ("1 EBS volume" if kv else "2 EBS volumes")],
            size=12, fill=MUTED)
    d.arrow(310, 188, 556, 270, color=MUTED, dashed=True)
    d.text(400, 210, "provisions", size=12, fill=MUTED)

    # EC2 instance + root volume
    d.icon("ec2", 600, 350, 64)
    ec2_rows = (["Amazon EC2 instance (created)", "S4 KV AMI from AWS Marketplace",
                 "vLLM OpenAI-compatible API :8000 (/v1), API key", "generated on first boot; GPU, default g6.xlarge",
                 "IMDSv2 required; SSM Session Manager or optional key pair"] if kv
                else ["Amazon EC2 instance (created)", "S4 Weights AMI from AWS Marketplace",
                      "Checkpoint runner, health :8080", "GPU instance, default g6.xlarge",
                      "IMDSv2 required; SSM Session Manager or optional key pair"])
    d.text(680, 372, ec2_rows[0], size=14, weight="bold")
    d.lines(680, 392, ec2_rows[1:], size=12, fill=MUTED)
    d.icon("ebs", 608, 480, 48)
    d.lines(668, 500, ["Amazon EBS root volume (RootVolumeSize, default 200 GiB;",
                       "holds the model cache); gp3, encrypted, deleted with the instance"] if kv
            else ["Amazon EBS volumes (created with the instance): root 120 GiB",
                  "and checkpoint cache; gp3, encrypted, deleted with the instance"],
            size=12, fill=MUTED)

    # client -> instance
    d.arrow(120, 372, 596, 382)
    d.lines(250, 360, ["tcp 8000 OpenAI API, tcp 22 SSH"] if kv
            else ["tcp 8080 health, tcp 22 SSH"], size=12)

    if kv:
        d.icon("iamrole", 250, 470, 44)
        d.lines(302, 484, ["IAM role + instance profile", "(created, attached to the instance):",
                           "SSM Session Manager,", "CloudWatch metrics (S4KV)"], size=12)
    else:
        d.icon("s3", 250, 450, 56)
        d.lines(250, 526, ["Amazon S3 bucket", "(your existing checkpoint registry;",
                           " not created by this stack)"], size=12)
        d.arrow(598, 400, 312, 462, both=True)
        d.lines(350, 470, ["compressed checkpoints", "(S3 API)"], size=12)
        d.icon("iamrole", 250, 584, 40)
        d.lines(298, 596, ["IAM role + instance profile (created):",
                           "RegisterUsage; S3 Get/Put/List only in",
                           "RegistryS3Prefix; SSM; CloudWatch"], size=11, gap=14)

    note = ("Not created by this template: load balancer, NAT or internet gateway. "
            "The model is downloaded from Hugging Face through the subnet's internet route."
            if kv else
            "Not created by this template: S3 bucket, load balancer, NAT or internet gateway. "
            "The subnet needs a route to Amazon S3 and AWS Marketplace Metering.")
    d.text(30, 702, note, size=12, fill=MUTED)
    return d.render()


def main() -> None:
    icon_root, out = Path(sys.argv[1]), Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    for p in ("s4kv", "s4weights"):
        (out / f"{p}.svg").write_text(build(icon_root, p), encoding="utf-8")
        print(out / f"{p}.svg")


if __name__ == "__main__":
    main()
