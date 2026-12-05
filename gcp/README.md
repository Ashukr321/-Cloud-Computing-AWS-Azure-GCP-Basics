# Google Cloud (GCP)

**Google Cloud Platform (GCP)** is Google's public cloud: the same global network and data centers that run Search, Gmail and YouTube, rented out as on-demand services. You pay only for what you use, billed per second for most compute, and manage everything from the **Google Cloud Console**, the `gcloud` CLI or APIs.

These notes cover the basics: what GCP is, how it is organized, how it compares to AWS, and how to open an account. Start with [Create a GCP account](./01_Getting_Started/00-create-a-gcp-account.md), then tour the [Google Cloud Console](./01_Getting_Started/01-google-cloud-console.md) and learn how [folders and the resource hierarchy](./01_Getting_Started/02-folders-and-resource-hierarchy.md) organize projects. Common doubts (Console vs GCP, why a Google account is enough, how GCP is used in a real project) are answered in [GCP beginner questions](./01_Getting_Started/03-gcp-beginner-questions.md). To learn what you can run at no cost, see [GCP free tier services](./gcp-free-tier-services/gcp-free-tier-services.md). To prepare for a certification, see [Free GCP certification courses](./certifications/free-gcp-certification-courses.md) and [YouTube for learning GCP](./learning-resources/youtube-for-learning-gcp.md).

## What GCP offers

| Area | Main GCP services |
|---|---|
| Compute | Compute Engine (VMs), Google Kubernetes Engine (GKE), Cloud Run (containers, serverless), Cloud Functions, App Engine |
| Storage | Cloud Storage (objects), Persistent Disk, Filestore |
| Databases | Cloud SQL, Cloud Spanner, Firestore, Bigtable, AlloyDB |
| Networking | VPC, Cloud Load Balancing, Cloud CDN, Cloud DNS |
| Data and AI | BigQuery, Dataflow, Pub/Sub, Vertex AI |
| Security | IAM, Secret Manager, Cloud KMS |
| Operations | Cloud Monitoring, Cloud Logging (together: Google Cloud Observability) |

## How GCP is organized

Everything you create in GCP lives inside a **project**. A project has its own ID, its own enabled APIs, its own IAM permissions and is linked to one **billing account**. Projects can be grouped into **folders** under an **organization** (a company domain from Google Workspace or Cloud Identity). A personal learning account usually has no organization, just projects.

```mermaid
flowchart TD
    ORG["Organization (company domain)"] --> F1["Folder: Dev"]
    ORG --> F2["Folder: Prod"]
    F1 --> P1["Project: my-app-dev"]
    F2 --> P2["Project: my-app-prod"]
    P1 --> R1["VMs, buckets, databases..."]
    P2 --> R2["VMs, buckets, databases..."]
    BA["Billing account"] -. pays for .-> P1
    BA -. pays for .-> P2
```

IAM permissions set on a higher level are inherited downward: a role granted on a folder applies to every project in it.

**Regions and zones** work like AWS: a region (e.g. `asia-south1` Mumbai) has several zones (`asia-south1-a`, `-b`, `-c`). Some resources are **zonal** (a VM), some **regional** (a regional disk or subnet), some **global** (a VPC network, a global load balancer).

## GCP vs AWS

Both do the same job; the differences are mostly in how things are organized and named.

| Topic | AWS | GCP |
|---|---|---|
| Launched | 2006, largest market share | 2008 (App Engine), third-largest after AWS and Azure |
| Unit that holds resources | **Account** (many accounts grouped by AWS Organizations) | **Project** (many projects in one login, grouped by folders/organization) |
| Billing | Per account | A **billing account** linked to one or more projects |
| Networking | VPC is **regional**; subnets live in one AZ | VPC is **global**; subnets are regional and span all zones |
| Identity | IAM users, groups, roles inside each account | Uses **Google accounts** (Gmail/Workspace) and service accounts; IAM roles granted on org/folder/project |
| VMs | EC2 | Compute Engine (custom machine types: pick exact vCPU/RAM) |
| Serverless | Lambda | Cloud Run functions (formerly Cloud Functions), Cloud Run |
| Containers | ECS, EKS | Cloud Run, GKE (Kubernetes came from Google) |
| Object storage | S3 | Cloud Storage |
| Relational DB | RDS, Aurora | Cloud SQL, AlloyDB, Spanner |
| Data warehouse | Redshift | BigQuery (serverless, no cluster to size) |
| Messaging | SNS, SQS | Pub/Sub |
| DNS | Route 53 | Cloud DNS |
| Monitoring | CloudWatch | Cloud Monitoring and Cloud Logging |
| CLI | `aws` | `gcloud` (plus `gsutil`/`gcloud storage`, `bq`) |
| Discounts | Reserved Instances, Savings Plans (you commit up front) | **Sustained-use discounts** applied automatically, plus committed-use discounts |
| Free offer | Free plan with credits | **US$300 credit for 90 days** plus an "Always Free" tier |

**In short:** AWS has the widest catalog and market share; GCP is simpler to organize (projects, global VPC), strong in data/analytics (BigQuery), Kubernetes (GKE) and AI (Vertex AI), and gives some discounts automatically.

## Interview Questions

### What is a project in GCP?

A project is the basic container for GCP resources. Every VM, bucket or database belongs to exactly one project, and the project holds the enabled APIs, IAM permissions, quotas and the link to a billing account. Deleting a project deletes everything in it (after a 30-day recovery window).

### What is the GCP resource hierarchy?

Organization → Folders → Projects → Resources. Policies and IAM roles set on a higher level are inherited by everything below it, so you can grant a team access once on a folder instead of on every project.

### How is a GCP VPC different from an AWS VPC?

An AWS VPC is regional, so connecting regions needs peering or a Transit Gateway. A GCP VPC is global: one network can have subnets in many regions, and VMs in different regions talk over Google's private network without extra setup.

### What is a service account?

A service account is an identity for an application or VM rather than a person. You grant it IAM roles, and code running as that account (for example on Compute Engine or Cloud Run) gets those permissions without storing passwords or keys in the code.

### What are sustained-use discounts?

Automatic discounts on some Compute Engine machine types that grow the longer a VM runs during the month. Unlike AWS Reserved Instances or Savings Plans, you don't commit to anything in advance.
