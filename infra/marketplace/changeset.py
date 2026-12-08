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

  # change sets older than 90 days are not listed: pass the describe-entity
  # output as --previous plus --from-version <title> (and, for AMIs,
  # --access-role-arn <ingestion role>, optionally --architecture-diagram <url>)

  # replace the CloudFormation option's architecture diagram on a live version
  # (UpdateDeliveryOptions; every other field is copied from describe-entity)
  changeset.py ami-update-diagram --entity entity.json --from-version 0.1.0-ql       --access-role-arn <ingestion role> --architecture-diagram https://.../new.png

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


def _ami_source(src: dict, access_role_arn: str | None) -> dict:
    if not access_role_arn:
        sys.exit("--previous is a describe-entity document: pass --access-role-arn "
                 "(the AMI ingestion role; the entity does not expose it)")
    osd = src["OperatingSystem"]
    out = {
        "AmiId": src["Image"],
        "AccessRoleArn": access_role_arn,
        "UserName": osd["Username"],
        "OperatingSystemName": osd["Name"],
        "OperatingSystemVersion": osd["Version"],
    }
    if osd.get("ScanningPort") is not None:
        out["ScanningPort"] = osd["ScanningPort"]
    return out


def entity_version_as_add(ent: dict, entity_type_prefix: str, a: argparse.Namespace) -> tuple[dict, dict]:
    """Rebuild an AddDeliveryOptions DetailsDocument from a live entity version.

    The Catalog API only lists change sets from the last 90 days, so after a
    quiet period there is no previous change set to copy. describe-entity
    still has every version, in a different (read) schema; map it back.
    """
    if not ent["EntityType"].startswith(entity_type_prefix):
        sys.exit(f"entity type {ent['EntityType']} is not {entity_type_prefix}")
    if not a.from_version:
        sys.exit("--previous is a describe-entity document: pass --from-version <VersionTitle>")
    details = ent.get("DetailsDocument") or json.loads(ent["Details"])
    ver = next((v for v in details.get("Versions", []) if v.get("VersionTitle") == a.from_version), None)
    if ver is None:
        sys.exit(f"version {a.from_version!r} not found on {ent['EntityIdentifier']}")
    sources = {s["Id"]: s for s in ver.get("Sources", [])}
    opts = []
    for opt in ver["DeliveryOptions"]:
        kind = opt["Type"]
        src = sources[opt["SourceId"]]
        usage = (opt.get("Instructions") or {}).get("Usage", "")
        if kind == "Helm":
            images = [i for s in sources.values() if s["Type"] == "DockerImages" for i in s["Images"]]
            helm = {
                "CompatibleServices": opt["Compatibility"]["AWSServices"],
                "ContainerImages": images,
                "HelmChartUri": src["HelmChartUri"],
                "Description": opt["ShortDescription"],
                "UsageInstructions": usage,
            }
            for k in ("MarketplaceServiceAccountName", "ReleaseName", "Namespace"):
                if opt.get(k):
                    helm[k] = opt[k]
            if opt.get("OverrideParameters"):
                helm["OverrideParameters"] = [
                    {"Key": p["Key"], "DefaultValue": p["Default"]} for p in opt["OverrideParameters"]
                ]
            opts.append({"DeliveryOptionTitle": opt["Title"], "Details": {"HelmDeliveryOptionDetails": helm}})
        elif kind == "AmazonMachineImage":
            rec = opt.get("Recommendations") or {}
            det = {
                "AmiSource": _ami_source(src, a.access_role_arn),
                "UsageInstructions": usage,
                "RecommendedInstanceType": rec["InstanceType"],
                "SecurityGroups": [
                    {"IpProtocol": g["Protocol"], "FromPort": g["FromPort"], "ToPort": g["ToPort"],
                     "IpRanges": g["CidrIps"]}
                    for g in rec.get("SecurityGroups", [])
                ],
            }
            opts.append({"Details": {"AmiDeliveryOptionDetails": det}})
        elif kind == "CloudFormationTemplate":
            diagram = a.architecture_diagram or src.get("ArchitectureDiagram")
            tsrc = []
            for sp in src.get("SourceParameters", []):
                tsrc.append({"ParameterName": sp["ParameterName"],
                             "AmiSource": _ami_source(sources[sp["SourceId"]], a.access_role_arn)})
            det = {
                "ShortDescription": opt["ShortDescription"],
                "LongDescription": opt["LongDescription"],
                "UsageInstructions": usage,
                "RecommendedInstanceType": (opt.get("Recommendations") or {})["InstanceType"],
                "ArchitectureDiagram": diagram,
                "Template": src["Template"],
                "TemplateSources": tsrc,
            }
            opts.append({"DeliveryOptionTitle": opt["Title"],
                         "Details": {"DeploymentTemplateDeliveryOptionDetails": det}})
        else:
            sys.exit(f"delivery option type {kind} not supported; extend this script")
    # drop the "@<revision>" suffix so a later unrelated change does not stale it
    entity = {"Type": ent["EntityType"], "Identifier": ent["EntityIdentifier"].split("@")[0]}
    return entity, {"Version": {"VersionTitle": ver["VersionTitle"]}, "DeliveryOptions": opts}


