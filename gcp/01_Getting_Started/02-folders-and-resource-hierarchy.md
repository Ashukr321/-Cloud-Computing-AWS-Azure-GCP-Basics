# GCP Folders and the Resource Hierarchy

A **folder** in Google Cloud is a container that groups **projects** (and other folders) under an **organization**. It has nothing to do with files: it is how a company mirrors its departments, teams or environments inside GCP so it can apply **permissions (IAM)** and **policies** once, to many projects at the same time.

## The resource hierarchy

GCP organizes everything in a tree. Each level inherits settings from the level above it.

```mermaid
flowchart TD
    O["Organization<br/>example.com"] --> F1["Folder: Engineering"]
    O --> F2["Folder: Finance"]
    F1 --> F3["Folder: Production"]
    F1 --> F4["Folder: Development"]
    F3 --> P1["Project: shop-prod"]
    F4 --> P2["Project: shop-dev"]
    F2 --> P3["Project: billing-reports"]
    P1 --> R1["VMs, buckets, databases..."]
    P2 --> R2["VMs, buckets, databases..."]
```

| Level | What it is | Example |
|---|---|---|
| **Organization** | The root node, tied to a company domain from **Google Workspace** or **Cloud Identity** | `example.com` |
| **Folder** | Optional grouping of projects and other folders; can be nested up to **10 levels** deep | `Engineering`, `Production` |
| **Project** | Holds the actual resources, enabled APIs, quotas and the billing link | `shop-prod` |
| **Resource** | The service you use | Compute Engine VM, Cloud Storage bucket |

## Important: a personal Gmail account cannot create folders

Folders only exist **under an organization**. If you signed up with a normal Gmail address, the project selector shows **"No organization"** and the *Create folder* option is greyed out or missing. This is the most common confusion for learners.

To get an organization you need a domain you own plus one of:

- **Cloud Identity Free**: free, gives you an organization and user accounts without Gmail/Drive. Best for learning.
- **Google Workspace**: paid (Gmail, Drive, Meet for your domain), also creates an organization.

After you verify the domain, an organization resource (named after your domain) is created automatically, and the first super admin can grant themselves the roles needed to create folders.

## Why use folders (benefits)

1. **Permission inheritance.** Grant a role on a folder and every project inside gets it. Example: give the `dev-team@example.com` group *Editor* on the `Development` folder instead of on 20 projects one by one.
2. **Organization policies by group.** Apply constraints such as *"only allow resources in `asia-south1`"* or *"block public IPs on VMs"* to a whole folder.
3. **Separate environments.** Keep `Production`, `Staging` and `Development` apart, with stricter rules on production.
4. **Mirror the company structure.** Departments, teams or clients each get their own folder, so ownership is clear.
5. **Delegated admin.** A team lead can be *Folder Admin* for their own folder, creating projects there without touching the rest of the org.
6. **Easier cost and audit views.** Billing reports, Asset Inventory and logs can be filtered by folder.

> Inheritance is **additive**: a role granted higher up cannot be removed lower down. If you give someone *Owner* on a folder, they are Owner on every project in it. Grant broad roles low in the tree and narrow roles high.

## Roles you need

| Role | Lets you |
|---|---|
| `roles/resourcemanager.folderAdmin` | Create, edit, move and delete folders, and manage their IAM |
| `roles/resourcemanager.folderCreator` | Only create folders |
| `roles/resourcemanager.folderViewer` | See folders |
| `roles/resourcemanager.projectCreator` | Create projects inside a folder |
| `roles/resourcemanager.projectMover` | Move projects between folders |

Even an organization admin does **not** get folder permissions automatically; grant them first under **IAM & Admin → IAM** at the organization level.

## Create a folder in the Console

1. Open <https://console.cloud.google.com/cloud-resource-manager> (Navigation menu → **IAM & Admin → Manage resources**).
2. In the project selector at the top, select your **organization** (not "No organization").
3. Click **Create folder**.
4. Enter a **folder name** (up to 30 characters, must be unique among siblings, e.g. `Production`).
5. Under **Location**, choose the organization or a parent folder.
6. Click **Create**.

To put a project in the folder: on the *Manage resources* page, select the project → **⋮ → Migrate** (Move), pick the folder, confirm. New projects can be placed in it directly from **New project → Location**.

## Create and manage folders with `gcloud`

```powershell
# Find your organization ID
gcloud organizations list

# Create a folder at the top of the org
gcloud resource-manager folders create --display-name="Engineering" --organization=ORGANIZATION_ID

# Create a nested folder (use the parent folder's numeric ID)
gcloud resource-manager folders create --display-name="Production" --folder=PARENT_FOLDER_ID

# List folders
gcloud resource-manager folders list --organization=ORGANIZATION_ID

# Create a project directly inside a folder
gcloud projects create shop-prod-12345 --folder=FOLDER_ID

# Move an existing project into a folder
gcloud beta projects move shop-dev-12345 --folder=FOLDER_ID

# Give a group a role on the whole folder
gcloud resource-manager folders add-iam-policy-binding FOLDER_ID --member="group:dev-team@example.com" --role="roles/editor"

# Delete a folder (it must be empty)
gcloud resource-manager folders delete FOLDER_ID
```

A deleted folder enters a *DELETE_REQUESTED* state for 30 days and can be restored with `gcloud resource-manager folders undelete FOLDER_ID`.

## Common folder layouts

| Layout | Structure | Good for |
|---|---|---|
| By environment | `Prod`, `Staging`, `Dev` | Small companies, one product |
| By department | `Engineering`, `Finance`, `HR` | Clear ownership and cost split |
| By team then environment | `Team-A/Prod`, `Team-A/Dev` | Medium to large companies |
| Common + workloads | `Shared-Services` (networking, logging, security) + workload folders | Landing zones / enterprise setups |

Keep it shallow (2–3 levels). Deep trees make inherited permissions hard to reason about.

## Limits and rules

- Up to **10 levels** of nested folders, and up to **300 folders** under a single parent.
- A folder can be **deleted only when empty** (no projects or sub-folders).
- Folders cost nothing; only the resources inside projects are billed.
- Folder names can be renamed; folder **IDs** are numeric and permanent.
- Moving a project changes which policies it inherits, so check IAM and org policies on the destination first.

## Folders compared with AWS

| GCP | AWS equivalent |
|---|---|
| Organization | AWS Organizations (management account / root) |
| Folder | **Organizational Unit (OU)** |
| Project | AWS account |
| Organization policy on a folder | **Service Control Policy (SCP)** on an OU |

## Interview Questions

### What is a folder in GCP?

A folder is an optional node in the resource hierarchy between the organization and projects. It groups projects (and other folders) so IAM roles and organization policies can be applied once and inherited by everything inside.

### Can you create folders with a personal Gmail account?

No. Folders need an organization resource, which comes from Google Workspace or Cloud Identity on a domain you own. A Gmail-only account shows "No organization" and can only create standalone projects.

### How does IAM inheritance work with folders?

Policies are inherited top-down: organization → folder → project → resource. The effective permission is the union of all levels, so a role granted on a folder applies to every project in it and cannot be revoked lower down.

### What is the AWS equivalent of a GCP folder?

An Organizational Unit (OU) in AWS Organizations. GCP organization policies on folders play the same role as Service Control Policies on OUs.

### How would you structure folders for a company with prod and dev environments?

Create top-level folders per environment (or per team with environment sub-folders), apply strict org policies and limited IAM on the production folder, give developers broader roles only on the development folder, and keep shared networking and logging projects in a separate common folder.
