# Google Cloud Console (console.cloud.google.com)

The **Google Cloud Console** at <https://console.cloud.google.com> is the web interface for Google Cloud. Everything you can do with the `gcloud` CLI or the APIs (create VMs, buckets, databases, set IAM, check billing) you can also do here by clicking. It is the AWS Management Console of GCP.

## What you see when you open it

| Area | Where | What it does |
|---|---|---|
| **Navigation menu (☰)** | Top-left | Lists every product: Compute Engine, Cloud Storage, IAM & Admin, Billing... Pin the ones you use to the top. |
| **Resource / project selector** | Top bar, next to the logo | Switches between **organization, folders and projects**. Every page shows data for the project selected here. Most "where did my VM go?" moments are a wrong project. |
| **Search bar** | Top centre | Finds products, pages, docs and your resources by name. Fastest way to get anywhere. |
| **Cloud Shell (`>_`)** | Top-right | A free Linux terminal in the browser with `gcloud`, `kubectl`, `git` and 5 GB home disk, already signed in. |
| **Notifications (🔔)** | Top-right | Progress of long operations (VM creation, API enabling) and errors. |
| **Help, settings, account** | Top-right | Docs, console preferences (language, start page), and which Google account you are signed in with. |
| **Dashboard / Welcome page** | Home | Project info (name, **ID**, number), resources, billing estimate, API traffic, and quick links. |

## Key pages to know

| Page | Path in the menu | Use it to |
|---|---|---|
| **Manage resources** | IAM & Admin → Manage resources | Create/move/delete **folders and projects**, see the hierarchy |
| **IAM** | IAM & Admin → IAM | Grant roles to users, groups and service accounts |
| **Service accounts** | IAM & Admin → Service accounts | Identities for apps and VMs |
| **APIs & Services** | APIs & Services → Library / Enabled APIs | Turn services on per project; create API keys and OAuth clients |
| **Billing** | Billing | Link billing accounts, **Budgets & alerts**, Reports |
| **Compute Engine** | Compute Engine → VM instances | Create and manage VMs |
| **Cloud Storage** | Cloud Storage → Buckets | Object storage |
| **VPC network** | VPC network | Networks, subnets, firewall rules |
| **Logging / Monitoring** | Logging → Logs Explorer, Monitoring | Logs, metrics, alerts |
| **Marketplace** | Marketplace | Ready-made software and solutions |

## Benefits of using the Console

- **No setup.** Just a browser and your Google account.
- **Visual and guided.** Forms show every option with defaults and an estimated monthly price before you create a resource.
- **Learn the CLI from it.** Most create forms have an **Equivalent code / Equivalent command line** link that shows the `gcloud` command or REST request for what you just filled in.
- **Everything in one place.** Resources, IAM, logs, monitoring and billing for all your projects.
- **Cloud Shell built in.** Run commands without installing anything locally.
- **Mobile app.** The Google Cloud app (Android/iOS) shows incidents, billing and lets you start/stop VMs.

The console is great for learning and one-off tasks. For repeatable work (many environments, CI/CD) use `gcloud` scripts or Terraform, so changes are reviewable and reproducible.

## How to use it: a first walkthrough

1. Open <https://console.cloud.google.com> and sign in. If you have several Google accounts, check the avatar at top-right.
2. **Pick a project** in the project selector (or click **New project**). Note the **project ID**; commands and APIs use the ID, not the name.
3. **Enable an API**: search "Compute Engine API" → **Enable**. The first visit to a product page usually prompts you.
4. **Create a resource**: ☰ → Compute Engine → VM instances → **Create instance**. Pick a name, region/zone and machine type (`e2-micro` for free tier), then click **Equivalent code** to see the CLI version, and **Create**.
5. **Watch progress** in the 🔔 notifications.
6. **Open Cloud Shell** (`>_`) and run:

   ```bash
   gcloud config list
   gcloud compute instances list
   ```

7. **Clean up**: select the VM → **Delete**, or shut down the whole project from IAM & Admin → Settings.
8. **Set a budget** under Billing → Budgets & alerts so you are emailed before costs surprise you.

## Organizing your work: organization, folders, projects

The project selector also shows the **resource hierarchy**: organization → folders → projects. Folders let a company group projects by team or environment and apply permissions once. They need an organization (Google Workspace or Cloud Identity); a personal Gmail account sees **"No organization"** and only has projects. See [GCP folders and the resource hierarchy](./02-folders-and-resource-hierarchy.md) for what folders are, their benefits and how to create them.

## Useful tips

- **Pin products** in the navigation menu (hover → pin icon) to keep your daily services on top.
- Press **`/`** to jump to the search bar.
- Change the **default start page** and language from the settings (⚙) menu.
- Use **labels** on resources (e.g. `env=dev`, `team=payments`) to filter lists and billing reports.
- **Activity / Audit logs** (Logging → Logs Explorer, or the project dashboard's *Activity* tab) show who changed what.
- Cloud Shell sessions stop after inactivity and the VM is recycled, but your `$HOME` (5 GB) is kept.

## Console vs gcloud vs Terraform

| | Console | `gcloud` CLI | Terraform / IaC |
|---|---|---|---|
| Best for | Learning, exploring, one-off fixes | Scripts, quick automation | Repeatable infrastructure, teams |
| Repeatable | No | Yes (scripts) | Yes, with state and review |
| Learning curve | Lowest | Medium | Highest |

## Interview Questions

### What is the Google Cloud Console?

The web-based UI at console.cloud.google.com for creating and managing Google Cloud resources, IAM, billing and monitoring, equivalent to the AWS Management Console.

### What is Cloud Shell?

A free, browser-based Linux shell in the Console with `gcloud`, `kubectl` and other tools pre-installed and pre-authenticated, plus a 5 GB persistent home directory.

### Why might a resource you created not appear in the Console?

Usually because a different project (or account) is selected in the project selector. Resources are listed per project, and some pages also filter by region.

### When should you not use the Console?

For repeatable or production changes. Use `gcloud` scripts or Terraform so changes are version-controlled, reviewed and reproducible across environments.
