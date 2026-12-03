# Cloud Applications and Web Services

## What Is a Cloud Application

A cloud application is software whose processing and data live mostly on cloud infrastructure, while users reach it through a browser, mobile app or API. The user's device only shows the interface; the heavy lifting happens on remote servers.

Typical traits:

- **Accessed over the network** – usually HTTPS
- **Multi-tenant or elastic** – serves many users from shared, scalable resources
- **Data stored centrally** – so it is available from any device
- **Updated continuously** – users always get the latest version without installing anything

A **web service** is a piece of software that exposes functionality to other programs over the web using standard protocols. Many cloud applications are simply a front end plus a collection of web services.

## Technologies for Deploying Web Services

## Service Styles: REST vs SOAP

| Aspect | REST | SOAP |
|---|---|---|
| Type | Architectural style | Formal protocol |
| Data format | Usually JSON (also XML, others) | XML only |
| Transport | HTTP methods (GET, POST, PUT, DELETE) | Mostly HTTP, can use others |
| Contract | Optional (OpenAPI spec) | Strict (WSDL) |
| Weight | Lightweight, fast | Heavier, more overhead |
| Typical use today | Public and internal APIs, mobile apps | Legacy enterprise, banking, some payment systems |

## The Building Blocks

- **APIs and API gateways** – the front door to your services; handle authentication, throttling and routing (Amazon API Gateway, Azure API Management, Google Apigee / API Gateway)
- **Compute** – VMs, containers or serverless functions to run the code
- **Containers** – Docker images give the same build in dev, test and production; Kubernetes (EKS, AKS, GKE) or simpler services (ECS, Azure Container Apps, Cloud Run) run them
- **Load balancers** – spread traffic across healthy instances and remove failed ones (AWS ELB, Azure Load Balancer / Application Gateway, Google Cloud Load Balancing)
- **DNS** – maps a friendly name like api.example.com to the service (Route 53, Azure DNS, Cloud DNS)
- **TLS certificates** – encrypt traffic with HTTPS; managed certificates are free and auto-renew on most clouds (AWS Certificate Manager, for example)
- **CDN** – caches content near users for speed (CloudFront, Azure Front Door, Cloud CDN)
- **Databases and storage** – managed SQL, NoSQL and object storage
- **Monitoring and logging** – CloudWatch, Azure Monitor, Cloud Logging and Monitoring, often with OpenTelemetry

## The Deployment Process (CI/CD)

Trick → **"Code, Build, Test, Ship, Watch"**

1. **Code** – developer pushes to Git
2. **Build** – pipeline compiles the code and builds a container image or package
3. **Test** – automated unit, integration and security scans
4. **Ship** – deploy to staging, then production, usually with Infrastructure as Code (Terraform, CloudFormation, Bicep)
5. **Watch** – monitor metrics, logs and alerts; roll back if something breaks

Safe release patterns: **blue/green** (switch traffic between two identical environments), **canary** (send a small percentage of traffic to the new version first) and **rolling** (replace instances a few at a time).

## Deploying Inside vs Outside a Cloud Architecture

**Outside the cloud** means the web service runs on servers you own in your own data center (on-premises) or on dedicated machines rented from a traditional hosting company. You manage hardware, capacity and most of the stack.

**Inside the cloud** means the web service runs on a cloud provider's platform using its elastic compute, managed services and global network.

## Advantages and Disadvantages

| Factor | Outside the cloud (on-prem / traditional hosting) | Inside the cloud (cloud-hosted) |
|---|---|---|
| Upfront cost | High: buy servers, network, space | Low: pay as you go |
| Long-run cost | Can be cheaper for steady, predictable load | Can grow fast without cost control |
| Scalability | Slow; limited by owned hardware | Fast, automatic, near unlimited |
| Time to deploy | Weeks to order and rack hardware | Minutes |
| Control | Full control of hardware and software | Limited to provider's options |
| Availability | You must build redundancy yourself | Multi-zone and multi-region built in |
| Security | Full physical control; all duties are yours | Strong provider security; shared responsibility; misconfiguration risk |
| Compliance | Easier for strict data-location rules | Possible, but must pick regions and services carefully |
| Maintenance | Your team patches and replaces hardware | Provider handles infrastructure |
| Latency to internal systems | Low if users and systems are on-site | Depends on network links to on-prem systems |
| Lock-in | Tied to your own hardware lifecycle | Risk of dependence on provider-specific services |

## Choosing Between Them

- Pick **outside** for strict regulation, very steady load with existing paid-off hardware, or ultra-low-latency needs next to local equipment.
- Pick **inside** for variable or growing traffic, global users, fast release cycles or a small operations team.
- Pick **hybrid** when you need both: for example, a public-facing API in the cloud that calls a database which must stay on-premises, connected via VPN or a dedicated link (Direct Connect, ExpressRoute, Cloud Interconnect).

## Interview Questions

### What is a cloud application?

An application whose logic and data run mainly on cloud infrastructure and that users access over the network through a browser, mobile app or API.

### What is a web service?

Software that exposes functionality to other programs over the web using standard protocols such as HTTP, typically in REST or SOAP style.

### What are the main differences between REST and SOAP?

REST is a lightweight architectural style that usually uses JSON over HTTP methods. SOAP is a strict XML-based protocol with a formal WSDL contract and more overhead.

### What does an API gateway do?

It acts as the single entry point for APIs, handling routing, authentication, rate limiting and monitoring before requests reach backend services.

### Why are load balancers needed when deploying web services?

They spread requests across multiple healthy instances, which improves availability and performance and allows scaling out without changing the client.

### What roles do DNS and TLS play in a web deployment?

DNS translates a human-friendly name into the address of the service. TLS encrypts traffic between client and server so data cannot be read or altered in transit.

### What are the stages of a typical CI/CD pipeline?

- Code committed to version control
- Build
- Automated tests and scans
- Deploy to staging and production
- Monitor and roll back if needed

### What is the difference between blue/green and canary deployments?

Blue/green keeps two full environments and switches all traffic at once. Canary sends a small share of traffic to the new version first and increases it gradually if no problems appear.

### What are the advantages of deploying a web service inside the cloud?

Low upfront cost, fast provisioning, automatic scaling, built-in multi-zone availability and less hardware maintenance.

### What are the disadvantages of deploying a web service inside the cloud?

Possible cost overruns, vendor lock-in, less low-level control, shared responsibility for security and potential data-residency issues.

### When might you deploy a web service outside the cloud?

When strict regulations require on-site data, when workload is steady and existing hardware is already paid for, or when ultra-low latency to local systems is required.
