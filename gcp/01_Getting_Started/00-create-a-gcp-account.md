# Create a GCP Account

To use Google Cloud you need a **Google account** (any Gmail or Google Workspace address) and a **billing account** backed by a card. New customers get a **free trial with US$300 in credits for 90 days**, and you are not charged during the trial unless you upgrade to a paid account yourself.

## Before you start

- **A Google account.** Use a separate Gmail for learning if you like; it becomes the owner of everything you create.
- **A debit or credit card** that allows international/online payments (or a bank account, in some countries). Google may place a small temporary authorization to verify it. Prepaid/virtual cards are often refused.
- **A phone number** for verification.
- In India, the account is billed in INR, and card payments may need an e-mandate (auto-pay) approval from your bank.

## Step-by-step sign-up

1. Open <https://cloud.google.com> and choose **Get started for free** (or **Start free**).
2. Sign in with your Google account.
3. **Choose your country** and accept the Terms of Service.
4. **Account type:** pick *Individual* for learning or *Business* for a company.
5. Enter your **name, address and payment method**. This verifies your identity; the free trial does not charge the card.
6. Choose **Start my free trial**. You land in the **Google Cloud Console** (<https://console.cloud.google.com>), with a first project (usually *My First Project*) already created and linked to your new billing account.

## Do these right after signing in

1. **Turn on 2-Step Verification** for your Google account (<https://myaccount.google.com/security>). This account controls your cloud, so protect it like a root login.
2. **Create a project for your work.** Project selector (top bar) → **New project** → give it a name. The **project ID** must be globally unique and cannot be changed later.
3. **Set a budget alert.** Navigation menu → **Billing** → **Budgets & alerts** → *Create budget* (for example ₹500 or US$5) with alerts at 50%, 90% and 100%. Alerts only email you; they do not stop spending.
4. **Enable APIs only when you need them.** Each service (Compute Engine, Cloud Run...) must be enabled per project from **APIs & Services**; the console prompts you the first time.
5. **Install the `gcloud` CLI** (optional). Download the Google Cloud SDK installer for Windows, then run:

   ```powershell
   gcloud init
   ```

   It signs you in through the browser and lets you pick a default project, region and zone (e.g. `asia-south1` and `asia-south1-a`).

## Free trial vs Always Free

| | Free trial | Always Free |
|---|---|---|
| What | US$300 credit for any service | Small monthly limits on selected services |
| How long | 90 days or until the credit runs out | No end date |
| Examples | GKE, bigger VMs, Cloud SQL | One `e2-micro` VM in some US regions, 5 GB Cloud Storage (US regions), BigQuery free queries |

When the trial ends, your resources are **stopped, not charged**. You have a short grace period to upgrade to a paid account (Billing → **Activate full account**) before they are deleted. Always Free limits keep applying after you upgrade. Check <https://cloud.google.com/free> for current limits, as they change.

## Common problems

- **Card declined:** enable international/online transactions, try another card, or try a credit card instead of debit.
- **"You are not eligible for the free trial":** the trial is for new customers only, one per person/card.
- **"Billing account not linked":** go to **Billing → Account management** and link the project to your billing account.
- **API not enabled errors:** open **APIs & Services → Library** and enable the API in the right project.

## Cost safety for learners

- Stop or delete VMs, load balancers, static IPs and Cloud SQL instances when you are done; they bill while they exist.
- The quickest clean-up is to **shut down the whole project** (IAM & Admin → Settings → *Shut down*). Everything in it stops billing, and it can be restored within 30 days.
- Check **Billing → Reports** weekly while learning.

## Interview Questions

### What do you need to create a Google Cloud account?

A Google account, a payment method for the billing account, and a phone number for verification. New customers get US$300 of free credit for 90 days.

### What is the difference between a billing account and a project?

A billing account holds the payment method and pays for usage. A project holds the resources. One billing account can pay for many projects, and each project is linked to at most one billing account at a time.

### What happens when the GCP free trial ends?

If you have not upgraded, your resources are stopped and you are not charged. You can upgrade to a paid account during a grace period to keep them; otherwise they are deleted.
