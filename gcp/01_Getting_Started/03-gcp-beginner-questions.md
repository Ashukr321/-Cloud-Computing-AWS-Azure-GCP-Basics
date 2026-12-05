# GCP Beginner Questions, Answered

The questions almost everyone asks when they first open Google Cloud, with clear answers, followed by how GCP is actually used in a real project.

## Console vs GCP: what is what

### Is console.cloud.google.com the same as GCP?

**No. GCP is the platform; the Console is one way to control it.**

- **Google Cloud Platform (GCP)** is the whole thing: Google's data centres, networks and the services running on them (Compute Engine, Cloud Storage, BigQuery, Cloud Run...). Each service is exposed as an **API**.
- **console.cloud.google.com** is a **website** that calls those APIs for you when you click buttons.

The same APIs can be reached through several "doors". All of them do the same thing; they differ only in how you use them:

```mermaid
flowchart LR
    U["You / your app"] --> C["Cloud Console<br/>(browser)"]
    U --> G["gcloud CLI /<br/>Cloud Shell"]
    U --> T["Terraform /<br/>IaC"]
    U --> L["Client libraries<br/>(Python, Node, Java...)"]
    C --> API["Google Cloud APIs"]
    G --> API
    T --> API
    L --> API
    API --> S["GCP services<br/>VMs, buckets, DBs"]
```

Analogy: **Gmail the service** stores your mail; the Gmail website, the Android app and Outlook are different ways to reach it. If you create a VM in the Console, `gcloud compute instances list` shows it, because both talk to the same project through the same API.

### What is the difference between cloud.google.com and console.cloud.google.com?

| Site | What it is |
|---|---|
| <https://cloud.google.com> | Public website: product pages, **documentation**, pricing, free trial sign-up |
| <https://console.cloud.google.com> | Your **management dashboard**: needs sign-in, shows your projects and resources |

### Google Cloud vs GCP: are they different?

**Google Cloud** is the brand for all of Google's cloud business (GCP plus things like Google Workspace and AI products). **GCP** is the part with the infrastructure and developer services. In everyday use people say both to mean the same thing.

### Does the Console cost money?

No. The Console, `gcloud` and Cloud Shell are free. You pay only for the **resources** you create (VM running time, storage used, network traffic, queries...).

## Google account and access

### Why can I create a GCP account with just a Google account?

Because Google has **one identity system for all its products**. The same Google account signs you in to Gmail, YouTube, Drive and Google Cloud. GCP doesn't need its own usernames: it uses Google identities as **principals** in IAM (*who* gets access).

But signing in only proves **who you are**. To actually create resources you also need:

1. A **project** (the container for resources), and
2. A **billing account** (a payment method, or the free-trial credit) linked to that project.

So "just a Google account" lets you in the door; billing is what lets you build anything that costs money.

> Compare with AWS: AWS creates a separate **root user** with its own email and password for each AWS account. GCP instead reuses an identity you already have and attaches permissions to it.

### Google account vs billing account vs project: what is the difference?

| Thing | What it is | Example |
|---|---|---|
| **Google account** | *Who* you are (identity, login) | `you@gmail.com` |
| **Billing account** | *Who pays* (card or credit) | "My Billing Account" |
| **Project** | *Where* resources live, with its own APIs, IAM and quotas | `myapp-dev` |

One Google account can access many projects; one billing account can pay for many projects; each project is linked to one billing account at a time.

### How do I give a teammate access to my project?

Never share your password. Instead:

1. Console → **IAM & Admin → IAM → Grant access**.
2. Enter their **Google account email** (or a Google Group).
3. Pick a **role**, e.g. *Viewer* to look, *Cloud Run Developer* to deploy, not *Owner*.
4. Save. They sign in with **their own** Google account and see your project in their project selector.

Remove the IAM entry to take access away. Every action they take is logged under their own name in the audit logs.

### Is it okay to use my personal Gmail for GCP?

For **learning, yes**: turn on 2-Step Verification and set a budget alert. For a **company, no**: use **Google Workspace** or **Cloud Identity** accounts (`name@company.com`). Then the company owns the accounts, can enforce 2FA, can remove access when someone leaves, and gets an **organization** with **folders** (see [GCP folders](./02-folders-and-resource-hierarchy.md)).

### What is a service account and why not use my own account in code?

A **service account** is a Google identity for a **program**, not a person (`myapp@myapp-dev.iam.gserviceaccount.com`). You give it only the roles the app needs. When code runs on Cloud Run, Compute Engine or GKE, it automatically gets that service account's identity, with **no password or key file in the code**.

Using your own account in code would give the app **all** your permissions and would break when you leave the team.

### What are Owner, Editor and Viewer?

They are **basic roles**, very broad:

- **Viewer**: read everything.
- **Editor**: change almost everything.
- **Owner**: Editor + manage IAM and billing.

In real projects use **predefined roles** that cover one service (e.g. `roles/storage.objectViewer`, `roles/run.developer`) and give the **least privilege** needed.

### Can I use more than one Google account in the Console?

Yes. Add accounts from the avatar at top-right and switch between them. Each account sees only the projects it has IAM access to. For the CLI, `gcloud auth login` adds an account and `gcloud config set account` switches.

## Projects and billing

### Why does everything need a project?

A project is the **boundary** for resources, permissions, enabled APIs, quotas and billing. Separate projects keep things apart: deleting `myapp-dev` can never touch `myapp-prod`, and you can see exactly what each one costs.

### Project name vs project ID vs project number?

| | Example | Notes |
|---|---|---|
| **Name** | `My App Dev` | Display only; can be changed; doesn't have to be unique |
| **ID** | `myapp-dev-4821` | Globally unique, **permanent**, used in commands and URLs |
| **Number** | `482193650712` | Assigned by Google, used internally (e.g. in default service account emails) |

