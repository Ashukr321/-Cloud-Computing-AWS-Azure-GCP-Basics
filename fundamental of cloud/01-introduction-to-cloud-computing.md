# Introduction to Cloud Computing

## What Is Cloud Computing

Cloud computing means renting computing resources (servers, storage, databases, networking, software) over the internet instead of buying and running them yourself. You ask for what you need, use it, and pay only for what you consumed.

The most widely quoted definition comes from the US National Institute of Standards and Technology, **NIST SP 800-145**. In plain words, it says cloud computing is a model that gives you convenient, on-demand network access to a shared pool of configurable resources, which can be handed out and released quickly with very little management effort or talking to the provider.

## The 5 Essential Characteristics (NIST)

NIST says a service is only "cloud" if it has all five of these. Trick → **"O-B-R-R-M"**, read as **"On Board, Rapid Ride, Metered"**.

| Characteristic | Meaning | Everyday example |
|---|---|---|
| **O**n-demand self-service | Provision resources yourself, no human approval at the provider | Launching an EC2 instance from the console |
| **B**road network access | Reachable over standard networks from phones, laptops, servers | Opening Google Drive from any browser |
| **R**esource pooling | Provider serves many tenants from shared hardware; you don't know the exact machine | Many customers' VMs on one physical host |
| **R**apid elasticity | Scale out and in quickly, often automatically; capacity feels unlimited | Auto Scaling adds servers during a sale |
| **M**easured service | Usage is metered and reported, so you pay per use | Billing per second of compute or per GB stored |

## Service Models: IaaS, PaaS, SaaS

The service model decides **how much of the stack the provider runs for you**. A common analogy is pizza: make it at home (on-premises), buy a take-and-bake (IaaS), order delivery (PaaS), or eat at a restaurant (SaaS).

- **IaaS (Infrastructure as a Service)** – raw building blocks: virtual machines, disks, networks. You install and patch the OS and everything above it.
- **PaaS (Platform as a Service)** – a ready runtime. You push code; the provider handles servers, OS, scaling and patching.
- **SaaS (Software as a Service)** – a finished application you simply log in to and use.

## Shared Responsibility Table

| Layer | On-premises | IaaS | PaaS | SaaS |
|---|---|---|---|---|
| Data and access | You | You | You | You |
| Application | You | You | You | Provider |
| Runtime / middleware | You | You | Provider | Provider |
| Operating system | You | You | Provider | Provider |
| Virtualization | You | Provider | Provider | Provider |
| Servers, storage, network | You | Provider | Provider | Provider |
| Physical data center | You | Provider | Provider | Provider |

Note that **your data and who can access it are always your responsibility**, even in SaaS.

## Examples on the Big Three

| Model | AWS | Azure | Google Cloud |
|---|---|---|---|
| IaaS | EC2, EBS, VPC | Virtual Machines, Managed Disks, VNet | Compute Engine, Persistent Disk, VPC |
| PaaS | Elastic Beanstalk, RDS, Lambda | App Service, Azure SQL Database, Functions | App Engine, Cloud SQL, Cloud Run |
| SaaS | Amazon WorkMail, Amazon Chime | Microsoft 365, Dynamics 365 | Google Workspace (Gmail, Docs) |

Serverless functions (Lambda, Azure Functions, Cloud Run functions) are sometimes called **FaaS**, a subtype of PaaS where you deploy only a function.

## Deployment Models

The deployment model answers **who owns the cloud and who can use it**.

- **Public cloud** – owned and run by a provider, shared by many customers over the internet. Examples: AWS, Azure, GCP.
- **Private cloud** – used by a single organisation. It can sit in its own data center (for example with OpenStack or VMware) or be hosted for it by a third party.
- **Hybrid cloud** – private/on-premises and public cloud connected so workloads and data can move between them. Example: keep a core database on-premises and burst web servers into AWS during peak load. Tools such as AWS Outposts, Azure Arc and Google Distributed Cloud support this.
- **Community cloud** – shared by several organisations with common needs (for example government agencies or hospitals following the same rules). AWS GovCloud is a well-known example of this idea.
- **Multi-cloud** – using services from **two or more public providers**, for example compute on AWS and analytics on BigQuery. It reduces lock-in but adds skills and integration overhead. Multi-cloud and hybrid are different: hybrid mixes private and public; multi-cloud mixes public providers. An organisation can be both.

Trick → **"PPHC + M"**: Public, Private, Hybrid, Community, plus Multi.

## Public vs Private Cloud

| Aspect | Public cloud | Private cloud |
|---|---|---|
| Ownership | Provider | Your organisation (or a host on its behalf) |
| Tenancy | Multi-tenant | Single-tenant |
| Cost model | Pay-as-you-go, no upfront hardware (OpEx) | Large upfront investment (CapEx) plus running costs |
| Scalability | Practically unlimited, in minutes | Limited by the hardware you bought |
| Control and customisation | Limited to what the provider exposes | Full control of hardware and software |
| Security and compliance | Strong, but shared with the provider | Easier to meet strict data-residency rules |
| Maintenance | Provider | Your own team |
| Best for | Variable workloads, startups, global apps | Regulated data, steady predictable load, legacy systems |

## Interview Questions

### What is cloud computing in one sentence?

Cloud computing is on-demand access to shared computing resources over a network, provisioned quickly with little management effort and paid for based on usage.

### What are the five essential characteristics defined by NIST?

- On-demand self-service
- Broad network access
- Resource pooling
- Rapid elasticity
- Measured service

### What is the difference between IaaS, PaaS and SaaS?

They differ in how much of the stack the provider manages. In IaaS you manage the OS and up, in PaaS you manage only your code and data, and in SaaS you just use the finished application.

### What is one example each of IaaS, PaaS and SaaS on AWS?

EC2 is IaaS, Elastic Beanstalk is PaaS, and Amazon WorkMail is SaaS.

### What is the shared responsibility model?

It splits security and operations duties between the provider and the customer. The provider always secures the physical infrastructure, while the customer is always responsible for their data and access management; the layers in between depend on the service model.

### What is the difference between hybrid cloud and multi-cloud?

Hybrid cloud connects private or on-premises infrastructure with a public cloud. Multi-cloud uses two or more public cloud providers. A company can use both at the same time.

### What is a community cloud?

A cloud shared by several organisations that have common requirements, such as the same compliance rules, with costs and management shared among them.

### When would you choose a private cloud over a public cloud?

When strict regulations, data-residency rules or very steady predictable workloads make full control and owned hardware more valuable than elastic pay-as-you-go capacity.

### What does rapid elasticity mean?

The ability to add or remove resources quickly, often automatically, so capacity follows demand and appears unlimited to the user.

### Why is measured service important to customers?

Because metering lets the provider bill only for what is used and gives customers visibility to track and optimise their spending.
