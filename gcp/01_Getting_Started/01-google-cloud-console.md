# Google Cloud Console (console.cloud.google.com)

The **Google Cloud Console** at <https://console.cloud.google.com> is the web interface for Google Cloud. Everything you can do with the `gcloud` CLI or the APIs (create VMs, buckets, databases, set IAM, check billing) you can also do here by clicking. It is the AWS Management Console of GCP.

## The Console UI: the layout of the screen

Every Console page has the same frame, so once you know it you can find your way around any service. A simplified sketch:

```text
+---------------------------------------------------------------------------+
| (1) =  Google Cloud  [my-project v]  [Search (/) ......]  >_  !  ?  :  @  |
+----------------+----------------------------------------------------------+
| (2) Compute    | (3) VM instances   [+ CREATE INSTANCE] [REFRESH] [> # x] |
|     Engine     | -------------------------------------------------------- |
| > VM instances | (4) [INSTANCES] [OBSERVABILITY] [INSTANCE SCHEDULES]     |
|   Instance     | -------------------------------------------------------- |
|   templates    | (5) Filter: Enter property name or value                 |
|   Disks        | (6) [ ] Status  Name     Zone           External IP      |
|   Snapshots    |     [ ]  OK     web-1    asia-south1-a  34.93.x.x   :    |
|   Images       |     [ ]  STOP   test-vm  asia-south1-b  -           :    |
|   ...          |                                                          |
+----------------+----------------------------------------------------------+
```

Key to the symbols: `=` navigation menu (☰), `v` project picker, `>_` Cloud Shell, `!` notifications (bell), `?` help, `:` settings and more, `@` your account. In the action bar `>` start, `#` stop, `x` delete; `:` at the end of a row opens quick actions.

1. **Top bar**: always visible, the same on every page (see the table below).
2. **Service side menu**: the sub-pages of the product you are in. For Compute Engine: *VM instances, Instance templates, Disks, Snapshots, Images*... It changes when you switch products from ☰.
3. **Page header and action bar**: the page title plus buttons that act on it: **CREATE**, **REFRESH**, and actions like *Start, Stop, Reset, Delete* that become active when you tick a row.
4. **Tabs**: split one page into views of the same thing (explained in the next section).
5. **Filter bar**: type a property (`name:web`, `zone:asia-south1-a`, `labels.env:dev`) to narrow the list.
6. **Resource list**: one row per resource. Click the **name** to open its details page; use the **⋮** at the end of a row for quick actions (SSH, edit, delete); use the column picker (▥) to show more columns.

Click a resource name and you get a **details page**: a header with actions (**EDIT**, **DELETE**, **SSH**...), then tabs, then the settings shown in sections. Click **EDIT** to change them, then **SAVE** at the bottom.

When creating something, the **create form** opens with a **summary panel** on the right that shows the **estimated monthly cost**, and an **EQUIVALENT CODE** button that shows the same request as `gcloud`, REST or Terraform.

### The top bar, item by item

| Area | Where | What it does |
|---|---|---|
| **Navigation menu (☰)** | Top-left | Lists every product: Compute Engine, Cloud Storage, IAM & Admin, Billing... Pin the ones you use to the top. |
| **Resource / project selector** | Top bar, next to the logo | Switches between **organization, folders and projects**. Every page shows data for the project selected here. Most "where did my VM go?" moments are a wrong project. |
| **Search bar** | Top centre | Finds products, pages, docs and your resources by name. Fastest way to get anywhere. |
| **Cloud Shell (`>_`)** | Top-right | A free Linux terminal in the browser with `gcloud`, `kubectl`, `git` and 5 GB home disk, already signed in. |
| **Notifications (🔔)** | Top-right | Progress of long operations (VM creation, API enabling) and errors. |
| **Help, settings, account** | Top-right | Docs, console preferences (language, start page), and which Google account you are signed in with. |
| **Dashboard / Welcome page** | Home | Project info (name, **ID**, number), resources, billing estimate, API traffic, and quick links. |

## Tabs: what they are and where you meet them

A **tab** is a row of labels under the page title (`DETAILS | OBSERVABILITY | LOGS`...). All tabs on a page belong to the **same resource or list**; each one shows a different side of it. Switching tabs does not change project or lose your work, and the tab name is in the URL, so you can bookmark or share a specific tab.

Tab names change a little as Google updates the Console, but the pattern stays the same:

| Page | Common tabs | What each is for |
|---|---|---|
| **Home / Welcome** | *Dashboard*, *Activity*, *Recommendations* | **Dashboard**: cards with project info, resources, billing and API traffic. **Activity**: who created, changed or deleted what, and when. **Recommendations**: cost, security and performance suggestions. |
| **Compute Engine → VM instances** (list) | *Instances*, *Observability*, *Instance schedules* | **Instances**: the list of VMs. **Observability**: CPU, network and disk charts for all VMs. **Instance schedules**: auto start/stop times. |
| **A VM's details page** | *Details*, *Observability*, *OS info*, *Screenshot* | **Details**: machine type, disks, network, IPs, labels. **Observability**: this VM's metrics. **OS info**: OS version and patches. **Screenshot**: what the VM's screen shows, useful when it will not boot. |
| **Cloud Storage → a bucket** | *Objects*, *Configuration*, *Permissions*, *Protection*, *Lifecycle*, *Observability* | **Objects**: browse, upload, download files. **Configuration**: location, storage class. **Permissions**: who can access it, public access. **Protection**: versioning, retention. **Lifecycle**: auto-delete or change class after N days. **Observability**: requests and size. |
| **IAM & Admin → IAM** | *View by principals*, *View by roles* | **By principals**: each user/group/service account and its roles. **By roles**: each role and who has it. Use *Grant access* to add a member. |
| **APIs & Services → an API** | *Metrics*, *Quotas & system limits*, *Credentials* | **Metrics**: request count, errors, latency. **Quotas**: limits and usage. **Credentials**: keys and service accounts for this API. |
| **Cloud Run → a service** | *Metrics*, *Logs*, *Revisions*, *Networking*, *Security*, *YAML* | **Revisions**: each deployed version and how traffic is split. **YAML**: the full service definition. |
| **Cloud Shell** | Terminal tabs (**+** to add) and **Open Editor** | Several shells side by side, and a VS Code-style editor for files in your Cloud Shell home. |

Tips for tabs:

- **Observability** and **Logs** tabs are the first place to look when something is slow or broken.
- **Permissions** tabs on a bucket, VM or service account show access **for that one resource**; the **IAM** page shows access for the whole project.
- Open a second **browser tab** (middle-click any link) to compare two resources or two projects at once; each browser tab keeps its own selected project.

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
