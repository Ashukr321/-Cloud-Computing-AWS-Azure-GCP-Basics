# Route 53 In-Depth DevOps Guide

Hostinger domain → EC2 frontend + backend Blue/Green & Canary

Multi-region DR Private DNS for microservices CLI & Terraform

## Contents

1. What Route 53 is — and why DevOps teams care

2. DNS fundamentals: how a name becomes an IP

3. Domain registration, transfers and accounts

4. Hosted zones (public & private), NS and SOA records

5. Delegation & migrating DNS to Route 53

6. DNS record types (incl. Alias)

7. Routing policies — all eight, in depth

8. Health checks & DNS failover

9. Scenario 1: Domain on Hostinger, frontend + backend on EC2

10. Scenario 2: Real production use cases

11. Automation: AWS CLI & Terraform

12. Best practices, troubleshooting & limits

13. Interview / revision cheat sheet

How to read this guide. Every concept from the original notes is kept and expanded. Look for three callouts:

Senior DevOps Note — practical advice from running DNS in production.

Watch Out — mistakes that cause outages.

Updated / Corrected — where the original notes were outdated or imprecise.

## 1. What Route 53 is — and why DevOps teams care

Amazon Route 53 is AWS's highly available, scalable Domain Name System (DNS) web service. The name comes from TCP/UDP port 53, the port DNS uses. With Route 53 you can register new domains, transfer existing ones, route internet traffic for your domain to AWS and external resources, and monitor the health of

those resources. It is one of the few AWS services with a 100% availability SLA.

DNS management

Traffic management

Availability monitoring

Domain registration

Hosted zones and records that answer “where does this name

Routing policies: weighted, latency, failover, geo…

Buy and renew domains (gTLDs & many ccTLDs).

Health checks from global checkers +

live?”

alarms.

The three main jobs (use any combination)

1. Register a domain — e.g. crackdevjob.com .

2. Act as DNS — route internet traffic for your domain to resources (EC2, ALB, S3, CloudFront, or servers

outside AWS).

3. Check health — Route 53 sends automated requests over the internet to a resource (e.g. a web server) to

verify it is reachable and functional. You can be notified when a resource becomes unavailable and route

traffic away from unhealthy resources.

Examples of combinations: register and host DNS in Route 53; or buy the domain at another registrar (GoDaddy, Hostinger, Namecheap) and use Route 53 only for DNS — the most common setup in Indian

startups, and the subject of Scenario 1.

SENIOR DEVOPS NOTE

Think of Route 53 as the front door of every system you run. Your EC2s, load balancers and CDNs can be perfect, but if DNS is wrong nobody reaches them. That is why DNS changes go through code review (Terraform) and why TTLs are planned before every migration.

## 2. DNS fundamentals: how a name becomes an IP

![Route 53 In-Depth DevOps Guide — figure 1](./images/route-53-in-depth-devops-guide-01.png)

1. The browser asks a recursive resolver (your ISP, 8.8.8.8, or the VPC resolver) for shop.example.com .

2. The resolver asks a root server, which points to the .com TLD servers.

3. The TLD servers return the domain's NS records — the four Route 53 name servers (this is what you set

at the registrar).

4. Route 53, the authoritative server, answers with the record (e.g. A 13.234.10.25 ).

5. The resolver caches the answer for the record's TTL and returns it.

6. The browser connects to the IP directly. DNS is not in the data path — it only tells clients where to go.

| Term | Meaning | Why it matters in ops |
|---|---|---|
| Authoritative DNS | The server that holds the real records for a zone (Route 53 here). | Changes are made here. |

Recursive

Looks up names on behalf of clients and

Reason changes “take time”.

resolver

caches them.

TTL Seconds a resolver may cache an answer. Low TTL = fast changes, more queries. High TTL = cheap and stable, slow to change.

Zone apex The bare domain example.com (no www ). CNAME is not allowed here — use an Alias record.

FQDN Fully qualified name, e.g.

Trailing dot = root.

```
api.example.com.
```

## 3. Domain registration, transfers and accounts

Registering with Route 53

You can register a domain with Route 53 only if its TLD is on the supported TLD list. AWS supports generic TLDs (.com, .net, .org, .io, .dev…) and many geographic/country TLDs (.in, .co.uk, .de…).

