# GCP Free Tier Services

Google Cloud gives you two free offers. They are separate and work together:

| | **Free Trial** | **Free Tier (Always Free)** |
|---|---|---|
| What you get | **US$300 credit** to spend on almost any service | Fixed monthly usage of ~20+ products at no cost |
| How long | **90 days** from signup (cannot be paused or extended) | **No end date**, also after the trial and after you upgrade |
| Who | New customers only (never paid for Google Cloud, Maps Platform or Firebase) | Every billing account |
| Charged? | No, unless you upgrade to a paid account yourself | No, as long as you stay **inside the limits** |

Free Tier usage is not taken from your $300 credit. Unused free limits do **not** roll over to the next month, and Google can change them (with 30 days' notice). Always check the official list: [cloud.google.com/free](https://cloud.google.com/free) and [Free Tier details](https://docs.cloud.google.com/free/docs/free-cloud-features).

Not set up yet? See [Create a GCP account](../01_Getting_Started/00-create-a-gcp-account.md).

## Always Free limits (per month, per billing account)

### Compute

| Service | Free every month | Catch |
|---|---|---|
| **Compute Engine** | 1 non-preemptible **`e2-micro`** VM, 30 GB-months standard persistent disk, 1 GB outbound data from North America | Only in **`us-west1`** (Oregon), **`us-central1`** (Iowa) or **`us-east1`** (South Carolina). Not in India regions. GPUs/TPUs always charged |
| **Cloud Run** | 2 million requests, 360,000 GB-seconds memory, 180,000 vCPU-seconds, 1 GB outbound from North America | Request-based billing only |
| **Cloud Run functions** (formerly Cloud Functions) | 2 million invocations, 400,000 GB-seconds, 200,000 GHz-seconds, 5 GB outbound | |
| **App Engine** | 28 hours/day of F1 instances, 9 hours/day of B1 instances, 1 GB outbound/day | Standard environment only |
| **Google Kubernetes Engine (GKE)** | Cluster management fee for **one** Autopilot or zonal Standard cluster | You still pay for the nodes / pods (VMs) |

### Storage and databases

| Service | Free every month | Catch |
|---|---|---|
| **Cloud Storage** | 5 GB-months Standard storage, 5,000 Class A ops, 50,000 Class B ops, 100 GB outbound from North America | Only `us-east1`, `us-west1`, `us-central1` |
| **Firestore** | 1 GiB storage, 50,000 reads, 20,000 writes, 20,000 deletes **per day**, 10 GiB outbound/month | Per project |
| **BigQuery** | 1 TiB of queries, 10 GiB storage | Use the free **BigQuery sandbox**, no card needed |
| **Artifact Registry** | 0.5 GB storage | |

### DevOps and operations

| Service | Free every month |
|---|---|
| **Cloud Build** | 2,500 build-minutes (`e2-standard-2`) |
| **Cloud Deploy** | First active delivery pipeline |
| **Cloud Shell** | Free browser terminal with 5 GB persistent home disk |
| **Cloud Logging / Monitoring** | First 50 GiB of logs per project; 1 million time series read via Monitoring API |
| **Pub/Sub** | 10 GiB of messages |
| **Workflows** | 5,000 internal steps, 2,000 external HTTP calls |
| **Secret Manager** | 6 active secret versions, 10,000 access operations, 3 rotation notifications |

### AI and other APIs

| Service | Free every month |
|---|---|
| Cloud Vision API | 1,000 units |
| Cloud Natural Language API | 5,000 units |
| Video Intelligence API | 1,000 units |
| Speech-to-Text | 60 minutes (check pricing page for current version/model) |
| reCAPTCHA | 10,000 assessments |

## Free Trial rules to know

While your billing account is still on the Free Trial you **cannot**:

- Add **GPUs** to VMs
- Create **Windows Server** VMs
- Request **quota increases**
- Use **Google Cloud Marketplace** or VMware Engine
- Mine cryptocurrency (against the terms)

The $300 credit also **cannot** pay for Gemini / Vertex AI generative models (for trials started on or after 16 Nov 2026), the Gemini API in AI Studio, or partner AI models.

When the trial ends (90 days or credit used up), resources are **stopped, not charged**. You have a **30-day grace period** to upgrade (Billing → **Activate full account**); after that, trial resources are deleted. If you upgrade, leftover credit stays valid until day 90 and the Free Tier keeps working.

```mermaid
flowchart LR
    A["Sign up"] --> B["Free Trial<br/>$300 / 90 days<br/>+ Always Free"]
    B -->|"upgrade"| C["Paid account<br/>leftover credit + Always Free"]
    B -->|"90 days or $300 used"| D["Resources stopped<br/>30-day grace period"]
    D -->|"upgrade"| C
    D -->|"no upgrade"| E["Trial resources deleted"]
```

## Staying at $0

1. **Pick the right region.** Free `e2-micro` VM and 5 GB Cloud Storage only in `us-west1`, `us-central1`, `us-east1`. Creating them in `asia-south1` (Mumbai) is billed.
2. **Pick the right size.** Only `e2-micro` with a standard persistent disk up to 30 GB is free; `e2-small`, SSD/balanced disks are billed.
3. **Watch network egress.** Only 1 GB/month from the free VM is free; traffic to China and Australia is never free.
4. **Set a budget alert:** Billing → **Budgets & alerts** → create a budget of e.g. US$1 with email alerts at 50%, 90%, 100%. (Alerts warn you; they do not stop spending.)
5. **Delete what you don't use.** Static external IPs, snapshots, load balancers and unattached disks cost money even when idle. Deleting the whole **project** is the cleanest cleanup.
6. **Check billing reports** (Billing → Reports) once a week while learning.

## GCP vs AWS free offers

| | AWS | GCP |
|---|---|---|
| New-account offer | Free plan with credits | US$300 credit for 90 days |
| Free VM | `t2.micro`/`t3.micro` 750 hrs/month for 12 months (accounts before July 2025; newer accounts spend credits instead) | 1 `e2-micro` in 3 US regions, **always free** |
| Free object storage | S3 5 GB | Cloud Storage 5 GB (US regions) |
| Free serverless | Lambda 1M requests/month | Cloud Run 2M requests, Cloud Run functions 2M invocations |
| Free data warehouse | - | BigQuery 1 TiB queries + 10 GiB storage |

## Interview Questions

### What is the difference between the GCP Free Trial and the Free Tier?

The Free Trial is US$300 of credit for new customers, valid for 90 days, that can be spent on almost any service. The Free Tier (Always Free) is a fixed monthly allowance on selected products, like one `e2-micro` VM or 5 GB of Cloud Storage, that never expires and continues after you upgrade to a paid account.

### Which VM is free forever on GCP?

One non-preemptible `e2-micro` instance per month in `us-west1`, `us-central1` or `us-east1`, with up to 30 GB of standard persistent disk. Other machine types, regions or disk types are billed.

### What happens when the GCP free trial ends?

Your resources are stopped, not charged. You get a 30-day grace period to upgrade to a paid account; if you don't, the trial resources are deleted.

### Does a budget alert stop charges in GCP?

No. A budget only sends notifications when spend crosses a threshold. To actually stop spending automatically you need extra automation, for example a Pub/Sub budget notification that triggers a function to disable billing on the project.
