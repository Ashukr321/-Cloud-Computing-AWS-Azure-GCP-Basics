# Fundamentals of Cloud Computing

Start here. This section explains what cloud computing is and how it works before you get into a specific provider such as AWS, Azure or Google Cloud. It follows the five modules of the *Cloud Infrastructure and Services* syllabus.

## Course outline

| Module | Topic | Notes |
|---|---|---|
| I | Cloud computing fundamentals: definition, NIST characteristics, IaaS / PaaS / SaaS, public, private and hybrid clouds | [Introduction to Cloud Computing](./01-introduction-to-cloud-computing.md) |
| I | Benefits and challenges, the role of virtualization, moving from a classic data center to the cloud, availability, security and disaster recovery | [Benefits, Challenges and Virtualization](./02-benefits-challenges-and-virtualization.md) |
| — | Virtualization, hypervisors, grid computing, ERP, authentication and authorization | [Cloud Computing – Part 2](./Cloud_Computing_Part2.md) |
| II | Cloud applications and deploying web services inside and outside the cloud | [Cloud Applications and Web Services](./03-cloud-applications-and-web-services.md) |
| III | Managing cloud services: reliability, performance, tools, and cloud economics | [Cloud Services Management and Economics](./04-cloud-services-management-and-economics.md) |
| IV | Developing applications on AWS, Azure and Google Cloud | [Cloud Application Development](./05-cloud-application-development.md) |
| V | Cloud security, governance and compliance, and migrating to the cloud | [Cloud Security and Migration](./06-cloud-security-and-migration.md) |

## Mind map: Cloud Computing – Part 1

The whole topic on one page: providers, service models, terminology, characteristics, advantages and disadvantages, and cloud types.

```mermaid
---
config:
  layout: tidy-tree
---
mindmap
  root((Cloud Computing 1))
    Definition
      Delivering computing services over the internet
      Servers, storage, databases, software and applications on demand
      Pay-as-you-go, no local infrastructure or maintenance
    Famous service providers
      AWS
      GCP
      Azure
      IBM Cloud
      J.C.R. Licklider is the originator of cloud
      First used in 1996
      On-demand self-service
    Classification
      IaaS
        Infrastructure as a Service
        Amazon EC2, Google Compute Engine, Microsoft Azure
      PaaS
        Platform as a Service
        Lets developers build, deploy and manage applications
      SaaS
        Software as a Service
        Users access the software via a web browser
    Terminology
      Cloud provider
        A company that offers cloud computing services
      Scalability
        Handle increased load by adding resources
        Horizontal - more instances, or vertical - more power to one instance
      Elasticity
        Automatically add or remove resources to match current demand
    Computing
      Edge computing
        Brings computation and data storage closer to the location
      Green computing
        Energy efficiency
        E-waste reduction
      Cluster computing
        Multiple computers work together as a single system for complex tasks
    Operations that use cloud computing
      Developing new applications and services
      Sending bulk email
      Hosting blogs and websites
      Delivery of software on demand
      Analysis of data
    Characteristics of cloud computing
      Agility - works in a distributed computing environment
      High availability and reliability - infrastructure failure is unlikely
      High scalability - on-demand provisioning at large scale
      Multi-sharing - many users and applications work more efficiently
      On-demand self-service
      Broad network access
      Reduces IT cost
      Easy to collaborate
      Offers security
      Trick → AMD HR BC
    Vendor lock-in problem
      Moving from one cloud provider to another is very risky
    Advantages of cloud computing
      Trick → SAAS RFID
        Security
        Accessibility
        Availability
        Scalability
        Reliability
        Fast deployment
        Increased collaboration
        Disaster recovery
    SaaS applications - trick → mail chep
    IaaS trick → SDLCB
    PaaS trick → ODNS
    Architecture of cloud computing
      Front end - client infrastructure
      Internet
      Back end - application, service, runtime cloud, storage, infrastructure
      Management and security across the back end
    Types of services
      Infrastructure as a Service
        Manages data, middleware and runtime environments
        AWS EC2, Google Compute Engine, Cisco Metapod
      Platform as a Service
        Use a platform over the internet without installing one
        Windows Azure, Force.com, Magento Commerce Cloud, OpenShift
      Software as a Service
        Runs directly in the web browser
        Nothing to download or install
        Google Apps, Salesforce, Dropbox, Slack, HubSpot, Cisco WebEx
    AWS pricing model
      Compute
      Storage
      Data transfer
    AWS global infrastructure
      Region
        One region has up to 6 availability zones
        33 regions at the time of these notes
      Availability zone
        105 availability zones at the time of these notes
        An availability zone contains data centers
      Data center
    Public cloud
      Lower cost
      Maintained by the cloud provider
      Location independent
      Highly scalable as per requirement
      Rapid deployment
    Private cloud
      Also known as internal or corporate cloud
      Used by organisations - e.g. VMware vSphere, OpenStack, Microsoft Azure Stack
      Main traits
        Dedicated infrastructure
        Customization
        Control
        Security
        Cost
    Private cloud deployment
      On-premises private cloud
      Externally hosted private cloud
      Managed private cloud
      Virtual private cloud
    Disadvantages of cloud computing
      Trick → LIC DPS
        Limited support
        Integration challenges
        Cost over time
        Data loss
        Performance issues
        Security risk
```