If the TLD is not supported you cannot register it here — but you can still use Route 53 as the DNS service for any domain, whatever its TLD.

When you register with Route 53 it automatically becomes the DNS service: it creates a hosted zone

with the same name as the domain, assigns a unique set of four name servers (the delegation set) to that zone, and adds those name servers to the domain at the registry.

Those name servers are what tell browsers where to find your resources (web server, S3 bucket, load balancer…).

Transferring a domain to Route 53

Possible only if the TLD is on the transferable list.

For most TLDs you need an authorization (EPP) code from the current registrar, and the domain must be unlocked.

Domains registered or transferred in the last 60 days generally cannot be transferred (ICANN rule).

Transfer the DNS first (create the hosted zone and switch NS), then transfer the registration. That way the registrar change never causes downtime.

Moving between AWS accounts

Domain registration can be moved to another AWS account.

Hosted zones are not moved with the domain. Migrating a hosted zone means recreating its records in the new account (export/import with CLI or Terraform) and then updating the NS at the registrar.

If the registration is in account A and the hosted zone in account B, nothing breaks — you simply sign in to A to manage the domain and to B to manage records.

UPDATED / CORRECTED vs. ORIGINAL NOTES

The original notes say a domain transfer between AWS accounts requires contacting AWS Support. Today it can be done self-service from the Route 53 console or with the API/CLI ( aws route53domains

transfer-domain-to-another-aws-account , then accept-domain-transfer-from-another-aws-

account in the receiving account).

## 4. Hosted zones (public & private), NS and SOA

A hosted zone is a container of records for one domain (and its subdomains) that tells DNS how to route traffic.

Public hosted zone

Private hosted zone

Answers queries from the internet. Used for

Answers only inside one or more associated VPCs (internal DNS). Requires

example.com , api.example.com , etc.

enableDnsHostnames and enableDnsSupport

on the VPC.

The two default records

NS record — created automatically with the same name as the zone; lists the zone's four name servers (the delegation set). These are the values you give your registrar. Do not add, change or delete name servers in this record.

SOA (Start of Authority) — exactly one per zone, at the top. Contains the primary name server, the admin email of the zone owner, a serial number (incremented on changes), refresh/retry/expire timers and the negative-caching TTL (how long “name not found” is cached).

```
# Example delegation set (each hosted zone gets its own unique four)
ns-1334.awsdns-39.com
ns-895.awsdns-47.net
ns-482.awsdns-53.org
ns-1597.awsdns-34.co.uk
```

The four servers are spread across four TLDs (.com, .net, .org, .co.uk) so a problem in any one TLD cannot

take your DNS down.

Route 53 as your authoritative DNS

Once the registrar points to the Route 53 name servers, Route 53 answers all DNS queries for that zone — whether or not a website actually exists behind it.

You can create more than one hosted zone with the same name; each gets different name servers. Only the zone whose NS are set at the registrar is “live”.

Route 53 never returns records from another hosted zone of the same name — so when updating the registrar, use the NS of the zone that contains the records you actually want.

WATCH OUT

The #1 “DNS is not working” ticket: someone deleted and recreated a hosted zone (or created a duplicate) and the registrar still points to the old zone's name servers. Always compare dig NS example.com

\+short with the NS record in the console.

UPDATED / CORRECTED vs. ORIGINAL NOTES

Limits: the default quota is 500 hosted zones per account and 10,000 records per hosted zone. Both are soft limits that can be raised through Service Quotas / AWS Support.

## 5. Delegation & migrating DNS to Route 53

Delegation is the step that “connects everything and makes it work”: you tell the registrar (and through it, the TLD registry) that Route 53 is authoritative for your domain by entering the four NS values. No other customer's hosted zone shares your delegation set.

1 Lower the TTL of the NS records at the current DNS provider (e.g. to 300 s) a day or two before you switch, if the provider allows it.

2 Create the hosted zone in Route 53 — it assigns the four name servers.

3 Recreate every record (A, CNAME, MX, TXT/SPF/DKIM, verification records). Export a zone file from the old provider if possible.

4 Test before switching: dig @ns-1334.awsdns-39.com www.example.com queries Route 53 directly.

5 Update the NS at the registrar with the four Route 53 values. Some registrars accept only IP

