# AWS Amplify

AWS Amplify serves as a development platform that simplifies building full-stack applications by handling complex AWS service configurations.

The main components include:

- Frontend Development: Supports single-page applications and static sites, with easy deployment options

- Backend Development: Streamlines the addition of essential services like authentication, APIs, and storage through a command-line interface

- Deployment Process: Uses amplify push command to deploy changes, leveraging AWS CloudFormation behind the scenes

- Amplify Studio: Provides a visual interface for configurations and customizations, particularly helpful for beginners working with authentication and UI libraries

- Resource Management: Includes comprehensive cleanup options through the Amplify console to remove all associated resources and prevent unexpected charges

Introduction to AWS Amplify

- AWS Amplify simplifies the development of full stack applications by abstracting away the complexity of managing multiple AWS services and configurations for users who may not be familiar with the AWS ecosystem.

Creating an Amplify App

- You can create an Amplify App through the AWS console or the Amplify Command Line Interface (CLI).How can further learning resources benefit beginners in AWS?

- The app serves as a container for your code and configurations, making it easier to organize and deploy your application components.

- You can choose to host a web app or build an application directly from the console.

Frontend Development

- Frontend can involve single-page applications (like React) or static sites using HTML files.

- Amplify allows users to deploy frontend applications effortlessly, including options to drag and drop files.

Backend Development

- Adding backend components (e.g., authentication, APIs, storage) is streamlined through the CLI, allowing choices for each service needed in the application.

- Users can quickly set up an API by selecting REST or GraphQL options, specifying resource names, and configuring a Lambda function.

Deployment Process

- After configuring backend components locally, changes are pushed to the cloud using the amplify push command.

- This process utilizes AWS CloudFormation to handle resource management behind the scenes, without requiring users to understand the intricacies of CloudFormation.

Amplify Studio

- Amplify Studio offers a visual interface for additional configurations and is particularly useful for beginners, though it may appear overwhelming.

- Studio allows for extensive customization regarding authentication and user interface libraries.

Resource Management

- After experimentation, it is important to delete any resources created to avoid unexpected charges.

- Deleting the application from the Amplify console ensures that all related resources, including APIs and Lambda functions, are also removed

## Interview Questions

### What is AWS Amplify primarily used for?

AWS Amplify is used to build, deploy and host full-stack web and mobile applications. It provides Git-based hosting with CI/CD for the frontend and easy setup of backend features such as authentication (Cognito), data and APIs (AppSync or API Gateway), storage (S3) and functions (Lambda).

### Why might developers find AWS overwhelming when building applications?

AWS has more than 200 services, each with its own settings, IAM permissions and networking options. Wiring several of them together correctly (for example Cognito, API Gateway, Lambda and S3) takes a lot of cloud knowledge that many frontend and mobile developers do not have yet.

### What is AWS Amplify primarily designed for?

It is designed to help frontend and mobile developers ship full-stack applications quickly without becoming AWS experts. Amplify hides most of the infrastructure setup behind simple commands, code-first definitions and a console.

### How can you create a new app using AWS Amplify?

You can create one in the Amplify console by connecting a Git repository (GitHub, GitLab, Bitbucket or CodeCommit) or by deploying files manually without Git. You can also start from the command line: the legacy Gen 1 workflow uses the Amplify CLI (`amplify init`), while the current **Amplify Gen 2** workflow uses `npm create amplify@latest` and the `ampx` tooling.

### What are the two ways to create a new app in AWS Amplify?

You can create a new app either through the browser using the **Amplify console** or from your terminal using the Amplify command-line tooling. The console is easiest for connecting a repository or uploading a site, while the CLI suits developers who want to define and manage the backend from their project.

### What is the primary tool used for creating AWS Amplify applications in this tutorial?

The tutorial mainly uses the **Amplify CLI** (the Gen 1 `amplify` command), run in a terminal inside the project folder, together with the Amplify console for viewing and deleting the app. Note that new projects today are usually built with Amplify Gen 2, which uses TypeScript files and `npx ampx` instead of the Gen 1 CLI.

### Which integrated development environment (IDE) is mentioned for use with AWS Amplify?

**Visual Studio Code** is the editor typically used with Amplify, and `amplify init` even asks which editor to use as your default. Any editor works, though, because Amplify is driven by the CLI and your project files.

### What command is used to initialize a new Amplify project?

In the Gen 1 workflow, run **`amplify init`** in your project folder; it sets up the project, environment and an AWS CloudFormation stack for the backend. In Amplify Gen 2, you start with `npm create amplify@latest` instead.

### What authentication method can be used when setting up an Amplify project?

During `amplify init`, the CLI asks how to authenticate with your AWS account: using a named **AWS profile** or entering AWS access keys directly. Using a profile, ideally one backed by IAM Identity Center with short-term credentials, is the safer choice. This is separate from end-user sign-in for your app, which Amplify handles with Amazon Cognito.

### What is the purpose of using the Amplify CLI in AWS Amplify?

The Amplify CLI lets you create and manage your app's backend from the terminal. You initialize a project, add features such as auth, api, storage and function with `amplify add`, and deploy them with `amplify push` without writing CloudFormation yourself.

### How can you deploy the front end of your application using AWS Amplify?