## Diagrams: Cloud Computing – Part 1

The pictures around the mind map, redrawn as flow diagrams.

### Who manages what: On-Premises vs IaaS vs PaaS vs SaaS

Blue = you manage, orange = the cloud provider manages.

```mermaid
flowchart LR
    subgraph OP["On-Premises"]
        direction TB
        op1["Applications"] ~~~ op2["Data"] ~~~ op3["Runtime"] ~~~ op4["Middleware"] ~~~ op5["O/S"] ~~~ op6["Virtualization"] ~~~ op7["Servers"] ~~~ op8["Storage"] ~~~ op9["Networking"]
    end
    subgraph IA["IaaS - Infrastructure as a Service"]
        direction TB
        ia1["Applications"] ~~~ ia2["Data"] ~~~ ia3["Runtime"] ~~~ ia4["Middleware"] ~~~ ia5["O/S"] ~~~ ia6["Virtualization"] ~~~ ia7["Servers"] ~~~ ia8["Storage"] ~~~ ia9["Networking"]
    end
    subgraph PA["PaaS - Platform as a Service"]
        direction TB
        pa1["Applications"] ~~~ pa2["Data"] ~~~ pa3["Runtime"] ~~~ pa4["Middleware"] ~~~ pa5["O/S"] ~~~ pa6["Virtualization"] ~~~ pa7["Servers"] ~~~ pa8["Storage"] ~~~ pa9["Networking"]
    end
    subgraph SA["SaaS - Software as a Service"]
        direction TB
        sa1["Applications"] ~~~ sa2["Data"] ~~~ sa3["Runtime"] ~~~ sa4["Middleware"] ~~~ sa5["O/S"] ~~~ sa6["Virtualization"] ~~~ sa7["Servers"] ~~~ sa8["Storage"] ~~~ sa9["Networking"]
    end
    OP ~~~ IA ~~~ PA ~~~ SA
    classDef you fill:#1fb5de,stroke:#1593b5,color:#fff
    classDef provider fill:#ff6a13,stroke:#d4540a,color:#fff
    class op1,op2,op3,op4,op5,op6,op7,op8,op9,ia1,ia2,ia3,ia4,ia5,pa1,pa2 you
    class ia6,ia7,ia8,ia9,pa3,pa4,pa5,pa6,pa7,pa8,pa9,sa1,sa2,sa3,sa4,sa5,sa6,sa7,sa8,sa9 provider
```

### Architecture of cloud computing

```mermaid
flowchart TB
    subgraph FE["Front End"]
        client["Client Infrastructure"]
    end
    internet(("Internet"))
    subgraph BE["Back End"]
        direction TB
        mgmt["Management"]
        subgraph core[" "]
            direction TB
            app(["Application"]) --- svc(["Service"]) --- rt(["Runtime Cloud"]) --- st[("Storage")] --- infra(["Infrastructure"])
        end
        sec["Security"]
        mgmt --- core --- sec
    end
    client <--> internet <--> BE
```

### IaaS: the infrastructure you rent

```mermaid
flowchart LR
    hw["Hardware"] --> dc["Data Centers"] --> bw["Bandwidth"] --> lb["Load Balancers"] --> vs["Virtual Server Space"] --> ch["Cloud Hosting"] --> hw
    iaas(("IaaS"))
    hw -.- iaas
    dc -.- iaas
    bw -.- iaas
    lb -.- iaas
    vs -.- iaas
    ch -.- iaas
```

### PaaS: what the platform gives you

```mermaid
flowchart LR
    hosting["Hosting"] --> paas(("PaaS - Platform as a Service"))
    database[("Database")] --> paas
    network["Network Access"] --> paas
    security["Security"] --> paas
    software["Software"] --> paas
    os["Operating System"] --> paas
```

### SaaS: applications you just use