addresses — get them with dig ns-1334.awsdns-39.com +short (Linux/macOS) or nslookup (Windows).

6 Wait and verify. NS records are cached for up to 48 hours across resolvers worldwide, so both old and new providers must keep serving the same records during that window.

SENIOR DEVOPS NOTE

During migration, keep the old DNS provider's records untouched for at least 48–72 h. Some users will still hit the old servers. Cancel the old DNS only after dig NS from several public resolvers (8.8.8.8,

1.1.1.1, 9.9.9.9) shows the AWS servers.

## 6. DNS record types supported by Route 53

| Type | What it does | Example / production use |
|---|---|---|
| A | Maps a name to an IPv4 address (32-bit). | www.crackdevjob.com → 13.234.10.25 (EC2 Elastic IP) |

AAAA Maps a name to an IPv6 address (128-bit). Dual-stack ALB / CloudFront

CNAME Canonical name: makes one name an alias of

```
blog.example.com →
```

another hostname. Not allowed at the zone

```
mysite.wordpress.com
```

apex, and it cannot coexist with other records

of the same name.

Alias (Route 53

Like a CNAME but resolved inside Route 53

```
example.com → ALB / CloudFront / S3
```

extension)

and returned as A/AAAA. Works at the apex,

```
website / API Gateway
```

tracks AWS resource IP changes

automatically, and queries to AWS targets

are free.

NS Name server records; delegates a zone or

Delegate dev.example.com to a dev account

subdomain to name servers.

SOA Start of Authority: owner email, primary NS,

Auto-created; one per zone

serial, refresh/retry/expire, negative TTL.

MX Mail exchange: where to deliver email for

Google Workspace, Microsoft 365, Hostinger mail

user@domain , with priority.

TXT Free text; used for verification and email

SPF, DKIM, DMARC, Google site verification

security.

CAA Which certificate authorities may issue SSL

0 issue "amazon.com" for ACM

certs for the domain.

SRV / PTR /

Service locations, reverse DNS, telephony,

SIP/VoIP, reverse lookup, DNSSEC

NAPTR / DS /

DNSSEC delegation signer, modern HTTPS

HTTPS / SVCB

hints.

SENIOR DEVOPS NOTE

Default rule on AWS: use Alias whenever the target is an AWS resource (ALB, NLB, CloudFront, S3 website, API Gateway, another Route 53 record). Use plain A records only for fixed IPs such as an EC2 Elastic IP or a server outside AWS. Never point DNS at an EC2 public IP without an Elastic IP — it changes on stop/start.

## 7. Routing policies — in depth

When you create a record you choose a routing policy, which decides how Route 53 answers each query.

| Policy | Answers with… | Typical use | Health checks |
|---|---|---|---|
| Simple (default) | One record (may hold several values, returned in random order) | Single server / single ALB | No |

Weighted Records in proportion to weight (0–255) Canary, blue/green, A/B tests Yes

Latency The AWS Region with the lowest latency to

Multi-region apps Yes

the user

Failover Primary while healthy, else secondary Active-passive DR Required on

primary

Geolocation Based on the user's continent / country /

Localisation, compliance, licensing Yes

US state

Geoproximity Based on distance to resources, adjustable

Shift load between regions Yes

with a bias

Multivalue answer

Up to 8 healthy records, chosen at random Simple client-side load spreading Yes

IP-based Based on the client's source IP CIDR Route ISP/enterprise ranges to

Yes

specific endpoints

Simple routing

One record, one or more values, no health checks. If several IPs are listed, all are returned in random order and the client picks one — even if that server is down. Fine for a single server; not for HA.

Failover routing (active-passive)

![Route 53 In-Depth DevOps Guide — figure 2](./images/route-53-in-depth-devops-guide-02.png)

Routes traffic to the primary resource while it is healthy; when it becomes unhealthy, routes to the secondary.

Primary and secondary can point to anything — an S3 static website, an ALB, or a complex tree of records.

Classic pattern: primary = production ALB, secondary = S3/CloudFront “we'll be right back” page, or a

warm standby in another region.

UPDATED / CORRECTED vs. ORIGINAL NOTES

The original notes say failover routing works only for public hosted zones. Failover records can be used in private hosted zones too; because Route 53 health checkers sit outside the VPC, private resources are health-checked through a CloudWatch alarm-based health check (e.g. on an internal ALB's

HealthyHostCount ).

