# Benefits, Challenges and Virtualization

## Benefits of Cloud Computing

Trick → **"CASES"**

- **C**ost – no upfront hardware; capital expense (CapEx) becomes operating expense (OpEx), and you pay only for what you use
- **A**gility – new servers, databases or whole environments in minutes
- **S**cale – grow or shrink with demand instead of guessing capacity years ahead
- **E**verywhere – global regions let you deploy close to users in minutes
- **S**ervices – managed databases, AI, analytics and security tools you would never build yourself

## Challenges of Cloud Computing

- **Cost control** – easy to start, easy to overspend; idle resources and data egress fees add up (this is why FinOps exists)
- **Security and misconfiguration** – most cloud breaches come from customer mistakes such as public storage buckets or over-broad IAM permissions
- **Compliance and data residency** – laws may require data to stay in a specific country
- **Vendor lock-in** – proprietary services make moving to another provider expensive
- **Dependence on network** – no internet, no access; latency matters for some workloads
- **Skills gap** – teams must learn new tools, IaC and operating models
- **Less control** – you cannot touch the hardware, and provider outages affect you

## Role of Virtualization in Enabling the Cloud

Virtualization is the foundation that makes the cloud possible. A hypervisor splits one physical server into many isolated virtual machines, which gives the cloud three of its NIST characteristics:

- **Resource pooling** – many tenants share the same hardware safely
- **Rapid elasticity** – a VM is just software, so it can be created or destroyed in seconds
- **Measured service** – each VM's CPU, memory and disk can be tracked and billed

For hypervisor types (Type 1 vs Type 2), the SANDS types of virtualization and their benefits, see [Cloud Computing – Part 2](./Cloud_Computing_Part2.md).

## From Classic Data Center to Cloud

A typical migration path follows these steps:

1. **Assess** – inventory servers, apps, dependencies and costs; decide business goals
2. **Plan** – pick a strategy per application (see the 7 Rs below), target provider and landing zone
3. **Virtualize and consolidate** – if not done already, move physical servers to VMs
4. **Build the foundation** – accounts, networking, identity, security guardrails and billing alerts
5. **Migrate** – move data and workloads in waves, starting with low-risk apps
6. **Automate** – Infrastructure as Code, CI/CD pipelines, self-service portals
7. **Optimize and operate** – right-size, use reserved or spot capacity, monitor continuously

Migration strategies, the **7 Rs**: Retire, Retain, Rehost (lift and shift), Relocate, Replatform (lift and tweak), Repurchase (move to SaaS) and Refactor (re-architect as cloud-native).

## Business Agility

Business agility is how fast an organisation can respond to change: a new market, a competitor, a traffic spike. The cloud helps because experiments are cheap and quick to undo.

| Benefit to the business | Challenge for the architecture |
|---|---|
| Launch products in days, not months | Must design for failure, since any instance can disappear |
| Try ideas and shut down failures cheaply | Sprawl of untracked resources and costs |
| Scale with demand automatically | Applications must be stateless to scale out |
| Reach global users quickly | Data residency and latency planning across regions |
| Teams self-serve infrastructure | Needs governance, guardrails and new skills |

## Availability, Performance, Security and Disaster Recovery

**Availability** – spread instances across multiple availability zones behind a load balancer, and use managed services with built-in replication.

**Performance** – choose the right instance size, add caching (CDN, in-memory caches), use auto scaling and place resources in regions close to users.

**Security** – follow shared responsibility: least-privilege IAM, MFA, encryption at rest and in transit, private networks and continuous monitoring.

**Disaster recovery (DR)** is measured with two numbers:

- **RTO (Recovery Time Objective)** – how long you can be down. Think "Time to get back up."
- **RPO (Recovery Point Objective)** – how much data you can afford to lose, measured in time. Think "Point in the past we can restore to."

The four common DR strategies, from cheapest and slowest to most expensive and fastest:

| Strategy | What runs in the DR region | RTO / RPO | Cost |
|---|---|---|---|
| Backup and restore | Only backups | Hours / hours | Lowest |
| Pilot light | Core data replicated; servers off | Tens of minutes / minutes | Low |
| Warm standby | Scaled-down copy always running | Minutes / seconds to minutes | Medium |
| Multi-site active-active | Full copy serving live traffic | Near zero / near zero | Highest |

Trick → **"B-P-W-M"**: as you move from Backup to Multi-site, RTO and RPO shrink while cost grows.

## Next-Generation Cloud Applications

- **Cloud-native** – built specifically for the cloud: automated, scalable, resilient and observable (the twelve-factor app is a good guide)
- **Microservices** – the app is split into small independent services that communicate over APIs and can be deployed separately
- **Containers** – package code with its dependencies so it runs the same everywhere; orchestrated by Kubernetes (EKS, AKS, GKE)
- **Serverless** – run code or containers without managing servers, scaling to zero and paying per request (Lambda, Azure Functions, Cloud Run)

## Interview Questions

### What are the main benefits of cloud computing?

- Pay-as-you-go pricing with no upfront hardware
- Fast provisioning and business agility
- Elastic scaling
- Global reach
- Access to managed services

### What are the main challenges of moving to the cloud?

Cost control, security misconfiguration, compliance and data residency, vendor lock-in, network dependence and the skills gap.

### How does virtualization enable cloud computing?

A hypervisor lets one physical server run many isolated virtual machines. This makes resource pooling, quick provisioning and per-resource metering possible, which are core cloud characteristics.

### What is the difference between CapEx and OpEx in the cloud context?

CapEx is upfront spending on owned assets like servers. Cloud shifts this to OpEx, a recurring operating cost based on actual usage.

### What are the 7 Rs of cloud migration?

Retire, Retain, Rehost, Relocate, Replatform, Repurchase and Refactor.

### What is the difference between RTO and RPO?

RTO is the maximum acceptable downtime before service is restored. RPO is the maximum acceptable data loss, measured as time since the last good copy.

### What is the difference between pilot light and warm standby?

In pilot light only the core data is replicated and servers are switched off until disaster strikes. In warm standby a smaller but fully working copy runs all the time, so recovery is faster but costs more.

### What is business agility and how does the cloud support it?

Business agility is the ability to respond quickly to change. The cloud supports it by making infrastructure available in minutes and making experiments cheap to start and stop.

### What is a cloud-native application?

An application designed to run in the cloud, typically using microservices, containers or serverless, automated deployment and the ability to scale and recover automatically.

### How do you make an application highly available in the cloud?

Run multiple instances across availability zones behind a load balancer, use auto scaling and choose managed data services with replication and automatic failover.
