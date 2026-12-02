# Amazon Cognito

Introduction to Amazon Cognito

- Amazon Cognito is a powerful AWS service offering authentication (auth) and authorization (authz) features.

- It allows adding functionalities like user registration, sign-in, and access control to applications.

Authentication vs. Authorization

- Authentication identifies who a person is (e.g., login forms, facial recognition).

- Authorization defines what access rights a user has, such as to certain web pages or AWS services.

Features of Amazon Cognito

- Cognito can manage up to 40 million users, is cost-effective, and fully managed by AWS.

- It supports protocols such as OAuth 2.0, OpenID Connect (OIDC), and legacy SAML for authentication and authorization.

- It simplifies user management by handling registration, password resets, multi-factor authentication, and securing APIs from unauthorized access.

- Provides temporary access to AWS resources without needing to build your own authentication solution.

Core Concepts: User Pools and Identity Pools

- User Pools: Manage user directories, allowing for user registration and authentication.

- Identity Pools: Provide short-term AWS access to authenticated users and support guest roles.

User Pools

- User pools store user information and facilitate user sign-up via social sign-on or through Cognito directly.

- Includes a hosted UI for easy interaction and management of users, with options for redirecting post-authentication.

- Supports OAuth flows and triggers for custom code execution at various authentication stages.

Identity Pools

- Allow integration with various identity providers and enable guest access.

- Role assignment can be based on user credentials or IAM policies.

- Token attributes can dynamically assign user roles based on claims.

## Interview Questions

### What is the primary function of Amazon Cognito?

Amazon Cognito is a managed service that adds **authentication and authorization** to web and mobile apps. It handles user sign-up, sign-in, and tokens, and can also hand out temporary AWS credentials so users can access AWS resources directly.

### How many users can Amazon Cognito support out of the box?

A Cognito user pool supports up to 40 million users by default, and this quota can be raised by contacting AWS. In practice it scales to large consumer apps without you managing any user database.

### What is the primary difference between authentication and authorization?

**Authentication** verifies who a user is, for example by checking a username and password or a face scan. Authorization decides what that verified user is allowed to do, such as which pages, APIs, or AWS services they can access.

### How does Amazon Cognito simplify user management in applications?

Cognito provides ready-made features like sign-up, sign-in, email/phone verification, password reset, MFA, and social login, so you don't have to build and secure them yourself. AWS runs and scales the user directory, and you integrate it through SDKs, the hosted UI, or standard OAuth 2.0/OIDC endpoints.

### What are the two main components of Amazon Cognito?

- **User pools**: a user directory that handles sign-up and sign-in and issues JWT tokens.
- Identity pools: exchange identities (from a user pool, social provider, SAML, or guest access) for temporary AWS credentials.

### How does Amazon Cognito enhance API security?

Cognito issues signed JWT tokens (ID and access tokens) after sign-in, and APIs only accept requests carrying a valid token. For example, an API Gateway Cognito authorizer rejects requests without a valid token, and OAuth scopes in access tokens can limit which operations a client may call.

### What is the primary purpose of user pools in Amazon Cognito?

A **user pool** is a managed user directory that lets users register and sign in to your app, either directly or through external identity providers. After successful login, it issues ID, access, and refresh tokens your app uses to identify the user.

### What protocol does Amazon Cognito user pools primarily support for user authentication?

User pools are built around **OAuth 2.0 and OpenID Connect (OIDC)**, issuing standard JWT tokens. They can also federate with external identity providers using SAML 2.0 or OIDC, and SAML is still widely used for enterprise single sign-on rather than being purely legacy.

### What are the two options for user registration in Amazon Cognito?

Users can register directly in the Cognito user pool with a username/email and password (self sign-up or admin-created). Alternatively, they can sign in through a federated identity provider such as Google, Facebook, Apple, Amazon, or a SAML/OIDC provider, and Cognito creates a user profile for them.

### What is the benefit of integrating social sign-on providers with Amazon Cognito?

Users can log in with accounts they already have, such as Google or Facebook, which reduces friction and the need to remember another password. Cognito normalizes these logins into the same user pool tokens, so your app handles all users the same way.

### What is the primary function of user pools in Amazon Cognito?

User pools manage your application's users: storing profiles, handling registration and login, enforcing password and MFA policies, and issuing JWT tokens. They answer the authentication question of "who is this user?".

### How do identity pools differ from user pools in Amazon Cognito?

User pools authenticate users and issue JWT tokens for your app and APIs. **Identity pools** take a token from a user pool or another identity provider (or allow guest access) and exchange it for temporary AWS credentials tied to an IAM role, so users can call AWS services like S3 or DynamoDB directly.

### What is the purpose of tagging users in a user pool?

Labeling users, typically by adding them to **groups** or setting custom attributes like "admin" or "premium", lets you control what they can do. These values appear as claims in the user's tokens (for example, `cognito:groups`), so your app or an identity pool can use them to grant different permissions or IAM roles.

