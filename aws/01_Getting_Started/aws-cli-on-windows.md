# AWS CLI on Windows

Contents

1. What is the AWS CLI

2. Benefits of installing and configuring it

3. Installing on Windows

4. Configuring the AWS CLI (SSO, console login, access keys, profiles)

5. Global options every command accepts

6. Command reference by service

7. Security best practices

8. Troubleshooting

9. Update / uninstall

10. Sources

## 1. What is the AWS CLI?

The AWS Command Line Interface (AWS CLI) is Amazon's official, open-source tool for managing AWS services from a terminal (Command Prompt, PowerShell, Windows Terminal, Git Bash). Almost everything you can click in the AWS Management Console - creating S3 buckets, starting EC2 instances, deploying Lambda functions, reading CloudWatch logs - can be done with a single aws command, and can therefore be scripted and automated.

Every command follows the same shape:

```
aws <service> <operation> [--parameters] [--global-options]
```

```
Example:  aws s3 ls
          aws ec2 describe-instances --region ap-south-1 --output table
```

Version 2 is the current major version and the one AWS recommends. It ships as a self-contained MSI installer for Windows (no separate Python install needed) and adds features such as IAM Identity Center (SSO) sign-in, aws login with console credentials, auto-prompt, a pager, and YAML output.

## 2. Benefits of installing and configuring the AWS CLI

| Benefit | What it means in practice |
|---|---|
| Speed | One command replaces many console clicks; e.g. list every instance in a region in a second. |
| Automation & scripting | Put commands in .bat / .ps1 / bash scripts, schedulers or CI/CD pipelines (GitHub Actions, Jenkins, GitLab). |
| Repeatability | The same script produces the same result in dev, staging and prod - fewer manual mistakes. |
| Bulk operations | Sync thousands of files to S3, tag hundreds of resources, or clean up old snapshots in one go. |
| Multiple accounts / roles | Named profiles let you switch between accounts, environments and roles with --profile. |
| Full API coverage | New AWS features usually reach the CLI at launch, sometimes before the console. |
| Powerful filtering | --query (JMESPath) and --output let you extract exactly the field you need for reports. |
| Foundation for other tools | Terraform, CDK, SAM, Serverless, kubectl (EKS) and SDKs reuse the same credentials/profiles. |
| Auditable | Every call is a signed API request recorded by CloudTrail, just like console actions. |

Why configuration matters: installing gives you the aws program; configuring tells it who you are (credentials), where to act (default region) and how to show results (output format). Without configuration nearly every command fails with "Unable to locate credentials".

## 3. Installing the AWS CLI on Windows

## Prerequisites

- 64-bit Windows 10/11 or Windows Server.

- Administrator rights (the installer raises a UAC prompt).

- An AWS account with an IAM Identity Center user, an IAM user, or console sign-in access.

## Option A - Graphical installer (easiest)

- Download the MSI: https://awscli.amazonaws.com/AWSCLIV2.msi

- Double-click it, accept the licence, click Next until Finish.

- Installs to C:\Program Files\Amazon\AWSCLIV2\ and is added to PATH automatically.

- Close and reopen your terminal so the new PATH is picked up.

## Option B - Command line (Command Prompt as Administrator)

```
msiexec.exe /i https://awscli.amazonaws.com/AWSCLIV2.msi
```

```
:: Silent install (no UI) - useful for many machines
msiexec.exe /i https://awscli.amazonaws.com/AWSCLIV2.msi /qn
```

## Option C - winget (Windows Package Manager)

```
winget install -e --id Amazon.AWSCLI
```

## Verify the installation

```
aws --version
:: Expected: aws-cli/2.x.x Python/3.x.x Windows/10 exe/AMD64 ...
```

```
where aws
:: Expected: C:\Program Files\Amazon\AWSCLIV2\aws.exe
```

If where aws shows an older v1 path first (e.g. a Python Scripts folder), uninstall v1 or move the v2 path higher in PATH - both versions use the same aws command name.

## 4. Configuring the AWS CLI

