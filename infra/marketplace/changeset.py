#!/usr/bin/env python3
"""Build AWS Marketplace Catalog API change sets for an s4 release.

Every document is derived from the PREVIOUS accepted change set or the live
entity, so the structure (titles, compatible services, override parameters,
access role, OS details, ...) follows what AWS already accepted; only the
version-specific fields are replaced. Prints the change-set list JSON for
`aws marketplace-catalog start-change-set --change-set file://...`.
Submitting is a separate, deliberate step.

  # container: previous = describe-change-set output of the last container
  # AddDeliveryOptions change set
  changeset.py container-add --previous prev.json \
      --image <mp-ecr>/abyo-software/s4:1.5.3-1 \
      --chart <mp-ecr>/abyo-software/s4-helm:0.6.0 --version-title 1.5.3 \
      --release-notes infra/marketplace/text/1.5.3-release-notes.txt \
      --usage infra/marketplace/text/1.5.3-container-usage-instructions.txt

  # AMI: previous = describe-change-set output of the last AMI AddDeliveryOptions
  changeset.py ami-add --previous prev-gpu.json --ami-id ami-... \
      --template-url https://abyo-mp-cft-393886308285.s3.amazonaws.com/cft/gpu-gw-1.5.3.yaml \
      --version-title 1.5.3 --release-notes ... --usage ...

  # restrict: entity = describe-entity output; versions matched by title
  changeset.py restrict --entity entity.json --versions 1.4.1,1.5.0,1.5.1,1.5.2
"""
from __future__ import annotations

import argparse
import copy
import json
import re
import sys

ASCII_OK = re.compile(r"^[\x09\x0a\x0d\x20-\x7e]*$")


def read_text(path: str) -> str:
    with open(path, encoding="utf-8") as f:
        text = f.read().strip()
    if not ASCII_OK.match(text):
        bad = sorted({c for c in text if not ASCII_OK.match(c)})
        sys.exit(f"{path}: non-ASCII characters {bad!r} (Marketplace rejects them)")
    return text


def details_of(change: dict) -> dict:
    if "DetailsDocument" in change and change["DetailsDocument"]:
        return change["DetailsDocument"]
    return json.loads(change["Details"])


def previous_add(path: str, entity_type_prefix: str) -> tuple[dict, dict]:
    with open(path, encoding="utf-8") as f:
        doc = json.load(f)
    for ch in doc.get("ChangeSet", []):
        if ch.get("ChangeType") == "AddDeliveryOptions" and ch["Entity"]["Type"].startswith(
            entity_type_prefix
        ):
            return ch["Entity"], details_of(ch)
    sys.exit(f"{path}: no AddDeliveryOptions change for {entity_type_prefix}")


def strip_ids(opt: dict) -> dict:
    opt = copy.deepcopy(opt)
    opt.pop("Id", None)
    return opt


def entity_ref(entity: dict) -> dict:
    return {"Type": entity["Type"], "Identifier": entity["Identifier"]}


def container_add(a: argparse.Namespace) -> list:
    entity, prev = previous_add(a.previous, "ContainerProduct")
    new = copy.deepcopy(prev)
    new["Version"] = {"VersionTitle": a.version_title, "ReleaseNotes": read_text(a.release_notes)}
    usage = read_text(a.usage)
    opts = []
    for opt in prev["DeliveryOptions"]:
        opt = strip_ids(opt)
        helm = opt["Details"].get("HelmDeliveryOptionDetails")
        if helm is None:
            sys.exit("previous container option is not a Helm delivery option; extend this script")
        helm["ContainerImages"] = [a.image]
        helm["HelmChartUri"] = a.chart
        helm["UsageInstructions"] = usage
        opts.append(opt)
    new["DeliveryOptions"] = opts
    return [{"ChangeType": "AddDeliveryOptions", "Entity": entity_ref(entity), "DetailsDocument": new}]


AMI_RE = re.compile(r"^ami-[0-9a-f]{8,17}$")
TEMPLATE_RE = re.compile(r"^https://.+\.(ya?ml|json|template)$")


