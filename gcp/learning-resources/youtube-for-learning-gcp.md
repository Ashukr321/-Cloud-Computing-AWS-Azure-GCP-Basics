# YouTube for Learning GCP

Free YouTube channels and full courses to learn Google Cloud, from first steps to certification. Watch with a GCP project open and **do every demo yourself**. Use the free credit and Always Free services from [GCP free tier services](../gcp-free-tier-services/gcp-free-tier-services.md).

## Official Google channels

| Channel | What you get | Start with |
|---|---|---|
| [Google Cloud Tech](https://www.youtube.com/@googlecloudtech) | Official, up-to-date tutorials on every service: Compute Engine, GKE, Cloud Run, BigQuery, Vertex AI, IAM, networking | Short service intros and the beginner / "Cloud in a minute" style series; search the channel for a service name |
| [Google Cloud](https://www.youtube.com/@googlecloud) | Google Cloud Next keynotes and sessions, customer stories, product launches | Next session recordings on topics you are studying |
| [Google for Developers](https://www.youtube.com/@GoogleDevelopers) | Developer talks, Firebase, AI tools, Google I/O sessions | I/O talks on Cloud and AI |

## Full free courses (freeCodeCamp)

[freeCodeCamp.org](https://www.youtube.com/@freecodecamp) hosts long, complete exam-prep courses. Each article below has the embedded video and the course outline.

| Course | Length | Level | Link |
|---|---|---|---|
| Google Cloud Digital Leader | ~6 hours | Beginner | [Course post](https://www.freecodecamp.org/news/prepare-for-and-pass-the-google-cloud-digital-leader-certification-exam/) |
| Google Cloud Associate Cloud Engineer | ~11-20 hours (two versions) | Beginner to Intermediate | [Course post](https://www.freecodecamp.org/news/pass-the-google-cloud-associate-cloud-engineer-exam/) |
| Google Professional Cloud Architect | Long full course | Advanced | [Course post](https://www.freecodecamp.org/news/prepare-for-the-google-professional-cloud-architect-certification-exam-and-pass/) |

## Other good channels

| Channel | Why watch |
|---|---|
| [ExamPro](https://www.youtube.com/@ExamProChannel) | Andrew Brown's certification courses (the team behind several freeCodeCamp GCP courses), clear exam-focused explanations |
| [Antoni Tzavelas](https://www.youtube.com/results?search_query=Antoni+Tzavelas+Google+Cloud) | Free playlists for Associate Cloud Engineer and Professional Cloud Architect prep |
| [in28minutes](https://www.youtube.com/@in28minutes) | Beginner-friendly cloud and DevOps videos by Ranga Karanam, who also teaches GCP certification courses |
| [TechWorld with Nana](https://www.youtube.com/@TechWorldwithNana) | Not GCP-specific, but the best free DevOps basics: Docker, Kubernetes, Terraform, CI/CD. Directly useful for GKE and Cloud Run |

## Suggested watch order

```mermaid
flowchart LR
    A["Google Cloud Tech<br/>service intros"] --> B["freeCodeCamp<br/>Cloud Digital Leader"]
    B --> C["freeCodeCamp<br/>Associate Cloud Engineer"]
    C --> D["TechWorld with Nana<br/>Docker + Kubernetes"]
    D --> E["Professional Cloud Architect /<br/>DevOps Engineer prep"]
```

1. **Week 1:** Google Cloud Tech intros for Compute Engine, Cloud Storage, VPC and IAM.
2. **Weeks 2-3:** Cloud Digital Leader course: big-picture concepts (skip if you already know cloud basics).
3. **Weeks 3-8:** Associate Cloud Engineer course, doing every lab in your own project. Pair it with the free courses in [Free GCP certification courses](../certifications/free-gcp-certification-courses.md).
4. **After ACE:** Docker/Kubernetes basics, then a Professional cert course.

## Tips

- Turn on **1.25x-1.5x speed** for long courses, slow down for demos.
- GCP's console changes often; if a video looks different, the service docs page has the current steps.
- Check the upload date. Prefer videos from the last 1-2 years for exam prep, because exam guides get updated.
- Delete what you create after each demo so you don't burn your free credit.
