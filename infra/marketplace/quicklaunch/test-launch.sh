#!/bin/bash
# Seller-account test launch of a Quick Launch template on Spot.
#
#   PROFILE=... REGION=... VPC=vpc-... SUBNETS="subnet-a subnet-b" CIDR=x.x.x.x/32 \
#   AMI=ami-... [BUCKET=... PREFIX=...] test-launch.sh <s4kv|s4weights> [attempts]
#
# The seller account has no On-Demand G quota, so spot_test_overlay.py adds a
# one-time Spot launch template to the release template. Spot capacity for
# g6 is often short, so this rotates subnets (AZs) and g6.2xlarge/g6.xlarge
# until the stack reaches CREATE_COMPLETE. Every stack is tagged
# purpose=s4-mp-test; failed stacks are deleted. Delete the stack that
# succeeds as soon as the check is done:
#   aws cloudformation delete-stack --stack-name <name>
set -u
P=$1; N=${2:-8}
a(){ aws --profile "$PROFILE" --region "$REGION" "$@"; }
here=$(cd "$(dirname "$0")" && pwd)
tpl=$(mktemp); python3 "$here/spot_test_overlay.py" "$here/$P.yaml" > "$tpl"
read -r -a subs <<< "$SUBNETS"; types=(g6.2xlarge g6.xlarge)
if [ "$P" = s4kv ]; then
  extra="ParameterKey=RootVolumeSize,ParameterValue=120"
else
  extra="ParameterKey=CheckpointCacheVolumeSize,ParameterValue=50 ParameterKey=RegistryS3Bucket,ParameterValue=$BUCKET ParameterKey=RegistryS3Prefix,ParameterValue=$PREFIX"
fi
for i in $(seq 0 $((N-1))); do
  sub=${subs[$((i % ${#subs[@]}))]}; t=${types[$(( (i / ${#subs[@]}) % 2 ))]}; s=$P-mp-test-$(date +%H%M%S)
  # shellcheck disable=SC2086
  a cloudformation create-stack --stack-name "$s" --template-body "file://$tpl" --capabilities CAPABILITY_IAM \
    --tags Key=purpose,Value=s4-mp-test --on-failure DELETE \
    --parameters ParameterKey=AmiId,ParameterValue="$AMI" ParameterKey=InstanceType,ParameterValue="$t" \
      ParameterKey=VpcId,ParameterValue="$VPC" ParameterKey=SubnetId,ParameterValue="$sub" \
      ParameterKey=AllowedCidr,ParameterValue="$CIDR" ParameterKey=SshCidr,ParameterValue="$CIDR" $extra >/dev/null || exit 1
  while :; do
    st=$(a cloudformation describe-stacks --stack-name "$s" --query "Stacks[0].StackStatus" --output text 2>/dev/null || echo GONE)
    [ "$st" = CREATE_IN_PROGRESS ] || break; sleep 15
  done
  echo "$(date -u +%T) $s $t $sub -> $st"
  if [ "$st" = CREATE_COMPLETE ]; then
    a cloudformation describe-stacks --stack-name "$s" --query "Stacks[0].Outputs[].[OutputKey,OutputValue]" --output text
    rm -f "$tpl"; exit 0
  fi
  a cloudformation wait stack-delete-complete --stack-name "$s" 2>/dev/null
done
rm -f "$tpl"; echo "no capacity after $N attempts"; exit 2