def replace_strings(node, pred, value, hits: list):
    """Recursively replace every string leaf matching pred (schema-agnostic)."""
    if isinstance(node, dict):
        return {k: replace_strings(v, pred, value, hits) for k, v in node.items()}
    if isinstance(node, list):
        return [replace_strings(v, pred, value, hits) for v in node]
    if isinstance(node, str) and pred(node):
        hits.append(node)
        return value
    return node


def ami_add(a: argparse.Namespace) -> list:
    entity, prev = previous_add(a.previous, "AmiProduct")
    new = copy.deepcopy(prev)
    new["Version"] = {"VersionTitle": a.version_title, "ReleaseNotes": read_text(a.release_notes)}
    usage = read_text(a.usage)
    opts = []
    for opt in prev["DeliveryOptions"]:
        opt = strip_ids(opt)
        kind = next(iter(opt["Details"]))
        det = opt["Details"][kind]
        if kind not in ("AmiDeliveryOptionDetails", "DeploymentTemplateDeliveryOptionDetails"):
            sys.exit(f"unknown delivery option kind {kind}; extend this script")
        ami_hits: list = []
        det = replace_strings(det, AMI_RE.match, a.ami_id, ami_hits)
        if not ami_hits:
            sys.exit(f"{kind}: no AMI id found to replace")
        if kind == "DeploymentTemplateDeliveryOptionDetails":
            if not a.template_url:
                sys.exit("previous version has a CloudFormation option: pass --template-url")
            tpl_hits: list = []
            det = replace_strings(det, TEMPLATE_RE.match, a.template_url, tpl_hits)
            if len(tpl_hits) != 1:
                sys.exit(f"expected exactly one template URL in the previous option, found {tpl_hits}")
        if "UsageInstructions" in det:
            det["UsageInstructions"] = usage
        opt["Details"] = {kind: det}
        opts.append(opt)
    new["DeliveryOptions"] = opts
    return [{"ChangeType": "AddDeliveryOptions", "Entity": entity_ref(entity), "DetailsDocument": new}]


def restrict(a: argparse.Namespace) -> list:
    with open(a.entity, encoding="utf-8") as f:
        ent = json.load(f)
    details = ent.get("DetailsDocument") or json.loads(ent["Details"])
    wanted = {v.strip() for v in a.versions.split(",") if v.strip()}
    ids, seen = [], set()
    for ver in details.get("Versions", []):
        title = (ver.get("VersionTitle") or "").strip()
        if title in wanted:
            seen.add(title)
            for opt in ver.get("DeliveryOptions", []):
                if opt.get("Visibility", "Public") != "Restricted":
                    ids.append(opt["Id"])
    missing = wanted - seen
    if missing:
        print(f"note: versions not on this listing: {sorted(missing)}", file=sys.stderr)
    if not ids:
        sys.exit("nothing to restrict")
    print(f"restricting {len(ids)} delivery option(s) of {sorted(seen)}", file=sys.stderr)
    return [
        {
            "ChangeType": "RestrictDeliveryOptions",
            "Entity": {"Type": ent["EntityType"], "Identifier": ent["EntityIdentifier"]},
            "DetailsDocument": {"DeliveryOptionIds": ids},
        }
    ]


def main() -> None:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    c = sub.add_parser("container-add")
    c.add_argument("--previous", required=True)
    c.add_argument("--image", required=True)
    c.add_argument("--chart", required=True)
    c.add_argument("--version-title", required=True)
    c.add_argument("--release-notes", required=True)
    c.add_argument("--usage", required=True)
    m = sub.add_parser("ami-add")
    m.add_argument("--previous", required=True)
    m.add_argument("--ami-id", required=True)
    m.add_argument("--template-url")
    m.add_argument("--version-title", required=True)
    m.add_argument("--release-notes", required=True)
    m.add_argument("--usage", required=True)
    r = sub.add_parser("restrict")
    r.add_argument("--entity", required=True)
    r.add_argument("--versions", required=True)
    a = p.parse_args()
    out = {"container-add": container_add, "ami-add": ami_add, "restrict": restrict}[a.cmd](a)
    json.dump(out, sys.stdout, indent=2, ensure_ascii=True)
    sys.stdout.write("\n")


if __name__ == "__main__":
    main()