Pick one sign-in method. AWS recommends short-term credentials (methods 1 and 2) over long-term access keys.

## Method 1 - IAM Identity Center / SSO (recommended for organisations)

```
aws configure sso
  SSO session name (Recommended): codebucket
  SSO start URL [None]: https://<your-org>.awsapps.com/start
  SSO region [None]: ap-south-1
  SSO registration scopes [sso:account:access]: <Enter>
  (browser opens -> approve -> choose account and role)
  Default client Region [None]: ap-south-1
  CLI default output format [None]: json
  Profile name [...]: dev
```

```
aws sso login --profile dev      :: renew when the session expires
aws sso logout
```

## Method 2 - Console credentials with aws login (personal / small accounts)

```
aws login            :: opens a browser, sign in as you do in the console
aws login --profile dev
```

Uses the same identity you use for the AWS Console (IAM user, federated identity or root) and issues short-lived credentials; re-run aws login when the session ends. Requires a recent v2 release.

## Method 3 - IAM user access keys (legacy; use only when nothing else is possible)

```
aws configure
  AWS Access Key ID [None]: AKIAXXXXXXXXXXXXXXXX
  AWS Secret Access Key [None]: ****************************
  Default region name [None]: ap-south-1
  Default output format [None]: json
```

```
aws configure --profile prod     :: create a second, named profile
```

## Verify who you are

```
aws sts get-caller-identity
aws sts get-caller-identity --profile dev --query Account --output text
```

## Where the settings are stored on Windows

| File | Contents |
|---|---|
| %USERPROFILE%\.aws\config | Region, output format, SSO sessions, role settings for each profile ([default], [profile dev]). |
| %USERPROFILE%\.aws\credentials | Access keys (only if Method 3 is used) per profile ([default], [prod]). |

```
[default]
region = ap-south-1
output = json
```

```
[profile dev]
sso_session = codebucket
sso_account_id = 111122223333
sso_role_name = DeveloperAccess
region = ap-south-1
```

```
[sso-session codebucket]
sso_start_url = https://<your-org>.awsapps.com/start
```

```
sso_region = ap-south-1
```

## Working with profiles

| Command | Purpose |
|---|---|
| aws configure list | Show the active settings and where each value came from |
| aws configure list-profiles | List all profile names |
| aws configure get region --profile dev | Read one setting |
| aws configure set region us-east-1 --profile dev | Change one setting without the wizard |
| aws s3 ls --profile prod | Run a single command as another profile |
| set AWS PROFILE=dev _ | Use profile for this Command Prompt window |
| $env:AWS PROFILE="dev" _ | Same, in PowerShell |
| setx AWS PROFILE dev _ | Persist for new windows (user environment variable) |

## Order of precedence (highest wins)

1. Command-line options (--region, --profile, --output)

2. Environment variables (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_SESSION_TOKEN,

AWS_PROFILE, AWS_REGION, AWS_DEFAULT_OUTPUT)

3. Credentials file, then config file

4. Container / EC2 instance role credentials (when running on AWS)

## 5. Global options (work with any command)

| Option | Use |
|---|---|
| --profile &lt;name> | Choose a named profile |
| --region &lt;code> | Override region, e.g. ap-south-1 (Mumbai), us-east-1 |
| --output json\|yaml\|yaml-stream\|text\|table | Output format |
| --query "&lt;JMESPath>" | Filter/shape output on the client side |
| --filters Name=...,Values=... | Server-side filtering (EC2 and others) |
| --no-cli-pager | Print everything without the 'more' pager (good for scripts) |
| --dry-run | Check permissions without making changes (EC2) |
| --debug | Verbose log of the request - for troubleshooting |
| --cli-auto-prompt | Interactive prompt that suggests commands and parameters |
| aws &lt;service> help | Built-in documentation, e.g. aws s3 help, aws ec2 run-instances help |

```
aws ec2 describe-instances ^
  --query "Reservations[].Instances[].[InstanceId,State.Name,InstanceType]" ^
  --output table
```

## 6. Command reference by service

