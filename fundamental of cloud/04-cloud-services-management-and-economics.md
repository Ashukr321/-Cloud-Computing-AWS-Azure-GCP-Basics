# Cloud Services Management and Economics

Notes on keeping cloud services up, fast and secure, and the economics of choosing a platform.

## Reliability, Availability and Security

**Reliability** means a system keeps working correctly and recovers from failures without losing data. **Availability** is the share of time it is reachable.

Providers promise availability in a **Service Level Agreement (SLA)**, with service credits if missed, quoted in "nines":

| Availability | Downtime per year | Downtime per month |
|---|---|---|
| 99% (two nines) | about 3.65 days | about 7.3 hours |
| 99.9% (three nines) | about 8.8 hours | about 44 minutes |
| 99.99% (four nines) | about 53 minutes | about 4.4 minutes |
| 99.999% (five nines) | about 5.3 minutes | about 26 seconds |

Key points:

- Dependencies multiply: two 99.9% services in series give about 99.8%.
- Redundancy raises availability: spread instances across multiple **Availability Zones**, and for critical systems across **regions**.
- Plan for recovery with two targets: **RPO** (how much data you can afford to lose) and **RTO** (how long you can afford to be down).

**Security** of deployed services follows the shared responsibility model: the provider secures the physical infrastructure, and you secure your data, identities and configuration. See [Cloud Security and Migration](./06-cloud-security-and-migration.md).

## Performance and Scalability

**Performance** is how fast a system responds (latency) and how much work it handles (throughput). **Scalability** is the ability to keep performance steady as load grows.

| Approach | What it means | Pros | Cons |
|---|---|---|---|
| Vertical scaling (scale up) | Bigger machine: more CPU, RAM | Simple, no code changes | Hard upper limit, often needs a restart |
| Horizontal scaling (scale out) | More machines behind a load balancer | Near-unlimited, fault tolerant | App must be stateless or share state |

Common techniques:

- **Auto scaling**: rules add or remove instances based on metrics such as CPU or request count (AWS Auto Scaling groups, Azure Virtual Machine Scale Sets, Google Managed Instance Groups).
- **Caching**: keep frequently read data in memory (Redis, Memcached) so the database is hit less often.
- **CDNs**: copy static content to edge locations near users (Amazon CloudFront, Azure Front Door, Cloud CDN) to cut latency.

## Tools to Manage Cloud Deployments

| Category | Purpose | Examples |
|---|---|---|
| Infrastructure as Code (IaC) | Define infrastructure in versioned files | Terraform / OpenTofu, AWS CloudFormation, Azure Bicep, Pulumi |
| Monitoring and observability | Metrics, logs, traces, alerts | Amazon CloudWatch, Azure Monitor, Google Cloud Monitoring, Prometheus, Grafana |
| Configuration management | Keep servers in a desired state | Ansible, Chef, Puppet |
| CI/CD | Build, test and deploy automatically | GitHub Actions, Jenkins, AWS CodePipeline, Azure Pipelines, Cloud Build |

## Cloud Economics

**CapEx vs OpEx**

- **CapEx (capital expenditure)**: buying servers and data centre space up front, then depreciating them over years. You pay for peak capacity even when idle.
- **OpEx (operational expenditure)**: paying monthly for what you use. The cloud mostly turns IT into OpEx, which frees cash and lowers the cost of experiments.

**Pricing models**

| Model | How it works | Typical saving vs on-demand | Best for |
|---|---|---|---|
| On-demand / pay-as-you-go | Pay per second or hour, no commitment | None | Spiky, short or unknown workloads |
| Reserved instances / Savings Plans / committed use discounts | Commit to 1 or 3 years of usage | Up to about 70% | Steady, predictable baseline |
| Spot / preemptible VMs | Use spare capacity, can be reclaimed at short notice | Up to about 90% | Batch jobs, CI, fault-tolerant work |

**Total Cost of Ownership (TCO)**

TCO compares the full cost of running a workload on-premises with running it in the cloud. On-premises costs include hardware, power, cooling, space, licences, staff time and refresh cycles. Cloud costs include compute, storage, **data transfer out (egress)**, support plans and the people needed to run it. Each provider offers a pricing calculator to estimate it.

## Choosing a Cloud Platform

Match the platform to three things: **application requirements** (languages, databases, latency, data location), **budget** (pricing, discounts, existing licences) and **business needs** (skills in the team, compliance, vendor relationships, lock-in risk).

| Platform | Main model | Strengths | Typical fit |
|---|---|---|---|
| AWS | IaaS, PaaS, serverless | Largest service catalogue, mature ecosystem, many regions | Startups to enterprises wanting the broadest choice |
| Microsoft Azure | IaaS, PaaS, SaaS (Microsoft 365) | Integration with Windows, Active Directory / Entra ID, .NET, hybrid via Azure Arc; licence reuse discounts | Organisations already on Microsoft |
| Google Cloud | IaaS, PaaS, serverless | Data analytics (BigQuery), Kubernetes (GKE), AI/ML tooling | Data-heavy and container-native teams |
| Salesforce | SaaS (CRM), PaaS (Salesforce Platform, Heroku) | Ready-made CRM, low-code app building | Sales, service and marketing apps without managing infrastructure |
| Ubuntu / Canonical | Private and hybrid cloud (OpenStack, MicroCloud, Kubernetes) | Open source, no licence fee, runs on any hardware or public cloud | Private clouds, cost-sensitive or sovereign deployments |
| Red Hat | Hybrid cloud (OpenStack Services on OpenShift, OpenShift Kubernetes) | Enterprise support, consistent platform on-premises and on public clouds | Regulated enterprises standardising on hybrid containers |

Many organisations combine several of these (multi-cloud or hybrid).

## Interview Questions

### What is the difference between reliability and availability?

Availability is the percentage of time a service is reachable. Reliability is whether it keeps working correctly and recovers from failures without losing data. A system can be available yet unreliable if it is up but returning errors or wrong data.

### How much downtime does a 99.9% SLA allow per year?

About 8.8 hours per year, or roughly 44 minutes per month. Each extra nine cuts allowed downtime by a factor of ten.

### When would you choose horizontal scaling over vertical scaling?

When load can grow beyond what a single machine can handle, or when you need fault tolerance. Horizontal scaling requires a stateless application or shared state, but it removes the single-machine ceiling and allows auto scaling.

### What is Infrastructure as Code and why is it useful?

IaC defines servers, networks and other resources in code files (for example Terraform or CloudFormation). It makes environments repeatable, version-controlled, reviewable and quick to recreate.

### What is the difference between CapEx and OpEx in the context of cloud?

CapEx is an upfront purchase of hardware that is depreciated over years. OpEx is ongoing pay-as-you-go spending. Moving to the cloud shifts most IT cost from CapEx to OpEx.

### When should you use spot instances?

For workloads that can tolerate interruption, such as batch processing, CI builds, rendering or stateless workers. They are much cheaper but the provider can reclaim them at short notice.

### What costs are often forgotten in a cloud TCO comparison?

Data egress charges, support plans, staff training, migration effort and idle resources.

### Why might an organisation choose Azure over AWS or Google Cloud?

If it already depends on Microsoft products such as Windows Server, SQL Server, Entra ID and Microsoft 365. Azure offers tight integration and licence reuse discounts that can lower cost.

### When would Red Hat or Canonical be a better fit than a public cloud?

When an organisation needs a private or hybrid cloud on its own hardware, for data sovereignty, regulation or predictable cost.