Geolocation routing

Chooses the resource based on the user's location, i.e. where the DNS query originates. Example: users in Asia served from Mumbai, users in Europe from Frankfurt.

Benefits: localise content and language; restrict distribution to regions where you hold rights; meet data- residency rules.

Locations can be a continent, a country, or a US state. With overlapping records (North America and Canada) the smallest region wins — Canada.

Some IPs cannot be mapped to a location — always create a Default record, otherwise those users get no

answer.

Geoproximity routing

Routes by geographic distance between users and resources (AWS Regions or lat/long coordinates). A bias (−99 to +99) expands or shrinks a resource's area to shift traffic gradually. Configured with Route 53 Traffic Flow or directly on records.

Latency-based routing

![Route 53 In-Depth DevOps Guide — figure 3](./images/route-53-in-depth-devops-guide-03.png)

If your application runs in several regions, Route 53 serves each user from the region with the lowest

measured network latency. You create latency records per region. When a query arrives, Route 53 checks which regions you have records for, determines which gives the lowest latency to that user, and returns that region's record. Latency is measured between users and AWS regions, not to your specific instance, and can change over time — it is not the same as “nearest country”.

Weighted routing

![Route 53 In-Depth DevOps Guide — figure 4](./images/route-53-in-depth-devops-guide-04.png)

Associate multiple resources with one name and choose how much traffic each receives — useful for load balancing and testing new versions.

Create records with the same name and type, each with a weight. Traffic share = weight ÷ sum of weights.

Example from the notes: www.crackdevjob.com with weights 1, 1, 3 (sum 5) → 20%, 20%, 60%. On

average Route 53 returns each of the first two records one-fifth of the time and the third three-fifths of the time.

Weight 0 stops traffic to a record (unless every record is 0, in which case all are returned equally) — a handy “drain” switch.

UPDATED / CORRECTED vs. ORIGINAL NOTES

The notes say weights range from 1–255. The valid range is 0–255; 0 is how you drain a target without deleting the record.

Multivalue answer & IP-based routing