def previous_add(a: argparse.Namespace, entity_type_prefix: str) -> tuple[dict, dict]:
    path = a.previous
    with open(path, encoding="utf-8") as f:
        doc = json.load(f)
    if "EntityType" in doc:
        return entity_version_as_add(doc, entity_type_prefix, a)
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
    entity, prev = previous_add(a, "ContainerProduct")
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
    entity, prev = previous_add(a, "AmiProduct")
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


def ami_update_diagram(a: argparse.Namespace) -> list:
    with open(a.entity, encoding="utf-8") as f:
        ent = json.load(f)
    details = ent.get("DetailsDocument") or json.loads(ent["Details"])
    ver = next((v for v in details.get("Versions", []) if v.get("VersionTitle") == a.from_version), None)
    if ver is None:
        sys.exit(f"version {a.from_version!r} not found")
    cfn = [o for o in ver["DeliveryOptions"] if o["Type"] == "CloudFormationTemplate"]
    if len(cfn) != 1:
        sys.exit(f"expected one CloudFormation option on {a.from_version}, found {len(cfn)}")
    a.previous = a.entity
    entity, doc = entity_version_as_add(ent, "AmiProduct", a)
    opt = next(o for o in doc["DeliveryOptions"]
               if "DeploymentTemplateDeliveryOptionDetails" in o["Details"])
    det = opt["Details"]["DeploymentTemplateDeliveryOptionDetails"]
    # UpdateDeliveryOptions rejects Template / TemplateSources (the template
    # cannot change on an existing option); everything else is sent as is.
    det.pop("Template", None)
    det.pop("TemplateSources", None)
    return [{
        "ChangeType": "UpdateDeliveryOptions",
        "Entity": entity,
        "DetailsDocument": {"DeliveryOptions": [{"Id": cfn[0]["Id"], "Details": opt["Details"]}]},
    }]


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
    c.add_argument("--from-version", help="with a describe-entity --previous: VersionTitle to copy")
    c.add_argument("--access-role-arn")
    c.add_argument("--architecture-diagram")
    m = sub.add_parser("ami-add")
    m.add_argument("--previous", required=True)
    m.add_argument("--ami-id", required=True)
    m.add_argument("--template-url")
    m.add_argument("--version-title", required=True)
    m.add_argument("--release-notes", required=True)
    m.add_argument("--usage", required=True)
    m.add_argument("--from-version", help="with a describe-entity --previous: VersionTitle to copy")
    m.add_argument("--access-role-arn", help="AMI ingestion role (needed with a describe-entity --previous)")
    m.add_argument("--architecture-diagram", help="CloudFormation option diagram URL (default: previous)")
    u = sub.add_parser("ami-update-diagram")
    u.add_argument("--entity", required=True)
    u.add_argument("--from-version", required=True)
    u.add_argument("--access-role-arn", required=True)
    u.add_argument("--architecture-diagram", required=True)
    r = sub.add_parser("restrict")
    r.add_argument("--entity", required=True)
    r.add_argument("--versions", required=True)
    a = p.parse_args()
    out = {"container-add": container_add, "ami-add": ami_add,
           "ami-update-diagram": ami_update_diagram, "restrict": restrict}[a.cmd](a)
    json.dump(out, sys.stdout, indent=2, ensure_ascii=True)
    sys.stdout.write("\n")


if __name__ == "__main__":
    main()
