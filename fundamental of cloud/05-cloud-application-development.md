# Cloud Application Development

Cloud providers offer complete environments for writing, testing, deploying and running applications.

## Service Creation Environments

A **service creation environment** is the set of tools and managed platforms used to build a cloud-based application and expose it as a service. It usually includes:

- **Runtime platform**: where the code runs, such as a PaaS, a container service or serverless functions.
- **SDKs and APIs**: libraries that let code call cloud services (storage, queues, databases) in languages like Python, Java, JavaScript, Go and C#.
- **CLI and IDE tooling**: command-line tools and editor extensions to create, deploy and debug resources.
- **CI/CD and IaC**: pipelines and templates that make deployments repeatable.
- **Observability**: built-in logs, metrics and traces.

The trend is from managing servers (IaaS) toward managed runtimes (PaaS) and serverless, where the provider handles patching, scaling and capacity.

## Development Environments on AWS

- **AWS Elastic Beanstalk**: upload code (Java, .NET, Node.js, Python, PHP, Ruby, Go or Docker) and Beanstalk provisions EC2 instances, load balancing, auto scaling and health monitoring. You keep access to the underlying resources.
- **AWS Lambda**: run functions in response to events (HTTP via API Gateway, S3 uploads, queue messages). You pay per request and compute time.
- **AWS App Runner and ECS/Fargate**: run containers without managing servers.
- **AWS CDK**: define infrastructure in TypeScript, Python, Java, C# or Go, which synthesises to CloudFormation.
- **AWS SAM**: a simplified template format and CLI for serverless apps, including local testing with `sam local`.
- **AWS CloudShell**: a browser-based shell, already authenticated, with the AWS CLI preinstalled.
- **IDE toolkits**: AWS Toolkit for VS Code and JetBrains.

Note: **AWS Cloud9 is no longer available to new customers** (since July 2024). Existing users can keep using it, but new projects should use CloudShell, a local IDE with the AWS Toolkit, or a remote development setup.

## Development Environments on Azure

- **Azure App Service**: managed hosting for web apps and APIs in .NET, Java, Node.js, Python and PHP, or custom containers. Supports deployment slots for staging and swap.
- **Azure Functions**: event-driven serverless functions with triggers and bindings for HTTP, queues, timers and databases.
- **Azure Container Apps**: serverless containers built on Kubernetes, good for microservices.
- **Azure CLI (`az`)**: manage any Azure resource from the terminal.
- **Azure Developer CLI (`azd`)**: project-level commands such as `azd up` that provision infrastructure (Bicep or Terraform) and deploy code in one step from templates.
- **VS Code extensions**: Azure Tools pack for App Service, Functions, storage and databases; GitHub Copilot integration.

## Development Environments on Google Cloud

- **App Engine**: Google's original PaaS.
  - *Standard environment*: runs in sandboxes for specific language versions, scales to zero, starts fast, cheap for low traffic.
  - *Flexible environment*: runs your app in Docker containers on Compute Engine VMs, supports any runtime, but does not scale to zero.
- **Cloud Run**: run any container over HTTP or as jobs, fully managed, scales to zero, pay per use. Often the default choice for new apps.
- **Cloud Run functions** (formerly Cloud Functions): event-driven functions, now built on Cloud Run infrastructure.
- **Cloud Shell**: browser terminal with `gcloud` preinstalled and a built-in Cloud Shell Editor.
- **Cloud Code**: extensions for VS Code and JetBrains IDEs for Kubernetes and Cloud Run development.

## Walkthrough: Deploying a Simple Web App

The steps are similar on every PaaS:

1. **Write the app** locally, for example a small Python Flask or Node.js Express app that returns "Hello".
2. **Declare dependencies** in `requirements.txt` or `package.json`, and make the app read its port from an environment variable.
3. **Install and log in to the CLI** (`aws`/`eb`, `az`/`azd`, or `gcloud`).
4. **Create the target**: a Beanstalk environment, an App Service plan and web app, or a Cloud Run service.
5. **Deploy**: for example `eb deploy`, `az webapp up` or `gcloud run deploy --source .`. The platform builds the code, provisions resources and returns a public URL.
6. **Configure**: set environment variables and secrets (use the provider's secret manager, not code), scaling limits and a custom domain with HTTPS.
7. **Monitor**: check logs and metrics in CloudWatch, Azure Monitor or Cloud Logging.
8. **Automate** deployments with a CI/CD pipeline, and delete test resources when done.

## Comparing PaaS Options

| Service | Provider | Unit of deployment | Scales to zero | Best for |
|---|---|---|---|---|
| Elastic Beanstalk | AWS | Code bundle or container | No | Traditional web apps needing EC2 control |
| AWS Lambda | AWS | Function | Yes | Event-driven, short tasks |
| App Runner | AWS | Container or source | No (pauses, minimal charge) | Simple containerised web apps |
| App Service | Azure | Code or container | No | Web apps and APIs, especially .NET |
| Azure Functions | Azure | Function | Yes (Consumption / Flex plans) | Event-driven integrations |
| Azure Container Apps | Azure | Container | Yes | Microservices |
| App Engine Standard | Google | Code | Yes | Low-traffic web apps in supported runtimes |
| App Engine Flexible | Google | Container | No | Custom runtimes needing VMs |
| Cloud Run | Google | Container | Yes | Most new web services and APIs |

## Interview Questions

### What is a service creation environment in cloud computing?

It is the combination of runtimes, SDKs, CLIs, IDE tooling, CI/CD and monitoring used to build and deploy a cloud application as a service. It lets developers focus on code while the platform handles infrastructure.

### What does Elastic Beanstalk do for a developer?

You upload application code and Beanstalk automatically provisions EC2 instances, a load balancer, auto scaling and health monitoring. You still have access to and control over those underlying resources.

### Is AWS Cloud9 still a good choice for new projects?

No. AWS closed Cloud9 to new customers in July 2024. New projects should use AWS CloudShell, or a local IDE such as VS Code with the AWS Toolkit.

### What is the difference between App Engine standard and flexible environments?

Standard runs in sandboxed language runtimes, starts quickly and can scale to zero. Flexible runs Docker containers on VMs, supports any runtime, but always keeps at least one instance running.

### When would you choose Cloud Run over App Engine?

When you want to deploy any container, scale to zero and pay per request with minimal configuration. Cloud Run is Google's recommended default for most new HTTP services.

### What is the difference between PaaS and serverless functions?

PaaS hosts a whole application that usually runs continuously. Serverless functions run small pieces of code only when triggered by events, scale automatically and are billed per execution.

### Where should application secrets be stored when deploying to the cloud?

In a managed secret store such as AWS Secrets Manager, Azure Key Vault or Google Secret Manager, injected at runtime. Never hard-code them or commit them to source control.

### What does "scale to zero" mean and why does it matter?

The platform stops all instances when there is no traffic, so you pay nothing while idle. The trade-off is a cold start delay on the first request.