Replace values in angle brackets (&lt;bucket>, &lt;instance-id>, ...) with your own. Commands are written for Command Prompt; in PowerShell use a backtick (`) instead of ^ for line continuation.

## 6.1 Identity and account (STS / IAM)

| Command | What it does |
|---|---|
| aws sts get-caller-identity | Show current account, user/role ARN |
| aws iam list-users | List IAM users |
| aws iam create-user --user-name &lt;name> | Create an IAM user |
| aws iam list-roles --query "Roles[].RoleName" | List role names |
| aws iam list-attached-user-policies --user-name &lt;name> | Policies attached to a user |
| aws iam attach-user-policy --user-name &lt;name> --policy-arn arn:aws:iam::aws:policy/ReadOnlyAccess | Attach a managed policy |
| aws iam list-access-keys --user-name &lt;name> | Find (old) access keys |
| aws iam update-access-key --user-name &lt;name> --access-key-id &lt;id> --status Inactive | Disable an access key |
| aws sts assume-role --role-arn &lt;role-arn> --role-session-name s1 | Get temporary credentials for a role |

## 6.2 Amazon S3 (storage)

| Command | What it does |
|---|---|
| aws s3 ls | List all buckets |
| aws s3 ls s3://&lt;bucket>/ --recursive --human-readable --summarize | List objects with total size |
| aws s3 mb s3://&lt;bucket> --region ap-south-1 | Make a bucket |

| Command | What it does |
|---|---|
| aws s3 cp file.txt s3://&lt;bucket>/folder/ | Upload a file |
| aws s3 cp s3://&lt;bucket>/folder/file.txt . | Download a file |
| aws s3 cp C:\data s3://&lt;bucket>/data --recursive | Upload a whole folder |
| aws s3 sync C:\site s3://&lt;bucket> --delete | Mirror a folder (deletes removed files) |
| aws s3 sync s3://&lt;bucket> C:\backup | Back up a bucket locally |
| aws s3 mv s3://&lt;bucket>/a.txt s3://&lt;bucket>/b.txt | Move / rename an object |
| aws s3 rm s3://&lt;bucket>/folder --recursive | Delete objects under a prefix |
| aws s3 rb s3://&lt;bucket> --force | Delete bucket and all its objects |
| aws s3 presign s3://&lt;bucket>/file.pdf --expires-in 3600 | Temporary download link (1 hour) |
| aws s3api get-bucket-versioning --bucket &lt;bucket> | Check versioning |
| aws s3api put-bucket-versioning --bucket &lt;bucket> --versioning-configuration Status=Enabled | Enable versioning |
| aws s3api get-public-access-block --bucket &lt;bucket> | Check public-access protection |

## 6.3 Amazon EC2 (virtual servers)

| Command | What it does |
|---|---|
| aws ec2 describe-instances --output table | List instances |
| aws ec2 describe-instances --filters Name=instance-state-name,Values=running --query "Reservations[].Instances[].InstanceId" | IDs of running instances |
| aws ec2 run-instances --image-id &lt;ami-id> --instance-type t3.micro --key-name &lt;key> --security-group-ids &lt;sg-id> --subnet-id &lt;subnet-id> --count 1 | Launch an instance |
| aws ec2 start-instances --instance-ids &lt;instance-id> | Start |
| aws ec2 stop-instances --instance-ids &lt;instance-id> | Stop |
| aws ec2 reboot-instances --instance-ids &lt;instance-id> | Reboot |
| aws ec2 terminate-instances --instance-ids &lt;instance-id> | Terminate (permanent) |
| aws ec2 create-tags --resources &lt;instance-id> --tags Key=Env,Value=dev | Tag a resource |
| aws ec2 create-key-pair --key-name &lt;key> --query KeyMaterial --output text > &lt;key>.pem | Create a key pair |
| aws ec2 describe-security-groups --group-ids &lt;sg-id> | Show security group rules |
| aws ec2 authorize-security-group-ingress --group-id &lt;sg-id> --protocol tcp --port 22 --cidr &lt;your-ip>/32 | Open SSH to your IP only |
| aws ec2 describe-vpcs / describe-subnets | Networking overview |
| aws ec2 describe-images --owners self | Your AMIs |
| aws ec2 create-snapshot --volume-id &lt;vol-id> --description "backup" | Snapshot an EBS volume |
| aws ec2 describe-regions --query "Regions[].RegionName" --output text | List regions |

## 6.4 AWS Lambda (serverless)

| Command | What it does |
|---|---|
| aws lambda list-functions --query "Functions[].FunctionName" | List functions |
| aws lambda get-function --function-name &lt;fn> | Function details |
| aws lambda create-function --function-name &lt;fn> --runtime python3.12 --handler app.handler --role &lt;role-arn> --zip-file fileb://function.zip | Create a function |
| aws lambda update-function-code --function-name &lt;fn> --zip-file fileb://function.zip | Deploy new code |
| aws lambda invoke --function-name &lt;fn> --payload "{}" --cli-binary-format raw-in-base64-out out.json | Invoke and save response |
| aws lambda update-function-configuration --function-name &lt;fn> --timeout 30 --memory-size 512 | Change settings |

## 6.5 CloudWatch (logs and metrics)

| Command | What it does |
|---|---|
| aws logs describe-log-groups | List log groups |
| aws logs tail /aws/lambda/&lt;fn> --follow | Live-stream logs |
| aws logs tail &lt;log-group> --since 1h --filter-pattern ERROR | Errors in the last hour |
| aws logs put-retention-policy --log-group-name &lt;log-group> --retention-in-days 30 | Set retention (saves cost) |
| aws cloudwatch describe-alarms --state-value ALARM | Alarms currently firing |
| aws cloudwatch list-metrics --namespace AWS/EC2 | Available metrics |

## 6.6 Amazon RDS (databases)

| Command | What it does |
|---|---|
| aws rds describe-db-instances --query "DBInstances[].[D BInstanceIdentifier,DBInstanceStatus,Engine]" --output table | List DB instances |
| aws rds start-db-instance --db-instance-identifier &lt;db> | Start |
| aws rds stop-db-instance --db-instance-identifier &lt;db> | Stop (max 7 days) |
| aws rds create-db-snapshot --db-instance-identifier &lt;db> --db-snapshot-identifier &lt;db>-snap-1 | Manual snapshot |
| aws rds describe-db-snapshots --db-instance-identifier &lt;db> | List snapshots |

## 6.7 DynamoDB

| Command | What it does |
|---|---|
| aws dynamodb list-tables | List tables |
| aws dynamodb describe-table --table-name &lt;table> | Table details |
| aws dynamodb scan --table-name &lt;table> --max-items 10 | Read a few items |
| aws dynamodb get-item --table-name &lt;table> --key file://key.json | Read one item (key in JSON file) |
| aws dynamodb put-item --table-name &lt;table> --item file://item.json | Write one item |

## 6.8 CloudFormation (infrastructure as code)

| Command | What it does |
|---|---|
| aws cloudformation deploy --template-file template.yaml --stack-name &lt;stack> --capabilities CAPABILITY IAM _ | Create or update a stack |
| aws cloudformation describe-stacks --stack-name &lt;stack> | Stack status and outputs |
| aws cloudformation describe-stack-events --stack-name &lt;stack> --max-items 20 | Recent events (debug failures) |
| aws cloudformation list-stacks --stack-status-filter CREATE COMPLETE UPDATE COMPLETE _ _ | Active stacks |
| aws cloudformation delete-stack --stack-name &lt;stack> | Delete a stack |

## 6.9 Containers (ECR / ECS / EKS)

| Command | What it does |
|---|---|
| aws ecr get-login-password --region ap-south-1 \| docker login --username AWS --password-stdin &lt;acct>.dkr.ecr.ap-south-1.amazonaws.com | Log Docker in to ECR |
| aws ecr create-repository --repository-name &lt;repo> | Create an image repository |
| aws ecr describe-images --repository-name &lt;repo> | List images |
| aws ecs list-clusters / list-services --cluster &lt;cluster> | ECS overview |
| aws ecs update-service --cluster &lt;cluster> --service &lt;svc> --force-new-deployment | Redeploy a service |
| aws eks update-kubeconfig --name &lt;cluster> --region ap-south-1 | Configure kubectl for EKS |

## 6.10 Messaging, secrets and cost

| Command | What it does |
|---|---|
| aws sns list-topics | SNS topics |
| aws sns publish --topic-arn &lt;topic-arn> --message "Hello" | Send a notification |
| aws sqs list-queues | SQS queues |
| aws sqs send-message --queue-url &lt;url> --message-body "job-1" | Queue a message |
| aws sqs receive-message --queue-url &lt;url> | Read messages |
| aws secretsmanager get-secret-value --secret-id &lt;name> --query SecretString --output text | Read a secret |
| aws ssm get-parameter --name &lt;name> --with-decryption | Read a Parameter Store value |
| aws ce get-cost-and-usage --time-period Start=2026-10-01,End=2026-10-31 --granularity MONTHLY --metrics UnblendedCost | Cost for a period |

## 7. Security best practices

- Prefer IAM Identity Center (SSO) or aws login - credentials are short-lived and nothing permanent sits

on disk.

- Never use the root user's access keys; delete them if they exist.

- Grant least privilege: separate profiles/roles for read-only, developer and admin work.

- If you must use access keys, rotate them regularly and deactivate unused ones.

- Never commit .aws\credentials or keys to Git; add it to .gitignore and use a secret scanner.

- Enable MFA on all human users; require it for sensitive roles.

- Always pass --profile (or check aws sts get-caller-identity) before destructive commands in

production.

- Keep CloudTrail enabled so every CLI call is logged.

- Keep the CLI updated - re-run the latest MSI periodically.

## 8. Troubleshooting

| Problem | Fix |
|---|---|
| 'aws' is not recognized as an internal or external command | Close and reopen the terminal; check PATH contains C:\Program Files\Amazon\AWSCLIV2\. |
| aws --version shows aws-cli/1.x | An old v1 is earlier on PATH. Run 'where aws', uninstall v1 or reorder PATH. |
| Unable to locate credentials | Run aws configure sso / aws login / aws configure, or pass --profile. |
| Token has expired / SSO session expired | aws sso login --profile &lt;name> (or aws login). |
| AccessDenied / UnauthorizedOperation | Your identity lacks the IAM permission - ask an admin; confirm with aws sts get-caller-identity. |
| Could not connect to the endpoint URL | Wrong/missing region, proxy or firewall. Check aws configure get region; set HTTPS PROXY if needed. _ |
| SSL certificate errors behind corporate proxy | Set AWS CA BUNDLE to your company's CA bundle file. _ _ |
| Output opens in a pager and scripts hang | Add --no-cli-pager or set AWS PAGER="". _ |
| Garbled JSON quotes in PowerShell/CMD | Put JSON in a file and pass file://data.json. |

## 9. Update and uninstall

```
:: Update - download and run the latest MSI (it upgrades in place)
msiexec.exe /i https://awscli.amazonaws.com/AWSCLIV2.msi /qn
:: or
winget upgrade --id Amazon.AWSCLI
```

```
:: Uninstall - Settings > Apps > 'AWS Command Line Interface v2' > Uninstall, or
winget uninstall --id Amazon.AWSCLI
```

```
:: Optional: remove saved settings and credentials
rmdir /s /q %USERPROFILE%\.aws
```

## 10. Sources

- AWS CLI User Guide - Configuration and credential file settings:

https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html

- AWS CLI User Guide - Install or update the AWS CLI:

https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html

- AWS CLI User Guide - Login with console credentials:

https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html

- AWS CLI Command Reference: https://awscli.amazonaws.com/v2/documentation/api/latest/index.html

- Simplified Guide - Install AWS CLI on Windows: https://www.simplified.guide/aws/cli/install-on-windows
