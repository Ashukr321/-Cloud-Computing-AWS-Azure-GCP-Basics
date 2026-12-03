# Create an AWS Account

Everything in these notes starts with an AWS account. Sign-up takes about 10 minutes and needs an email address, a phone number and a debit or credit card for identity verification.

## Before you start

Keep these ready:

- **An email address** that nobody else uses for AWS. It becomes the login of the account's *root user*.
- **A mobile phone** that can receive an SMS or voice call for verification.
- **A debit or credit card** that allows international/online payments. AWS places a small temporary authorization on it (for example about US$1, or ₹2 for Indian accounts) to check the card, then releases it.
- Your full address. In India, accounts with an Indian address are served by **AISPL** (Amazon Internet Services Pvt. Ltd.) and billed in INR.

## Step-by-step sign-up

1. Open <https://aws.amazon.com> and choose **Create an AWS Account** (top-right).
2. Enter your **root user email address** and an **AWS account name** (e.g. `yourname-learning`). You can rename the account later.
3. AWS emails you a **verification code**. Enter it to confirm the address.
4. Create a strong **root user password** (at least 8 characters; use a password manager).
5. **Choose a plan.** New accounts pick between the **Free plan** (no charges; you get sign-up credits and can use free-tier services until the credits run out or the plan period ends, after which you must upgrade) and the **Paid plan** (pay-as-you-go, with the same credits applied). The Free plan is the safe choice for learning.
6. **Contact information:** choose *Personal* (for learning) or *Business*, then fill in your name, phone number and address.
7. **Billing information:** enter your card details. This verifies your identity; on the Free plan you are not charged.
8. **Confirm your identity:** pick SMS or voice call, solve the security check, and enter the code AWS sends to your phone.
9. **Select a support plan:** choose **Basic support – Free**. Paid plans (Developer, Business, Enterprise) are not needed for learning.
10. Choose **Complete sign up**. Activation usually takes a few minutes (occasionally up to 24 hours); you'll get a confirmation email.
11. Go to the **AWS Management Console** (<https://console.aws.amazon.com>), choose **Root user**, and sign in with your email and password.

## Do these right after signing in

The root user can do *everything*, including closing the account, so lock it down before doing anything else:

1. **Turn on MFA for the root user.** Account menu (top-right) → **Security credentials** → **Assign MFA device**. Use an authenticator app or a passkey/security key.
2. **Create an everyday admin login** instead of using root. The recommended way is **IAM Identity Center** (create a user, give it the `AdministratorAccess` permission set, and sign in through the access-portal URL). A classic IAM user with console access is fine for a personal learning account. See the [IAM notes](../06_Security_and_Identity/iam.md).
3. **Never create access keys for the root user.** If you need the CLI, use the admin user (see [AWS CLI on Windows](./aws-cli-on-windows.md)).
4. **Set a budget alert.** Billing and Cost Management → **Budgets** → *Create budget* → use the *Zero spend* or *Monthly cost* template so AWS emails you before you spend money.
5. **Pick a Region** close to you in the top-right Region selector (e.g. `ap-south-1` Mumbai) and use it consistently. See [Regions and Availability Zones](./regions-and-availability-zones.md).

## Common problems

- **Card declined:** enable international/online transactions on the card, or try another card. Some prepaid cards and some debit cards are not accepted.
- **No verification call or SMS:** check the country code, try the other method (SMS vs. voice), or wait a few minutes and retry.
- **"Account not activated yet":** wait for the activation email; if it takes more than 24 hours, contact AWS Support from the sign-in page.
- **Forgot which email is root:** it's the one you signed up with; use *Forgot password* on the root sign-in page to reset.

## Cost safety for learners

- Stop or terminate EC2 instances, delete NAT gateways, load balancers, Elastic IPs and RDS databases when you're done; these bill by the hour.
- Check **Billing and Cost Management → Bills** once a week while learning.
- If you no longer need the account, delete resources first, then close it from **Account** settings.