### How does the identity pool use attributes from the user pool?

The identity pool reads claims from the user pool token, such as group membership or custom attributes, and uses rules or token-based role mapping to pick which IAM role to assign. It can also map attributes to principal tags for attribute-based access control (ABAC) in IAM policies.

### What is a user pool in Amazon Cognito?

A user pool is a serverless user directory in Cognito that stores user accounts and handles sign-up, sign-in, and account recovery. It issues ID, access, and refresh tokens after authentication and can federate with social or enterprise identity providers.

### What is the purpose of the hosted UI in Amazon Cognito?

The **hosted UI** (now called managed login) gives you ready-made, AWS-hosted sign-up and sign-in pages, so you don't have to build your own login screens. It supports social and SAML login and redirects users back to your app's callback URL with an authorization code or tokens.

### What are the two types of user entries in an Amazon Cognito user pool when using an external identity provider like Google?

- Native users who signed up directly in the user pool with a username and password.
- **Federated (external provider) users**, created automatically the first time someone signs in with Google, shown with the status EXTERNAL_PROVIDER.

You can also link a federated user to an existing native user so both logins map to one profile.

### What does the automatically generated username for a user created through Google in Cognito look like?

It combines the provider name with the user's unique ID from that provider, for example `google_112233445566778899000`. Cognito generates this so each federated user has a unique username in the pool.

### What is the role of Amazon Cognito in application integration with user pools?

Cognito acts as the identity provider for your app: the app sends users to Cognito (via the hosted UI, SDK, or API) to sign in, and Cognito returns tokens. The app and its backend then use these tokens to identify the user and authorize requests.

### How can tokens from Amazon Cognito be verified in an application?

Tokens are JWTs signed by Cognito, so your app verifies the signature using the user pool's public keys from its JWKS endpoint (`https://cognito-idp.<region>.amazonaws.com/<userPoolId>/.well-known/jwks.json`). It should also check the expiry, issuer, audience/client ID, and token use; libraries like `aws-jwt-verify` handle this for you.

### How does API Gateway integrate with user pools in AWS?

You attach a Cognito user pool authorizer to an API Gateway REST API (or a JWT authorizer to an HTTP API). Clients send the Cognito token in the Authorization header, and API Gateway validates it before passing the request to the backend, rejecting invalid or missing tokens with a 401.

### What is AWS Amplify and how does it relate to user authentication?

**AWS Amplify** is a set of tools and libraries for building full-stack web and mobile apps on AWS. Its Auth features use Cognito under the hood, so you can add sign-up, sign-in, MFA, and social login with a few lines of code or prebuilt UI components.

### What is AWS Amplify and how does it relate to API Gateway?

AWS Amplify is a framework and set of client libraries for building apps on AWS. Its API library can call REST endpoints behind API Gateway and automatically attach the signed-in user's Cognito tokens or IAM credentials, making authenticated API calls straightforward.

### What is AWS Amplify and how does it assist in application integration with user pools?

AWS Amplify is a toolkit for front-end and mobile developers that simplifies connecting apps to AWS services. For user pools, it can create the Cognito resources and provides client libraries and UI components that handle the login flow, token storage, and automatic token refresh.

### What are Cognito triggers and how can they be utilized in AWS applications?

**Cognito triggers** are Lambda functions that Cognito calls at specific points in user pool flows, such as pre sign-up, post confirmation, pre token generation, or custom authentication challenges. They let you add custom logic, like validating sign-ups, saving new users to a database, adding custom claims to tokens, or sending custom messages.

### What are triggers in Amazon Cognito User Pools?

Triggers are hooks that invoke your own Lambda functions during user pool events like sign-up, sign-in, confirmation, token creation, and user migration. They let you customize or extend Cognito's default behavior without building your own auth system.

### What is the purpose of enabling access to unauthenticated identities in an AWS Identity Pool?

It allows guest users who haven't signed in to get temporary, limited AWS credentials through an unauthenticated IAM role. This is useful for features like letting visitors view public content or upload analytics before logging in, as long as the guest role has tightly restricted permissions.

### How does role assignment work in AWS Identity Pools?

Each identity pool has a default authenticated role and an optional unauthenticated (guest) role. You can override the default for authenticated users with **rule-based** mapping (match claims to roles) or token-based mapping (use roles specified in the token), and Cognito returns temporary credentials for the chosen IAM role.

### What is the purpose of role assignment in AWS Identity Pools?

Role assignment decides which IAM role, and therefore which AWS permissions, a user receives. This lets you give different users different access, for example admins full access to an S3 bucket while regular users only read their own files.

### How does token-based role assignment work in AWS Cognito?

With **token-based** role assignment, the identity pool uses the `cognito:preferred_role` and `cognito:roles` claims in the user pool token, which come from the IAM roles attached to the user's Cognito groups. The user gets the role of their highest-precedence group, and you can choose to fall back to the default authenticated role or deny access if no role is found.