### How am I charged, and can the bill surprise me?

GCP is **pay-as-you-go**: VMs per second, storage per GB-month, network per GB going out, and so on. A **budget alert** only **emails** you; it doesn't stop spending. To stay safe while learning, delete resources when you're done, shut down practice projects, and check **Billing → Reports** weekly.

### Why do I get "API has not been used in project ... or it is disabled"?

Each service has to be **enabled per project** before use. Open **APIs & Services → Library**, find the API (e.g. *Cloud Run Admin API*) and click **Enable**, or run `gcloud services enable run.googleapis.com`. Check that the right project is selected.

## How to use GCP in a real project

Example: a team building **"myapp"**, a web frontend plus an API with a database, wants to run it on GCP.

```mermaid
flowchart LR
    Dev["Developer<br/>git push"] --> GH["GitHub Actions /<br/>Cloud Build"]
    GH --> AR["Artifact Registry<br/>(container images)"]
    AR --> CR["Cloud Run<br/>myapp-api"]
    User["Users"] --> CR
    CR --> SQL["Cloud SQL<br/>(PostgreSQL)"]
    CR --> SM["Secret Manager<br/>(DB password)"]
    CR --> LOG["Cloud Logging &<br/>Monitoring"]
```

### Step 1: Set up projects per environment

Create one project per environment, e.g. `myapp-dev` and `myapp-prod`, linked to the company billing account (inside a folder if you have an organization). Developers get broad roles on dev and limited roles on prod.

### Step 2: Enable only the APIs you need

```bash
gcloud config set project myapp-dev
gcloud services enable run.googleapis.com cloudbuild.googleapis.com \
    artifactregistry.googleapis.com sqladmin.googleapis.com secretmanager.googleapis.com
```

### Step 3: Create a service account for the app

```bash
gcloud iam service-accounts create myapp-runner --display-name="myapp Cloud Run identity"

gcloud projects add-iam-policy-binding myapp-dev \
    --member="serviceAccount:myapp-runner@myapp-dev.iam.gserviceaccount.com" \
    --role="roles/secretmanager.secretAccessor"

gcloud projects add-iam-policy-binding myapp-dev \
    --member="serviceAccount:myapp-runner@myapp-dev.iam.gserviceaccount.com" \
    --role="roles/cloudsql.client"
```

### Step 4: Store secrets in Secret Manager, not in code

```bash
echo -n "your-db-password" | gcloud secrets create db-password --data-file=-
```

### Step 5: Deploy the API to Cloud Run

From the folder with your code (and a `Dockerfile`, or a supported language like Node/Python/Go):

```bash
gcloud run deploy myapp-api --source . --region asia-south1 \
    --service-account myapp-runner@myapp-dev.iam.gserviceaccount.com \
    --set-secrets DB_PASSWORD=db-password:latest \
    --allow-unauthenticated
```

`--source .` builds the container with Cloud Build, stores it in Artifact Registry and deploys it. You get an `https://...run.app` URL with HTTPS included. Cloud Run scales to zero when there is no traffic, which keeps dev costs low.

### Step 6: Automate deployments (CI/CD)

- **GitHub Actions** with **Workload Identity Federation**: GitHub proves its identity to Google, so no service account key is stored in GitHub secrets.
- Or **Cloud Build triggers** that build and deploy on every push to `main`.

### Step 7: Watch it and control cost

- **Logging → Logs Explorer** for errors, **Monitoring** for latency and alert policies.
- **Budgets & alerts** on each project.
- Add **labels** (`env=dev`, `team=payments`) so the bill can be split by team.

### Step 8: Make it repeatable with Terraform

Once the setup works, describe the projects, service accounts, IAM, Cloud Run and Cloud SQL in **Terraform**, store it in Git, and apply it through CI. Creating `myapp-staging` then becomes a copy of the config, not an afternoon of clicking.

### Where the Console fits in a real project

| Task | Tool usually used |
|---|---|
| Exploring a new service, learning options | **Console** |
| Debugging: logs, metrics, checking a resource | **Console** |
| One-off admin (grant access, check billing) | **Console** or `gcloud` |
| Day-to-day deploys | **CI/CD pipeline** (`gcloud` inside it) |
| Creating and changing infrastructure | **Terraform** in Git |
| App code talking to GCP (upload file, read DB) | **Client libraries** with the service account |

## Interview Questions

### What is the difference between GCP and the Google Cloud Console?

GCP is the cloud platform: Google's infrastructure and services, each exposed through APIs. The Cloud Console is a web UI that calls those APIs. The `gcloud` CLI, client libraries and Terraform reach the same APIs, so a resource created in one is visible in the others.

### Why can you access Google Cloud with a normal Google account?

GCP uses Google's shared identity system, so any Google account (or Workspace/Cloud Identity account) can be an IAM principal. The account only proves identity; creating billable resources also needs a project linked to a billing account, and access to someone else's project needs an IAM role granted to that account.

### How do you give a developer access to a GCP project securely?

Grant an IAM role on the project (or folder) to their own Google account or, better, to a Google Group they belong to, using the least-privileged predefined role. Never share credentials. Remove access by removing the IAM binding.

### What is a service account, and how does an app on Cloud Run use it?

A service account is a non-human identity. You attach it to the Cloud Run service and grant it only the roles the app needs; the app automatically receives short-lived credentials for it from the metadata server, so no keys are stored in code.

### How would you structure GCP for a new application?

Separate projects per environment (dev, staging, prod), each with only the needed APIs enabled, a dedicated service account per workload with least-privilege roles, secrets in Secret Manager, CI/CD with Workload Identity Federation, budgets and labels for cost control, and all infrastructure defined in Terraform.