```mermaid
flowchart TB
    saas(("SaaS"))
    saas --> pm["Project Management"]
    saas --> ma["Marketing Automation"]
    saas --> crm["CRM"]
    saas --> lc["Live Chat"]
    saas --> em["Email Marketing"]
    saas --> hd["Help Desk"]
    saas --> an["Analytics"]
    saas --> inv["Invoice Application"]
```

### Types of cloud

```mermaid
flowchart TB
    types["Types of Cloud"] --> pub["Public Cloud"]
    types --> priv["Private Cloud"]
    types --> hyb["Hybrid Cloud"]
    types --> com["Community Cloud"]
    types --> multi["Multi Cloud"]
```

### Community cloud and multi cloud

```mermaid
flowchart LR
    subgraph community["Community Cloud - shared by organisations with common needs"]
        o1(("Org 1"))
        o2(("Org 2"))
        o3(("Org 3"))
    end
    subgraph multicloud["Multi Cloud - more than one provider"]
        azure["Microsoft Azure"]
        aws["AWS"]
    end
```

### Private cloud deployment

```mermaid
flowchart TB
    subgraph onprem["On-Premises Private Cloud"]
        direction TB
        e1["Enterprise P - own servers in own data center"] --> c1(["Private cloud"]) --> p1["Cloud Service Provider - software and support"]
    end
    subgraph hosted["Externally Hosted Private Cloud"]
        direction TB
        p2["Cloud Service Provider"] --> c2(["Infrastructure dedicated for Enterprise P"])
        e2["Enterprise P"] --> c2
    end
```

### Private and hybrid cloud

```mermaid
flowchart LR
    org["Organization"] --- pc(("Private Cloud")) --- secu["Security"]
    pub(("Public Cloud")) <--> hyb(("Hybrid Cloud")) <--> prv(("Private Cloud"))
```

### Benefits of a private cloud

```mermaid
flowchart LR
    pcb(("Private Cloud")) --> b1["Improved Security"]
    pcb --> b2["Maximum performance and complete control"]
    pcb --> b3["Cost Efficiency"]
    pcb --> b4["Highly scalable private cloud services"]
```

The original hand-made mind map:

![Cloud computing mind map, part 1](./cloud-computing.png)

## Mind map: Cloud Computing – Part 2

Virtualization, hypervisors, grid computing, ERP, job roles and access control. Full notes: [Cloud Computing – Part 2](./Cloud_Computing_Part2.md).

```mermaid
---
config:
  layout: tidy-tree
---
mindmap
  root((Cloud Computing 2))
    Virtualization
      Software-based version of a server, desktop, storage, OS or network
      Started in the 1960s on mainframes
      Why needed
        Reduced capital and operating costs
        Minimal downtime
        Higher IT productivity and efficiency
        Faster provisioning
        Business continuity and disaster recovery
        Simpler data center management
        Software-defined data center
      Types - trick → SANDS
        Server
        Application
        Network
        Desktop
        Storage
    Hypervisor
      Software that makes virtualization possible
      Abstracts the OS from physical hardware
      Type 1 - bare metal
        VMware ESXi
        Microsoft Hyper-V
        Oracle VM
        Production use, low overhead
      Type 2 - hosted
        Oracle VirtualBox
        VMware Workstation
        Microsoft Virtual PC
        Low cost, labs and education
      Benefits
        Data replication
        Desktop virtualization
        Management
        Easy and fast deployment
    Grid computing
      Combines computers in different locations for a common task
      Trick → G.R.I.D
        Global collaboration
        Resource utilization
        Infrastructure - network and middleware
        Distributed processing
      Types - trick → SCCD
        Service grid
        Computational grid
        Cloud grid
        Desktop grid
    Cloud vs grid
      Cloud - client-server, central management, pay-as-you-go, IaaS PaaS SaaS
      Grid - distributed, collaborative, grid middleware, no pay-out by users
    Video conference tools
      Zoom
      Microsoft Teams
      Webex Meetings
      Google Meet
      GoToMeeting
      Skype
    ERP
      Integrated database
      Modular architecture
      Real-time data access
      Business process automation
      Reporting and analytics
      CRM
      Supply chain management
    Cloud job roles - trick → AES DPS
      Architect
      Engineer
      Security
      DevOps
      Product manager
      Support engineer
    Authentication
      Verifies the identity of a user, device or system
      Username and password
      Multi-factor authentication
      Biometric
      Tokens
    Authorization
      Decides what an authenticated user may do
      Access control lists - ACLs
      Role-based access control - RBAC
      Policies
```