You have a few options:

- Connect a Git repository so Amplify builds and deploys automatically on every push
- Deploy without Git by dragging and dropping a folder or .zip file in the Amplify console (or pointing to an S3 bucket)
- Use `amplify publish` from the Gen 1 CLI to build and deploy from your machine

### What is the required format for files when deploying to AWS Amplify via drag and drop?

Upload a **.zip file** (or a folder) containing your built static site, with `index.html` at the top level of the archive rather than inside an extra subfolder. For frameworks like React, that means zipping the build output folder's contents, not the source code.

### What is the significance of the file name when uploading to AWS Amplify?

Amplify serves `index.html` as the default entry page, so your main page must be named exactly **index.html** and sit at the root of the upload. If it is named differently or nested in a subfolder, visitors get an error or blank page instead of your site.

### What is a valid use case for AWS Amplify regarding static websites?

Hosting a static site such as a portfolio, documentation site, landing page or the build of a single-page app (React, Vue, Angular). Amplify serves it over HTTPS through a global CDN, supports custom domains, and can redeploy automatically whenever you push to Git.

### What components can be added to a backend application using AWS Amplify?

Common backend features include:

- **Authentication** with Amazon Cognito (sign-up, sign-in, MFA)
- APIs and data: GraphQL with AWS AppSync and DynamoDB, or REST with API Gateway and Lambda
- Storage with Amazon S3
- Functions with AWS Lambda
- Extras such as analytics, notifications and AI features

### What command is used to add an API in AWS Amplify?

In the Gen 1 CLI, run **`amplify add api`** and follow the prompts to pick the API type, name and backing function. In Gen 2, you define the API in code instead (for example in `amplify/data/resource.ts`).

### What are the two types of APIs you can choose from when adding an API in AWS Amplify?

You can choose **GraphQL**, which Amplify builds with AWS AppSync, or REST, which Amplify builds with Amazon API Gateway backed by Lambda functions.

### What is the runtime environment used for the first Lambda function in the tutorial?

The first Lambda function uses the **Node.js** runtime, which is the default choice in the Amplify CLI's function templates. Amplify also supports other runtimes such as Python, Java, Go and .NET.

### What command is used to push local changes to the cloud in AWS Amplify?

**`amplify push`** takes your locally configured backend and deploys it to AWS through CloudFormation. In Gen 2, you instead deploy by pushing to your connected Git branch, or use `npx ampx sandbox` for a personal development environment.

### What is the role of AWS Amplify in deploying Lambda functions?

Amplify packages your function code and generates the CloudFormation templates for the function, its IAM execution role, environment variables and any API Gateway connection. When you run `amplify push`, it deploys all of this for you so you never configure Lambda by hand.

### How can you check the progress of a Lambda function deployment in AWS Amplify?

The terminal shows live CloudFormation progress while `amplify push` runs, and `amplify status` lists which resources are created, updated or pending. You can also watch the stack events in the **CloudFormation console** or open the function in the Lambda console once it finishes.

### What is the purpose of the API Gateway in AWS Amplify?

When you add a REST API, Amplify creates an **Amazon API Gateway** endpoint that acts as the public front door for your backend. It receives HTTP requests from your app, routes them to the right Lambda function, and can enforce authorization and throttling.

### How does AWS Amplify simplify the development process for applications?

It replaces manual AWS setup with simple CLI prompts or code-first definitions and generates the infrastructure for you through CloudFormation (and AWS CDK in Gen 2). It also provides client libraries that connect your frontend to the backend, plus built-in hosting with CI/CD and preview environments.

### What should you do after using AWS Amplify to avoid unexpected charges?

Delete the app from the Amplify console (or run `amplify delete` from the CLI), which removes the hosting and backend stacks it created. Then double-check that no leftover resources are still running.

### What feature does AWS Amplify provide to assist with user interface design?

**Amplify UI** is a library of ready-made, customizable components (such as the Authenticator sign-in screen) for React and other frameworks. Gen 1 apps also have Amplify Studio, a visual interface for configuring the backend and building UI, though new Gen 2 projects rely mainly on the UI library and code.

### What is the purpose of AWS Amplify?

Its purpose is to make full-stack development on AWS easy: you can add a backend, connect your frontend to it and host the whole app with a few commands or clicks. It does this by abstracting away the setup of services like Cognito, API Gateway, Lambda, AppSync and S3.

### What should you check after deleting resources in AWS Amplify?

Confirm that the related **CloudFormation stacks** are gone and that nothing was left behind, such as S3 deployment buckets, Cognito user pools, Lambda functions, API Gateway APIs or IAM roles. A final look at the Billing console helps catch anything still incurring charges.

### What is the purpose of watching additional AWS videos on the channel?

Amplify is built on top of services like Lambda, API Gateway, Cognito, S3 and CloudFormation, so learning those individually helps you understand what Amplify creates. That deeper knowledge makes it easier to debug problems and customize your app beyond the defaults.

### How can further learning resources benefit beginners in AWS?

Resources such as AWS documentation, free AWS Skill Builder courses, workshops and hands-on labs build skills step by step. They help beginners understand core concepts, practice safely within free usage limits, and prepare for certifications.
