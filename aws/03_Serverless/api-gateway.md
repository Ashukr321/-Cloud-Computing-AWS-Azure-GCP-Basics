# Amazon API Gateway

AWS API Gateway offers several key features:

- Support for multiple API types, including WebSocket (stateful) and HTTP/REST (stateless) APIs, along with flexible authentication options

- API versioning capabilities and performance monitoring through Amazon CloudWatch

- Traffic management functionality and integration with AWS security services to protect your APIs

- Cost-effective pricing structure where you only pay for actual API usage, with no upfront costs

- Low latency performance through Amazon's global network infrastructure

The service enables developers to create, publish, and maintain APIs that can access various AWS services or other web services, particularly RESTful APIs

Introduction to AWS and APIs

- Amazon Web Services (AWS) is the world's largest cloud service provider, offering over 175 services for different types of customers, including startups, enterprises, and government agencies.

- An API, or Application Programming Interface, is a software intermediary that enables two applications to communicate, making processes like online bookings efficient.

AWS API Gateway

- AWS API Gateway is a service for creating, publishing, maintaining, monitoring, and securing various APIs at any scale.

- It allows developers to create APIs accessing AWS services or other web services, including RESTful APIs which follow the principles of Representational State Transfer (REST).

Features of AWS API Gateway

- Supports both WebSocket (stateful) and HTTP/REST (stateless) APIs, providing flexible authentication mechanisms.

- Offers functionality for API versioning, performance monitoring through Amazon CloudWatch, and traffic management.

- Provides cost-effective pricing and integration with AWS security services to protect APIs.

Benefits of AWS API Gateway

- Facilitates efficient API development with features such as simultaneous versioning and a pricing model based on usage.

- Ensures low latency by utilizing Amazon’s global network and allows easy monitoring of performance metrics.

Types of APIs

- Discusses three kinds of APIs: REST APIs (stateless), WebSocket APIs (stateful), and HTTP APIs (lightweight and cost-effective).

Key Terms and Concepts

- Definitions of key terms such as API development, API endpoints, API keys, stages, mapping templates, and methods to understand API functionalities.

AWS API Gateway Pricing

- Users pay only for API calls and data transfers with no upfront fees. Free tier services are also provided for new users.

Hands-On Demonstration: Creating a REST API Using AWS API Gateway

- Step-by-step instructions to create a Lambda function and connect it with AWS API Gateway to create a REST API.

- Demonstration of creating another Lambda function and adding new methods, including mock integrations for independent API developmen

## Interview Questions

### What is AWS?

**Amazon Web Services (AWS)** is Amazon's cloud computing platform, offering on-demand compute, storage, databases, networking, AI and many other services with pay-as-you-go pricing. It is the largest cloud provider and now offers more than 200 services (the "175" figure is outdated) to startups, enterprises and governments.

### What does API stand for and what is its purpose?

API stands for **Application Programming Interface**. It is a defined contract that lets one piece of software request data or actions from another without knowing how it works inside, for example a travel site calling an airline's system to check seats and make a booking.

### What is the primary function of the AWS API Gateway?

**Amazon API Gateway** is a fully managed "front door" for creating, publishing, securing, monitoring and maintaining APIs at any scale. It receives client requests and routes them to backends such as Lambda functions, HTTP endpoints or other AWS services.

### What does REST stand for in the context of APIs, and what is its significance?

REST stands for **Representational State Transfer**. It is an architectural style where resources are identified by URLs and accessed with standard HTTP methods (GET, POST, PUT, DELETE), and each request is stateless. This makes REST APIs simple, scalable, cacheable and easy for almost any client to use.

### What does REST stand for in the context of AWS API Gateway?

It also stands for Representational State Transfer here. In API Gateway, a **REST API** is one of the API types you can create: a collection of resources and HTTP methods with the richest feature set, such as API keys, usage plans, caching and request validation.

### What are some key features of AWS API Gateway?

- Support for REST, HTTP and WebSocket APIs
- Authorization with IAM, Amazon Cognito, Lambda authorizers or JWT
- Throttling, API keys and usage plans
- Stages and versioning, with custom domain names
- Response caching (REST APIs) and AWS WAF integration
- Monitoring with CloudWatch metrics and logs and AWS X-Ray tracing

### What pricing model does the Amazon API Gateway use for API requests?

It uses **pay-per-use** pricing with no upfront fees or minimums. REST and HTTP APIs are billed per million requests (HTTP APIs are cheaper), WebSocket APIs per million messages plus connection minutes, and you also pay for data transfer and any optional cache.

### How does Amazon API Gateway help manage traffic spikes?

API Gateway scales automatically and uses **throttling** to protect your backend: there is an account-level limit per Region (by default 10,000 requests per second with a 5,000 burst), and you can set lower limits per stage, method or usage plan. Requests over the limit get a 429 "Too Many Requests" response, and REST API caching further reduces load on the backend.

### What are the primary benefits of using an API Gateway?

