# AWS Elastic Beanstalk

Overview of Elastic Beanstalk

- Elastic Beanstalk simplifies application deployment by allowing developers to manage applications without worrying about underlying infrastructure complexities.

- The service manages capacity provisioning, load balancing, scaling, and application health monitoring.

Elastic Beanstalk Components

- There are three main components: Application, Application Version, and Environment.

- Application: A logical collection of multiple Elastic Beanstalk components.

- Application Version: The deployable code bundle, such as a Java .war file.

- Environment: A logical collection of resources to run a specific application version, with only one application version running at a time.

Deploying an Environment

- The tutorial covers deploying a simple Elastic Beanstalk environment and an advanced, production- level environment, including high availability configurations.

- Developers can quickly create environments and manage deployment settings.

Deployment Options and Policies

- Various deployment strategies include:

- All at Once: Deploy all instances simultaneously, leading to downtime.

- Rolling: Update instances in batches, which may run at reduced capacity.

- Rolling with Additional Batches: Maintain capacity by adding new instances while updating.

- Immutable: Create a new auto-scaling group for the updated version, ensuring zero downtime.

- Blue/Green Deployment: Redirect traffic between two environments to reduce risk.

Advanced Concepts

- The tutorial discusses advanced topics, including extension files (dot EBS extensions), lifecycle policies, and different environment tiers (web server vs. worker tier).

- Users can maintain up to 1000 application versions, ensuring that in-use versions cannot be deleted.

Adding a Database

- The session explains how to add a MySQL database instance to an existing Elastic Beanstalk environment.

- Developers are warned that if the environment is terminated, the linked database will also be deleted unless decoupled.

Decoupling a Database

- Decoupling the RDS database from the Elastic Beanstalk environment is crucial to protect data.

- The process involves creating a duplicate environment and linking it to the existing database without losing data.

## Interview Questions

### What is the purpose of blue/green deployment in Elastic Beanstalk?

It lets you release a new version with almost no downtime and an easy rollback. You deploy the new version to a separate, identical "green" environment while the current "blue" one keeps serving users, test it, and then use **Swap environment URLs** (a CNAME swap) to move traffic over; if something breaks, you swap back.

### What happens to the database when you delete an Elastic Beanstalk environment that is coupled with it?

An RDS database created inside the environment is part of that environment's resources, so terminating the environment also deletes the database. You can keep a final snapshot or retain the instance by changing the environment's database deletion policy, but the safer approach is to decouple the database before you delete anything.

### What are the challenges faced by developers when deploying applications on a cloud platform?

Developers often have to set up and manage a lot of infrastructure before their code can even run:

- Provisioning servers, networking (VPCs, subnets) and security groups
- Configuring load balancers and auto scaling
- Monitoring health, collecting logs and patching operating systems
- Rolling out updates without downtime

All of this takes time and cloud expertise, which is exactly the work Elastic Beanstalk automates.

### How does auto scaling benefit application deployment in cloud environments?

**Auto scaling** adds instances when traffic or CPU usage rises and removes them when demand drops. This keeps the application responsive during spikes, replaces unhealthy instances automatically, and avoids paying for idle servers when traffic is low.

### What is the primary benefit of using Elastic Beanstalk for application deployment?

You just upload your code, and Elastic Beanstalk handles provisioning, load balancing, auto scaling and health monitoring for you. You get the speed of a **Platform as a Service** while still keeping full access to and control over the underlying AWS resources such as EC2 instances.

### What are the three main components of Elastic Beanstalk?

- **Application**: the logical container that groups environments, versions and configurations
- Application version: a specific, labeled build of your deployable code (for example a .zip or .war file)
- Environment: the set of AWS resources running one application version at a time

### How does Elastic Beanstalk manage application versions and environments?

Each code upload is stored in Amazon S3 as a labeled **application version**, and you can deploy any version to any environment in the same application. An environment runs exactly one version at a time, and lifecycle policies can automatically delete old versions so you stay under the quota of 1,000 versions per Region (versions in use cannot be deleted).

### What is the charge for using Elastic Beanstalk as a service?

Elastic Beanstalk itself is free. You pay only for the underlying resources it creates, such as EC2 instances, load balancers, RDS databases, S3 storage and CloudWatch usage.

