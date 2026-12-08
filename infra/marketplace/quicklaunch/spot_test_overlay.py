#!/usr/bin/env python3
"""Make a seller-account test copy of a Quick Launch template that runs on Spot.

The seller account has no On-Demand G-instance quota (L-DB2E81BA = 0) but has
Spot G quota, so the test launch adds exactly one thing to the release
template: a launch template with one-time Spot market options, referenced by
the AWS::EC2::Instance. Every other line is the release template unchanged.

  spot_test_overlay.py s4kv.yaml > s4kv-spot-test.yaml
"""
from __future__ import annotations

import sys

LT = """\
  TestSpotLaunchTemplate:
    Type: AWS::EC2::LaunchTemplate
    Properties:
      LaunchTemplateData:
        InstanceMarketOptions:
          MarketType: spot
          SpotOptions:
            SpotInstanceType: one-time
            InstanceInterruptionBehavior: terminate

"""
REF = """\
      LaunchTemplate:
        LaunchTemplateId: !Ref TestSpotLaunchTemplate
        Version: !GetAtt TestSpotLaunchTemplate.LatestVersionNumber
"""


def main() -> None:
    src = open(sys.argv[1], encoding="utf-8").read()
    anchor_res = "\nResources:\n"
    anchor_inst = "    Type: AWS::EC2::Instance\n    Properties:\n"
    if src.count(anchor_res) != 1 or src.count(anchor_inst) != 1:
        sys.exit("template layout not recognised")
    out = src.replace(anchor_res, anchor_res + LT, 1).replace(anchor_inst, anchor_inst + REF, 1)
    sys.stdout.write(out)


if __name__ == "__main__":
    main()
