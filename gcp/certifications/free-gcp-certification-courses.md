# Free GCP Certification Courses

You can prepare for every Google Cloud certification for free. The **exam itself is paid** (unless you win a voucher through a program below), but the courses, labs, exam guides and sample questions cost nothing.

> Prices and programs change. Check the [official certification page](https://cloud.google.com/learn/certification) before you book an exam.

## Which certification first?

| Level | Certification | Exam fee (approx.) | Good for |
|---|---|---|---|
| Foundational | **Cloud Digital Leader** | US$99 | Total beginners, non-engineers, first cloud cert |
| Foundational | **Generative AI Leader** | US$99 | Business-level Gen AI on Google Cloud |
| Associate | **Associate Cloud Engineer (ACE)** | US$125 | DevOps / cloud engineer roles. **Best first technical cert** |
| Professional | Cloud Architect, Cloud DevOps Engineer, Cloud Developer, Data Engineer, Cloud Security Engineer, Cloud Network Engineer, Machine Learning Engineer, Database Engineer | US$200 | After ACE and some hands-on experience |

Foundational and Associate certs are valid for 3 years; Professional certs for 2 years.

**Suggested path for a DevOps job switch:**

```mermaid
flowchart LR
    A["Cloud Digital Leader<br/>(optional)"] --> B["Associate Cloud Engineer"]
    B --> C["Professional Cloud DevOps Engineer"]
    B --> D["Professional Cloud Architect"]
```

## Free courses and resources

### 1. Google Skills (formerly Cloud Skills Boost) - official

Google's own training site: [skills.google](https://www.skills.google) (old links at cloudskillsboost.google redirect there).

- Every certification has a free **learning path**: videos, quizzes and reading. Search the catalog for the cert name, e.g. "Associate Cloud Engineer".
- Hands-on **labs** run in a temporary real GCP project, so you can't get a bill. Many labs cost credits; you get some free credits each month by joining the free **Google Cloud Innovators** program, and students can apply for extra credits.
- Watch for **no-cost promotions** (holiday campaigns, Study Jams, "The Arcade" game events) that give free labs and skill badges.

### 2. Official exam guides and sample questions

On the [certification page](https://cloud.google.com/learn/certification), each exam has:

- **Exam guide** - the exact list of topics. Use it as your study checklist.
- **Sample questions** - free practice set in the real exam style.

### 3. Get Certified program (free training + exam voucher)

Google runs cohort-based **Get Certified** programs (e.g. the GEAR Get Certified program, see [developers.google.com/program/gear/getcertified](https://developers.google.com/program/gear/getcertified)): several weeks of guided training, mentoring and, if you finish, a **free exam voucher**.

- Usually needs a **corporate email from a company that uses Google Cloud**; check the current edition's eligibility.
- Runs in batches with registration windows, so check the page regularly.

### 4. Free full courses on YouTube

- **freeCodeCamp.org** - long, free prep courses for *Associate Cloud Engineer*, *Cloud Digital Leader* and *Professional Cloud Architect*. Search "freeCodeCamp Google Cloud Associate Cloud Engineer".
- **Google Cloud Tech** channel - official short videos on every service, plus series like "Google Cloud in a minute".
- Full list with links and a watch order: [YouTube for learning GCP](../learning-resources/youtube-for-learning-gcp.md).

### 5. Coursera (audit for free)

Google Cloud publishes its certification prep courses on [Coursera](https://www.coursera.org/googlecloud) (e.g. *Preparing for Your Associate Cloud Engineer Journey*). Where Coursera offers **Audit**, you can watch the videos for free; certificates and graded work need payment or **financial aid** (apply per course).

### 6. Hands-on practice

- **US$300 free trial credit** for 90 days plus the **Always Free** tier - see [Create a GCP account](../01_Getting_Started/00-create-a-gcp-account.md).
- Official docs **quickstarts** and **codelabs** ([codelabs.developers.google.com](https://codelabs.developers.google.com/?category=cloud)).

## A simple free study plan for ACE (6-8 weeks)

| Week | What to do |
|---|---|
| 1 | Read the ACE exam guide; start the ACE learning path on Google Skills |
| 2-3 | Compute Engine, GKE, Cloud Run, App Engine; do the matching labs |
| 4 | Storage, databases, VPC networking, load balancing |
| 5 | IAM, service accounts, billing, Cloud Monitoring and Logging |
| 6 | Watch a freeCodeCamp ACE course end to end; fill your gaps |
| 7-8 | Official sample questions, re-read weak topics, practice `gcloud` commands in your trial project, book the exam |

## Interview Questions

### Which Google Cloud certification should a beginner take first?

For a technical role, **Associate Cloud Engineer**: it covers deploying, running and monitoring workloads and is the base for the Professional certs. For non-technical or very new learners, **Cloud Digital Leader** first.

### How long are Google Cloud certifications valid?

Foundational and Associate certifications are valid for three years; Professional certifications for two years. You renew by passing the exam (or a renewal exam) again.

### Can you get a Google Cloud certification for free?

The training is free (Google Skills paths, exam guides, sample questions, YouTube, Coursera audit). The exam is paid unless you get a voucher, for example by completing a Google Get Certified cohort.