It gives clients a single, secure entry point to your backend services without you managing any servers. You get built-in authentication, throttling, monitoring, versioning and automatic scaling, pay only for what you use, and can reduce latency with edge-optimized endpoints.

### Who are the two main types of developers that utilize an API Gateway?

- **API developers**, who create, configure and deploy APIs in API Gateway
- App developers, who build applications that call those APIs (sometimes using API keys issued by the API developer)

### What is a REST API in the context of AWS API Gateway?

A REST API is a set of resources (URL paths) and methods (GET, POST and so on) that are integrated with backends such as Lambda, HTTP endpoints or AWS services and deployed to stages. Compared with the lighter, cheaper **HTTP API**, it offers more features such as API keys, usage plans, caching, request validation and mapping templates.

### What distinguishes a WebSocket API from a REST API in AWS API Gateway?

A **WebSocket API** keeps a persistent, two-way connection open, so the server can push messages to clients at any time, which suits chat apps, live dashboards and games. It routes messages using routes like `$connect`, `$disconnect` and `$default`, while a REST API handles separate, stateless request-response calls.

### What is an API stage in AWS API Gateway?

A **stage** is a named deployment of your API, such as `dev`, `test` or `prod`, with its own invoke URL. Each stage can have its own settings such as throttling, logging, caching and stage variables, and changes only go live after you deploy them to a stage.

### What is a mapping template in AWS API Gateway?

A **mapping template** is a script written in Velocity Template Language (VTL) that transforms the request or response body between the format the client uses and the format the backend expects. It is used with non-proxy integrations in REST APIs, for example to reshape JSON or add fields.

### What are the key components included in the AWS API Gateway free tier?

On the classic 12-month free tier, you get each month: 1 million REST API calls, 1 million HTTP API calls, 1 million WebSocket messages and 750,000 WebSocket connection minutes. Note that AWS accounts created after July 15, 2025 use the newer credit-based Free Tier instead, where usage is covered by free credits.

### What factors determine the charges after the AWS API Gateway free tier ends?

- The API type (REST costs more per request than HTTP)
- The number of requests, or messages and connection minutes for WebSocket
- Data transferred out of AWS
- Optional cache size, billed per hour
- The Region, with lower per-request prices at higher volume tiers

### What is the first step to create a REST API using AWS Lambda?

First create the **Lambda function** that will act as the backend and return the response. Then create the REST API in API Gateway and connect a method to that function as its integration.

### What does AWS Lambda do in terms of resource management?

**AWS Lambda** is serverless: AWS provisions, scales, patches and manages the servers for you, running your code only when an event triggers it. You only choose settings such as memory (CPU scales with it) and timeout, and you pay for the number of requests and the compute time used.

### What is the first step to create a Lambda function in AWS?

Open the Lambda console and choose **Create function**. Then select "Author from scratch", give it a name, pick a runtime (such as Python or Node.js) and an execution role, and create it.

### How do you define a successful response in a mock integration?

Set the method's integration type to **Mock** and add an integration request mapping template that returns `{"statusCode": 200}`. Then set up a 200 method response and an integration response whose mapping template contains the body you want to return, such as a sample JSON object.

### What is the purpose of testing a Lambda function in AWS API Gateway?

The console's **Test** feature calls your method directly, without deploying, and shows the request, response, headers, latency and execution logs. This confirms the integration with Lambda and any mappings work correctly before you expose the API to clients.

### How can you simulate a GET request to test your Lambda function in API Gateway?

In the API Gateway console, select the GET method, open the **Test** tab, optionally add query strings or headers, and choose Test. After deploying to a stage, you can also call the invoke URL from a browser, Postman or `curl https://<api-id>.execute-api.<region>.amazonaws.com/<stage>/<resource>`.

### What are the steps to install curl on a Windows operating system?

Windows 10 (version 1803 or later) and Windows 11 already include curl, so first run `curl.exe --version` to check. If it is missing:

- Install it with `winget install cURL.cURL`, or download the Windows build from curl.se
- If downloaded manually, extract it and add its `bin` folder to the PATH environment variable
- Open a new terminal and run `curl.exe --version` to confirm

In Windows PowerShell 5.1, `curl` is an alias for `Invoke-WebRequest`, so type **curl.exe** to use the real tool.

### How do you create a REST API using AWS API Gateway and Lambda?

1. Create a Lambda function with the backend logic.
2. In the API Gateway console, create a REST API.
3. Add a resource (path) and a method such as GET.
4. Set the integration type to Lambda function (often as a **Lambda proxy integration**) and select your function.
5. Test the method, deploy the API to a stage, and call its invoke URL.

### What is the purpose of creating a mock integration in AWS API Gateway?

A **mock integration** returns a fixed response directly from API Gateway without calling any backend. It lets frontend teams build and test against the API before the real backend exists, and it is also handy for quick testing or simple responses such as CORS preflight (OPTIONS) requests.
