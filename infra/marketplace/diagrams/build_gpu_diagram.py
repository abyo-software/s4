#!/usr/bin/env python3
"""Architecture diagram for the S4 GPU AMI CloudFormation Quick Launch
(AWS Marketplace product prod-l5my73chs43y6).

The diagram draws exactly what templates/s4-gpu-gw-1.5.3-r2.yaml (a copy of
s3://abyo-mp-cft-393886308285/cft/gpu-gw-1.5.3-r2.yaml) deploys: one
AWS::EC2::SecurityGroup (tcp 22 and 8014 from AllowedCidr) and one
AWS::EC2::Instance (GPU, default g4dn.xlarge, IMDSv2, encrypted gp3 root
volume) in a VPC and subnet the buyer picks. The template creates no load
balancer, IAM role, NAT or gateway, and no S3 bucket. The buyer's existing
S3 bucket and the instance profile the buyer attaches are drawn dashed and
labelled as not created by the stack.

Marketplace rejected change set chm0h66i4vy0l5ejak03ify1k (2026-12-08)
because the previous diagram (cft/diagrams/gpu-gw.png) used coloured
rectangles instead of the official icons.

Icons come from the official AWS Architecture Icons package
(https://aws.amazon.com/architecture/icons/, release 07312026) and are
embedded as data URIs, so the SVG is self-contained.

  python build_gpu_diagram.py <unzipped Icon-package dir> <out dir>

Render the PNG (1280x720) with headless Chrome, e.g.
  chrome --headless --hide-scrollbars --window-size=1280,720 \
      --screenshot=s4-gpu-gw.png file:///.../s4-gpu-gw.svg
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
    "iamrole": "Resource-Icons_07312026/Res_Security-Identity/Res_AWS-Identity-Access-Management_Role_48.svg",
    "users": "Resource-Icons_07312026/Res_General-Icons/Res_48_Light/Res_Users_48_Light.svg",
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

    def line(self, x1, y1, x2, y2, color=MUTED) -> None:
        self.parts.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" '
                          f'stroke-width="1.4" stroke-dasharray="3,3"/>')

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


def build(icon_root: Path) -> str:
    d = Doc(icon_root)
    d.text(30, 38, "S4 GPU S3 Compression Gateway - AWS Marketplace CloudFormation Quick Launch",
           size=22, weight="bold")

    # S3 clients outside the diagrammed AWS resources
    d.icon("users", 52, 340, 64)
    d.lines(84, 425, ["S3 clients / applications", "(source IPs in AllowedCidr,", "default 10.0.0.0/8)"],
            size=12, anchor="middle")

    # groups
    d.group(200, 60, 1060, 615, INK, "AWS Cloud", icon="cloud")
    d.group(220, 105, 1020, 555, "#00A4A6", "AWS Region (the Region you launch the stack in)",
            icon="region", dashed=True)
    d.group(450, 150, 560, 490, "#8C4FFF", "VPC (existing - VpcId parameter)", icon="vpc")
    d.group(470, 198, 520, 422, "#00A4A6", "Subnet (existing - SubnetId parameter)", icon="subnet",
            fill="#E6F6F7")
    d.group(495, 250, 470, 340, "#DD344C", "Security group (created by the stack)", fill="#FFFFFF")
    d.lines(503, 292, ["Inbound tcp 8014 (S3 API) and tcp 22 (SSH)", "from AllowedCidr only"],
            size=12, fill="#DD344C")

    # CloudFormation stack
    d.icon("cfn", 250, 160, 56)
    d.lines(250, 236, ["AWS CloudFormation", "Quick Launch stack"], size=13, weight="bold")
    d.lines(250, 274, ["Creates only:", "- 1 security group", "- 1 EC2 instance"], size=12, fill=MUTED)
    d.arrow(310, 188, 491, 262, color=MUTED, dashed=True)
    d.text(345, 206, "provisions", size=12, fill=MUTED)

    # EC2 instance + root volume
    d.icon("ec2", 520, 350, 64)
    d.text(596, 372, "Amazon EC2 instance (created)", size=14, weight="bold")
    d.lines(596, 392, ["S4 GPU AMI from AWS Marketplace",
                       "S4 gateway (systemd), S3 API on tcp 8014",
                       "GPU instance, default g4dn.xlarge",
                       "IMDSv2 required; optional key pair"], size=12, fill=MUTED)
    d.icon("ebs", 528, 480, 48)
    d.lines(588, 500, ["Amazon EBS root volume", "(created with the instance) gp3, encrypted"],
            size=12, fill=MUTED)

    # clients -> instance
    d.arrow(120, 375, 516, 382)
    d.lines(250, 345, ["tcp 8014 S3 API (SigV4)", "tcp 22 SSH"], size=12)

    # buyer's existing S3 bucket (not created)
    d.icon("s3", 1100, 250, 56)
    d.lines(1060, 326, ["Amazon S3 bucket", "(your existing bucket;", "not created by the stack)",
                        "stores the compressed", "objects (S3 API, HTTPS)"], size=12)
    d.arrow(812, 366, 1096, 285, both=True)

    # instance profile the buyer attaches (not created)
    d.icon("iamrole", 1104, 450, 48)
    d.lines(1060, 516, ["IAM role / instance profile", "(yours, attached to the", "instance; not created)"],
            size=12, fill=MUTED)
    d.line(786, 434, 1100, 474)

    d.text(30, 702, "Not created by this template: load balancer, NAT or internet gateway, IAM role, "
           "S3 bucket. The instance reaches S3 over your VPC's existing route.", size=12, fill=MUTED)
    return d.render()


def main() -> None:
    icon_root, out = Path(sys.argv[1]), Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    p = out / "s4-gpu-gw.svg"
    p.write_text(build(icon_root), encoding="utf-8")
    print(p)


if __name__ == "__main__":
    main()
