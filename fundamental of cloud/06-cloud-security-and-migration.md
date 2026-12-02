# Cloud Security and Migration

How to protect cloud workloads, stay compliant, and decide what to move and how.

## Security Concerns and Countermeasures

**Shared responsibility.** The provider secures the **cloud itself** (data centres, hardware, hypervisors, global network). The customer secures what they put **in the cloud** (data, identities, configuration, application code). The split shifts with the service model: with IaaS you patch the OS; with SaaS you mostly manage users and data.

| Concern | Countermeasure |
|---|---|
| Stolen or weak credentials | MFA everywhere, no root/global-admin for daily work, short-lived credentials, single sign-on |
| Excessive permissions | IAM with least privilege, role-based access, regular access reviews |
| Data exposure | Encryption at rest (AES-256) and in transit (TLS 1.2+), private storage by default |
| Lost or leaked keys | Managed key services (AWS KMS, Azure Key Vault, Cloud KMS), key rotation, customer-managed keys for sensitive data |
| Lateral movement | Network segmentation with VPCs/VNets, private subnets, security groups, zero-trust access |
| Misconfiguration | Policy-as-code, posture management tools (AWS Security Hub, Microsoft Defender for Cloud, Security Command Center) |
| Undetected attacks | Centralised logging (CloudTrail, Azure Activity Log, Cloud Audit Logs), threat detection, alerting |
| Data loss | Backups in another region, immutable or versioned storage |

**Misconfiguration** such as a public storage bucket or an open database port causes far more breaches than attacks on the provider itself. For the basics of authentication and authorization, see [Cloud Computing – Part 2](./Cloud_Computing_Part2.md).

## Governance, Risk and Compliance (GRC)

- **Governance**: policies that define who can do what, which regions and services are allowed, tagging and budget rules. Tools: AWS Organizations and Control Tower, Azure Policy and Management Groups, Google Organization Policy.
- **Risk management**: identify threats, rate their likelihood and impact, and decide to mitigate, transfer, accept or avoid them.
- **Compliance**: prove you meet laws and standards. Providers publish their own certifications, but your workload must be compliant too.

| Framework | Scope |
|---|---|
| ISO/IEC 27001 | International standard for an information security management system |
| SOC 2 | US audit report on security, availability, confidentiality, processing integrity and privacy controls |
| GDPR | EU law on personal data: consent, data subject rights, breach notification, transfer limits |
| HIPAA | US law protecting health information |
| PCI DSS | Card industry standard for storing, processing or transmitting payment card data |
| DPDP Act 2023 (India) | India's Digital Personal Data Protection Act: consent-based processing, duties of data fiduciaries, rights of data principals, penalties; operational rules notified in 2025 and being phased in |

## Cloud Security Best Practices

- Protect the root or global admin account with MFA.
- Use identity federation and SSO; avoid long-lived access keys.
- Grant least privilege and review permissions regularly.
- Encrypt everything by default, at rest and in transit.
- Keep secrets in a secrets manager, never in code.
- Enable audit logging in every account and send logs to a separate, protected account.
- Use separate accounts or subscriptions for production, staging and development.

## Cloud Models for Different Users

| User category | Suitable model | Why |
|---|---|---|
| Individuals | SaaS, free tiers, public cloud | No setup, low cost |
| Startups | Public cloud PaaS and serverless | Fast to build, pay as you grow, startup credits |
| Enterprises | Hybrid or multi-cloud | Mix existing data centres with public cloud, avoid lock-in |
| Government | Government or sovereign clouds, community cloud | Data residency and security clearance requirements |
| Regulated industries (banking, health) | Private or hybrid cloud, compliant public cloud regions | Strict audit, data location and control requirements |

## Choosing Applications Suitable for the Cloud

Good fit:

- Variable or seasonal load, which benefits from elasticity
- New, cloud-native or customer-facing web and mobile apps
- Dev/test environments, backups and disaster recovery

Poor or harder candidates:

- Legacy apps tied to specific hardware or mainframes
- Very latency-sensitive systems close to on-site equipment
- Workloads with strict data residency that no nearby region satisfies
- Stable, fully depreciated systems near end of life

## Phases of Cloud Adoption and Migration

1. **Assess**: inventory applications, dependencies, costs and skills; build the business case.
2. **Plan**: choose a target architecture, landing zone, security baseline and a migration strategy per application.
3. **Migrate**: move workloads in waves, test, and cut over.
4. **Optimise**: right-size resources, adopt commitments, modernise, and improve continuously.

**The 7 Rs of migration**

| Strategy | Meaning |
|---|---|
| Retire | Switch off apps nobody needs |
| Retain | Keep on-premises for now |
| Rehost | Lift and shift to cloud VMs without changes |
| Relocate | Move a whole platform, such as VMware, to the cloud as-is |
| Replatform | Small changes to gain benefits, such as a managed database |
| Repurchase | Replace with a SaaS product |
| Refactor | Re-architect to be cloud-native, such as microservices or serverless |

## Is the Cloud Right for You?

- Is demand variable or growing fast?
- Do you need to launch quickly or in new regions?
- Can your data legally live in available regions?
- Does your team have, or can it gain, cloud skills?
- Will the cloud TCO be lower once egress, support and training are counted?
- Do you have a plan for security, governance and cost control?

## Improving TCO with Cloud Services

- Right-size instances and switch off idle resources on schedules.
- Use reserved capacity or savings plans for the steady baseline and spot for interruptible work.
- Prefer managed services and serverless to cut operations effort.
- Use storage tiers and lifecycle rules to move cold data to cheaper classes.
- Tag resources and set budgets and alerts so every team sees its cost (FinOps).

## Interview Questions

### What is the shared responsibility model?

The provider is responsible for security of the cloud: physical facilities, hardware and core infrastructure. The customer is responsible for security in the cloud: data, identities, configurations and applications.

### What is the most common cause of cloud data breaches?

Customer misconfiguration, such as public storage buckets, open ports or over-permissive IAM roles. Policy-as-code and posture management tools help catch these.

### What does least privilege mean?

Each user or service gets only the permissions needed for its task and nothing more. This limits the damage if an identity is compromised.

### How is encryption at rest different from encryption in transit?

Encryption at rest protects stored data on disks and in databases. Encryption in transit protects data moving across networks, usually with TLS.

### What is India's DPDP Act 2023?

The Digital Personal Data Protection Act is India's personal data law. It requires consent-based processing, places duties on data fiduciaries, gives rights to individuals and imposes significant penalties for breaches.

### What are the 7 Rs of cloud migration?

- Retire
- Retain
- Rehost
- Relocate
- Replatform
- Repurchase
- Refactor

### What is the difference between rehosting and refactoring?

Rehosting moves an application to cloud VMs with no code changes, which is fast but gains few benefits. Refactoring redesigns it to be cloud-native, which takes longer but improves scalability and cost.

### How can an organisation reduce cloud TCO?

- Right-size and shut down idle resources
- Use reserved or savings plans plus spot
- Move to managed and serverless services
- Use storage tiering and cost tagging
