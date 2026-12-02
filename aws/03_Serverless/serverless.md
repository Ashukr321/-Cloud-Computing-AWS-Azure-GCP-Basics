# Serverless on AWS

## Interview Questions

### What is the significance of Amazon Prime Video's shift from a monolithic architecture?

In 2023 the Prime Video team moved its audio/video quality monitoring service from a distributed design (AWS Step Functions orchestrating Lambda functions, with S3 for intermediate data) back to a **monolith** running on Amazon ECS, cutting infrastructure cost by about 90%. The lesson is not that serverless is bad, but that architecture should fit the workload: high-volume, tightly coupled processing can be cheaper and simpler in one process than split across many paid service calls.

### What does 'serverless' mean in the context of cloud computing?

**Serverless** means you run code or use services without provisioning or managing servers yourself; the cloud provider handles capacity, patching, and scaling. Servers still exist, but you only deploy code (for example, AWS Lambda functions) and pay for what you actually use.

### What architectural shift did Amazon Prime Video make according to the video?

Prime Video moved its video-stream monitoring tool from serverless microservices (Step Functions + Lambda) to a single monolithic application on ECS. This removed the costly orchestration steps and S3 data transfers between components and reduced costs by roughly 90%.

### What is the role of a developer in a traditional server-based architecture compared to a serverless architecture?

In a traditional setup, developers (or ops teams) provision servers, install and patch the OS, configure scaling, and keep machines running alongside writing the application. With serverless, the developer mainly writes and deploys business logic and configures triggers and permissions, while the provider manages the underlying infrastructure.

### What are the benefits of using a serverless architecture compared to traditional architecture?

- No servers to provision, patch, or maintain.
- Automatic scaling up with traffic and down to zero when idle.
- Pay-per-use pricing instead of paying for idle capacity.
- Built-in high availability and faster time to market.

### What is a key benefit of using serverless architecture?

A key benefit is **automatic scaling** combined with pay-per-use billing: the platform handles any amount of traffic without you managing servers, and you pay nothing when the code is not running.

### How does serverless architecture impact pricing for applications?

Serverless shifts pricing from paying for always-on servers to paying only for actual usage, such as number of requests and compute time. This is usually much cheaper for low or spiky traffic, but at very high, steady volume it can become more expensive than reserved or containerized compute.

### What is the cost structure of serverless computing based on invocation?

With AWS Lambda you pay per request (about $0.20 per million invocations) plus compute duration, measured in GB-seconds based on allocated memory and run time, billed per millisecond. A monthly free tier covers 1 million requests and 400,000 GB-seconds, and there is no charge when functions are idle.

### How does serverless architecture handle code execution during user requests?

When a request or event arrives (for example, via API Gateway), the platform finds or starts an execution environment, runs your function with the event data, and returns the result. After finishing, the environment may be kept warm briefly for reuse and is eventually shut down if unused.

### What happens to serverless functions when the number of users increases?

The platform automatically creates more concurrent execution environments to handle the extra requests, so the function scales out without any manual work. Scaling is limited by account concurrency quotas (1,000 concurrent executions per Region by default, which can be raised).

### What is the significance of the 'sleep state' in serverless computing?

When a function is not being called, it effectively "sleeps": no environment is running and you are not billed for compute. The trade-off is that waking it up again may require a cold start, which adds latency to the first request.

### What is a notable limitation of serverless architecture?

A notable limitation is **cold start** latency, along with limits such as Lambda's 15-minute maximum execution time. Other drawbacks include vendor lock-in, harder local debugging, and potentially higher cost for constant high-volume workloads.

### Why might the speed of serverless architecture be a concern for developers?

Functions that have been idle may need a cold start, adding anywhere from tens of milliseconds to a few seconds before the code runs. For latency-sensitive applications like real-time APIs, this unpredictable delay can hurt user experience.

### What is a 'cold start' in serverless computing?

A **cold start** is the extra delay when the platform must create a new execution environment, download your code, and initialize the runtime before handling a request. It happens on the first invocation, after idle periods, or when scaling out; "warm" invocations reuse an existing environment and are faster.

### Why can cold starts be problematic for serverless applications?

Cold starts add unpredictable latency, which can slow down user-facing requests or cause timeouts in chained services. Mitigations include provisioned concurrency, Lambda SnapStart, smaller deployment packages, and choosing faster-starting runtimes.

### What is the main benefit of using serverless architecture?

The main benefit is that you focus on writing code while the provider handles servers, scaling, and availability, and you pay only for what you use. This reduces operational work and speeds up delivery.

### What is a common framework mentioned for managing deployments in serverless architecture?

The **Serverless Framework** is a popular tool for defining and deploying functions and their resources from a single config file. AWS alternatives include AWS SAM (Serverless Application Model) and the AWS CDK.

### What architectural shift did Amazon Prime Video make according to the content?

Prime Video replaced a serverless, microservices-based monitoring pipeline built on Step Functions and Lambda with a monolith running on ECS. The change eliminated expensive per-step orchestration and data-passing overhead and cut costs by about 90%.

### What is the general sentiment expressed about serverless architecture in the content?

The overall view is balanced: serverless is excellent for reducing operational work, scaling automatically, and saving money on variable workloads, but it is not a silver bullet. Cold starts, execution limits, and cost at high steady scale mean you should pick it where it fits, as the Prime Video case shows.

### What is the primary difference between serverless architecture and monolithic architecture?

A monolith packages all features into one application deployed and scaled as a single unit, usually on servers you manage. Serverless splits logic into small, independent functions that run on demand on provider-managed infrastructure and scale individually.

### Why might a developer choose serverless architecture over a monolithic approach?

A developer might choose serverless for unpredictable or spiky traffic, fast prototyping, event-driven tasks, or to avoid managing servers. It lets each function scale and deploy independently and costs nothing when idle.

### What is the primary difference between serverless and traditional server-based architectures?

In traditional architectures you provision and pay for servers that run continuously, whether busy or not. In serverless, the provider runs your code only when triggered, manages all infrastructure, and bills you per request and execution time.