### What must you do after creating an application in Elastic Beanstalk?

An application on its own runs nothing, so you must create an **environment** for it and deploy an application version (your code or the sample app) into that environment. Only then does Elastic Beanstalk provision the servers and give you a URL.

### What is the purpose of defining specifications in a web server environment?

The specifications (platform, code source, instance type, capacity, networking and so on) tell Elastic Beanstalk exactly what resources to provision to serve HTTP traffic. Getting them right ensures the environment has the correct runtime, enough capacity and the right security settings for the application.

### Which pre-configured platforms can be used in the AWS Elastic Beanstalk environment?

Elastic Beanstalk offers managed platforms for:

- Java (Corretto) and Tomcat
- .NET on Windows Server (IIS) and .NET on Linux
- Node.js, Python, PHP, Ruby and Go
- Docker (single container and ECS-based multi-container)

You can also build a custom platform if none of these fit.

### What is the first step in creating an environment in Elastic Beanstalk?

The first step is choosing the **environment tier**: web server environment for apps that handle HTTP requests, or worker environment for background jobs. After that you name the application and environment, pick a platform and choose the code to deploy.

### What type of environment is initially created in the tutorial before moving to a production-level environment?

A simple **single-instance** web server environment running the sample application. It is cheap, quick to launch and fine for learning, but it has no load balancer or high availability, which is why a production setup comes next.

### What are the two types of environments you can deploy in AWS Elastic Beanstalk?

The two **environment tiers** are the web server tier, which serves HTTP traffic (usually behind a load balancer), and the worker tier, which processes background tasks pulled from an Amazon SQS queue. Separately, each environment can be configured as single-instance or load-balanced with auto scaling.

### What is the purpose of configuring advanced options when creating a production environment in AWS Elastic Beanstalk?

Advanced options let you make the environment reliable and secure enough for real users. You can set up a load balancer and auto scaling across multiple Availability Zones, choose VPC subnets and instance types, pick a deployment policy, enable enhanced health monitoring and logging, and optionally add a database.

### What is the main disadvantage of the 'all-at-once' deployment strategy?

Because every instance is updated at the same time, the application is unavailable for a short period during the deployment. If the new version is broken, all instances are affected, and rolling back requires another full deployment.

### How does the 'rolling with additional batches' strategy help maintain application capacity during updates?

Before updating, Elastic Beanstalk launches an extra batch of new instances, so the number of instances serving traffic never drops below full capacity. It then updates the remaining instances batch by batch and removes the extra batch at the end, at the cost of a little extra spend during deployment.

### What is the primary benefit of using an immutable deployment strategy?

**Immutable deployment** launches a fresh set of instances with the new version in a temporary Auto Scaling group and only moves them into service after they pass health checks. Old instances are never modified, so there is no downtime and rolling back is as simple as terminating the new instances.

### How does the immutable deployment strategy affect costs during deployment?

It costs more while the deployment runs, because the new instances run alongside the existing ones, roughly doubling the instance count for a short time. Once the new instances are healthy, the old ones are terminated and costs return to normal.

### What is Blue/Green Deployment?

**Blue/green deployment** runs two separate environments: "blue" with the current version and "green" with the new one. After testing green, you swap the environment URLs so users are sent to it, and you can swap back instantly if problems appear. In Elastic Beanstalk this is done with a CNAME swap rather than a built-in deployment policy, and any database should live outside both environments.

### What happens to an RDS database instance when the associated Elastic Beanstalk environment is terminated?

If the RDS instance was created as part of the environment, it is deleted together with the environment, along with its data unless the deletion policy creates a snapshot or retains it. To keep the database independent of the environment's lifecycle, create it separately in RDS or decouple it first.

### What is the minimum storage requirement for a MySQL database instance in AWS RDS?

For General Purpose SSD storage (gp2 or gp3), the minimum allocated storage for an RDS for MySQL instance is **20 GiB**. You can increase it later or enable storage autoscaling.

### What is the primary reason for decoupling an RDS database from an Elastic Beanstalk environment?

Decoupling protects your data by giving the database its own lifecycle, so terminating, rebuilding or blue/green swapping the environment does not delete it. It also lets multiple environments connect to the same database, which is why AWS recommends a decoupled database for production.