Multivalue returns up to eight healthy records at random — a “simple routing with health checks”. It is not a load balancer replacement. IP-based routing maps client CIDR blocks you upload (e.g. a telecom partner's ranges) to specific endpoints.

## 8. Health checks & DNS failover

| Type | What it monitors | When to use |
|---|---|---|
| Endpoint | HTTP / HTTPS / TCP to an IP or domain; optional string match in the first 5,120 bytes of the response | Public ALB, EC2, on-prem server |

Calculated Combines other health checks (AND/OR, “at least N healthy”) “Region healthy only if web and API

are up”

CloudWatch

State of any CloudWatch alarm Private resources, custom metrics

alarm

(5xx rate, queue depth)

Checkers in many locations probe every 30 s (standard) or 10 s (fast). Failure threshold is configurable (default 3).

An endpoint is considered healthy when more than 18% of checkers report it healthy.

Your security group / NACL / firewall must allow the Route 53 health-checker IP ranges (published in AWS ip-ranges.json as service ROUTE53_HEALTHCHECKS ).

Health checks publish CloudWatch metrics → alarm → SNS → email / Slack / PagerDuty.

SENIOR DEVOPS NOTE

Point health checks at a dedicated /health endpoint that checks real dependencies (DB connection,

cache) but is cheap and fast. Checking / of a React app only proves Nginx is up — your API could be

dead and Route 53 would still say healthy.

## 9. Scenario 1 — Domain on Hostinger, frontend + backend on EC2

The situation. We bought example.com on Hostinger. We run a React/Next.js frontend and a

Node/Java/Python API backend on EC2 in Mumbai (ap-south-1). We want https://example.com and

https://www.example.com to open the site, https://api.example.com to hit the backend, and we

want it secure, monitorable and easy to change later.

![Route 53 In-Depth DevOps Guide — figure 5](./images/route-53-in-depth-devops-guide-05.png)

How Route 53 helps here

Hostinger stays the registrar

Apex domain to AWS

No need to transfer the domain. You only change the name servers in hPanel. Renewal stays with

example.com (no www) can point to an ALB with

an Alias — not possible with a CNAME at Hostinger.

Hostinger.

Free, automatic SSL

Health checks & failover

ACM validates certificates with a CNAME in Route 53 in one click and auto-renews them forever.

If the backend dies, Route 53 can alert you and switch to a maintenance page or standby.

Infrastructure as code

Private DNS

Records live in Terraform/CloudFormation next to the EC2 and ALB code — reviewed in PRs.

A private hosted zone gives the backend a stable name for the database ( db.internal.example ).

Two ways to do it — what a senior engineer would choose

|  | Option A: Keep DNS at Hostinger | Option B: Delegate DNS to Route 53 (recommended) |
|---|---|---|
| Setup | Add A records in Hostinger pointing to EC2 Elastic IPs | Change NS in Hostinger to the 4 Route 53 NS; manage records in AWS |

Apex → ALB Not possible (ALB has no fixed IP; CNAME not allowed at apex)

Yes, Alias record

SSL Certbot on each EC2, or manual

ACM + one-click validation, auto-renew

ACM CNAME

Health checks /

No Yes

failover / weighted

IaC & audit

No Yes

(CloudTrail)

Cost Free Small monthly fee per hosted zone + per-million queries

(Alias queries to AWS resources are free)

Good for Hobby project, single EC2 Anything customer-facing

Step-by-step (Option B, production-ready)

1 Prepare EC2. Launch the frontend and backend EC2s (ideally in private subnets behind an ALB). For

the simpler single-server version, allocate an Elastic IP for each instance so the IP never changes. Security groups: ALB allows 80/443 from 0.0.0.0/0 ; EC2 allows its app port only from the ALB

security group.

2 Create the public hosted zoneexample.com in Route 53. Copy the four NS values.

3 Copy existing Hostinger records first — especially MX, SPF/DKIM TXT if you use Hostinger email, plus any verification TXT records. If you skip this, email stops the moment NS changes.

4 If DNSSEC is enabled at Hostinger, disable it before changing NS (otherwise validating resolvers will reject answers from Route 53). You can re-enable DNSSEC later with Route 53 signing.

5 Change name servers in Hostinger: hPanel → Domains → select example.com → DNS /

Nameservers → Change nameservers → Use custom nameservers → paste the 4 Route 53 values (without trailing dots) → Save.

6 Verify delegation:dig NS example.com +short and dig @8.8.8.8 NS example.com . Usually

minutes to a few hours; up to 48 h worst case.

7 Request an ACM certificate (same region as the ALB) for example.com and \*.example.com →

choose DNS validation → “Create records in Route 53”. Status becomes Issued within minutes.

8 Create the ALB: listener 80 → redirect to 443; listener 443 with the ACM cert; rules: Host

api.example.com → backend target group (port 8080, health check /health ); default → frontend

target group.

9 Create records: example.com A-Alias → ALB; www A-Alias → ALB (or redirect); api A-Alias → ALB.

Optionally add a CAA record allowing amazon.com .

10 Wire the app: frontend env API_BASE_URL=https://api.example.com ; backend CORS allows

https://example.com and https://www.example.com .

11 Monitor: Route 53 health check on https://api.example.com/health → CloudWatch alarm → SNS email/Slack.

Budget version (no ALB): Route 53 + Elastic IP + Nginx + Certbot

```
# Route 53 records (simple routing, TTL 300)
example.com      A   13.234.10.25   # frontend EC2 Elastic IP
www.example.com  A   13.234.10.25
api.example.com  A   13.127.55.80   # backend EC2 Elastic IP
```

```
# /etc/nginx/sites-available/api.example.com  (on backend EC2)
server {
  server_name api.example.com;
  location / { proxy_pass http://127.0.0.1:8080;
               proxy_set_header Host $host;
               proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for; }
}
# Free SSL once DNS resolves to this server:
sudo certbot --nginx -d api.example.com
```

WATCH OUT

Certbot fails with “DNS problem: NXDOMAIN” if you run it before the NS change has propagated. Check

dig api.example.com +short returns your Elastic IP first.

## 10. Scenario 2 — Real production use cases

A. Zero-downtime release with weighted (canary / blue-green)

Problem: v1.9 of the API is risky; a bad deploy affects all customers. Solution: two ALBs (blue = v1.8, green = v1.9) behind weighted Alias records on api.example.com . Start at 90/10 with TTL 60 s, watch error rate

and latency in CloudWatch, move to 50/50, then 0/100. Rollback = set green to 0. Benefit: instant, cheap rollback without redeploying.

SENIOR DEVOPS NOTE

DNS-based canaries are approximate: resolvers and clients cache answers, and some (old Java JVMs,

mobile SDKs) ignore TTL. For exact per-request percentages, use ALB weighted target groups or a service mesh; use Route 53 weighting for region- or stack-level shifts.

B. Multi-region disaster recovery with failover

Problem: the business needs the app up even if ap-south-1 has a regional outage. Solution: primary stack in Mumbai, warm standby in Singapore with RDS cross-region read replica. Failover records on

app.example.com , calculated health check on the primary (ALB + API + DB). Benefit: automatic DNS

failover in roughly health-check interval × threshold + TTL (≈1.5–3 min), plus SNS alerts to on-call.

C. Global SaaS with latency-based routing

Problem: customers in India, Europe and the US complain about slowness. Solution: deploy in ap-south-1,

eu-west-1 and us-east-1; latency records for each, each with a health check. Benefit: every user automatically lands on the fastest healthy region; an unhealthy region is skipped.

D. Data residency with geolocation

Problem: EU users' data must stay in the EU (GDPR); Indian payment data must stay in India. Solution: geolocation records — Europe → Frankfurt stack, India → Mumbai stack, Default → global stack. Benefit: compliance enforced at the entry point; content can also be localised per country.

E. Private DNS for microservices and databases

![Route 53 In-Depth DevOps Guide — figure 6](./images/route-53-in-depth-devops-guide-06.png)

Problem: services hard-code the RDS endpoint; after a DR switch or blue/green DB upgrade every config

must change. Solution: private hosted zone internal.example associated with the VPC;

db.internal.example CNAME → RDS endpoint. Benefit: swap the database by changing one record;

names never leak to the internet.

F. Email deliverability

Problem: transactional email (OTP, invoices) lands in spam. Solution: in the hosted zone add MX (Google Workspace / Microsoft 365 / Hostinger mail), SPF TXT v=spf1 include:amazonses.com

include:_spf.google.com ~all , DKIM CNAMEs from SES, and DMARC TXT _dmarc with v=DMARC1;

p=quarantine; rua=mailto:dmarc@example.com . Benefit: mail is authenticated and trusted.

G. Multi-account subdomain delegation

Problem: dev, staging and prod live in separate AWS accounts; developers must not touch prod DNS. Solution: create dev.example.com as a hosted zone in the dev account and add an NS record for dev in

the prod zone pointing to the dev zone's four name servers. Benefit: each team owns its subdomain, prod stays locked down.

H. Static frontend on S3 + CloudFront

Problem: running EC2 just to serve a React build is costly. Solution: build to S3, front it with CloudFront (ACM cert in us-east-1), Alias example.com and www → CloudFront. Keep only the API on EC2/ALB behind

api.example.com . Benefit: global CDN, lower cost, near-zero frontend ops.

I. Hybrid cloud with Route 53 Resolver

Problem: on-prem apps (over VPN/Direct Connect) need to resolve AWS private names, and AWS apps need corporate names like erp.corp.local . Solution: Route 53 Resolver inbound endpoints (on-prem → AWS)

and outbound endpoints with forwarding rules (AWS → on-prem DNS). Add Resolver DNS Firewall to block known-bad domains.

## 11. Automation: AWS CLI & Terraform

```
# Find the hosted zone ID
aws route53 list-hosted-zones-by-name --dns-name example.com
```

```
# change.json – UPSERT an A record for the backend
{ "Comment": "api record",
  "Changes": [{ "Action": "UPSERT",
    "ResourceRecordSet": { "Name": "api.example.com", "Type": "A", "TTL": 300,
      "ResourceRecords": [{ "Value": "13.127.55.80" }] } }] }
```

```
aws route53 change-resource-record-sets --hosted-zone-id Z0123456789ABC \
    --change-batch file://change.json
```

```
# Terraform – hosted zone, ACM validation and ALB alias
resource "aws_route53_zone" "main" { name = "example.com" }
```

```
resource "aws_acm_certificate" "cert" {
  domain_name               = "example.com"
  subject_alternative_names = ["*.example.com"]
  validation_method         = "DNS"
}
resource "aws_route53_record" "cert_validation" {
  for_each = { for o in aws_acm_certificate.cert.domain_validation_options : o.domain_name => o
}
  zone_id  = aws_route53_zone.main.zone_id
  name     = each.value.resource_record_name
  type     = each.value.resource_record_type
  records  = [each.value.resource_record_value]
  ttl      = 300
  allow_overwrite = true
}
resource "aws_route53_record" "api" {
  zone_id = aws_route53_zone.main.zone_id
  name    = "api.example.com"
  type    = "A"
  alias {
    name                   = aws_lb.app.dns_name
    zone_id                = aws_lb.app.zone_id
    evaluate_target_health = true
  }
}
output "name_servers" { value = aws_route53_zone.main.name_servers } # paste into Hostinger
```

## 12. Best practices, troubleshooting & limits

Best practices

TTL strategy: 300 s for app records; drop to 60 s a day before a planned change; NS/MX can stay at 1–2 days.

Use Alias for AWS targets; set evaluate_target_health = true .

Manage DNS in Terraform; restrict console write access with IAM (e.g. condition on

route53:ChangeResourceRecordSets ).

Enable DNSSEC signing for high-value domains (KMS key in us-east-1), and a CAA record.

Turn on query logging (public zones → CloudWatch Logs) and Resolver query logs for VPCs for security investigations.

Protect against dangling DNS / subdomain takeover: delete records when you delete the S3 bucket, CloudFront distribution or Elastic IP they point to.

Back up zone records ( aws route53 list-resource-record-sets ) on a schedule.

Troubleshooting toolkit

| Symptom | Check |
|---|---|
| Site not resolving after NS change | dig NS example.com +trace — does the .com TLD return the AWS NS? Is it the right hosted zone? |

Some users see old IP Caching/TTL. dig @1.1.1.1 example.com vs dig @8.8.8.8 . Wait out the old TTL.

Email stopped after

MX / SPF / DKIM records missing in Route 53.

migration

Failover not happening Health check status, firewall blocking checkers, TTL too high,

evaluate_target_health off.

Private name not resolving Zone associated with that VPC? enableDnsSupport/Hostnames on? Custom DHCP

options overriding resolver?

ACM stuck “Pending

Validation CNAME created in the live hosted zone? Delegation complete?

validation”

Windows equivalents: nslookup -type=NS example.com , nslookup example.com 8.8.8.8 . Online:

whatsmydns.net for global propagation.

## 13. Interview / revision cheat sheet

| Question | Crisp answer |
|---|---|
| Why is it called Route 53? | DNS runs on port 53; “route” as in Route 66. |

CNAME vs Alias? CNAME: any hostname, not at apex, charged. Alias: AWS targets, works at apex, free queries to AWS resources, returns A/AAAA.

Default records in a hosted zone? NS (four name servers = delegation set) and SOA.

Domain bought elsewhere — can Route 53 host

Yes. Create a hosted zone and set its four NS at the registrar.

its DNS?

Why do DNS changes take time? Resolvers cache for the TTL; NS changes can be cached up to 48 h.

Weights 1, 1, 3 → traffic? 20%, 20%, 60% (weight ÷ sum).

Geolocation vs latency? Geolocation = where the user is (compliance, language). Latency =

which region is fastest (performance).

Overlapping geo records (N. America +

Most specific wins (Canada). Always add a Default record.

Canada)?

Failover in a private zone? Yes — use a CloudWatch-alarm health check.

Hosted zone limits? 500 zones/account, 10,000 records/zone (soft, can be raised).

Moving a domain to another AWS account —

No. Registration moves; recreate records in the new account.

does the zone move?

Health checker can't reach my server? Allow ROUTE53_HEALTHCHECKS IP ranges in the security group.

Hostinger domain + EC2 — minimum steps? Hosted zone → copy MX/TXT → NS in hPanel → ACM cert via DNS

→ ALB → Alias records → health check.

One-line summary Route 53 = domain registrar + authoritative DNS + traffic manager + health monitor. Register anywhere, delegate the four NS to Route 53, point records at AWS with Alias, and use routing policies and

health checks to make releases safe and outages short.
