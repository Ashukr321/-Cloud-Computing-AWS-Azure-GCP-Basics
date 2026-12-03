# YouTube for Learning AWS

Free YouTube channels and full courses to learn AWS, from first steps to certification. Watch with your AWS account open and **do every demo yourself**. Set a billing alert first and delete what you create after each video.

## Official AWS channels

| Channel | What you get | Start with |
|---|---|---|
| [Amazon Web Services](https://www.youtube.com/@amazonwebservices) | Official service intros, "AWS in 5/10 minutes" style explainers, demos | Search the channel for a service name (EC2, S3, IAM, VPC) |
| [AWS Events](https://www.youtube.com/@AWSEventsChannel) | **re:Invent** and AWS Summit talks, including deep-dive sessions | re:Invent "Deep dive" sessions on services you are studying |
| [AWS Developers](https://www.youtube.com/@awsdevelopers) | Developer-focused tutorials: serverless, CDK, SDKs | Serverless and Lambda videos |

## Full free courses (freeCodeCamp)

[freeCodeCamp.org](https://www.youtube.com/@freecodecamp) hosts long, complete exam-prep courses, many by Andrew Brown (ExamPro).

| Course | Level | Find it |
|---|---|---|
| AWS Certified Cloud Practitioner (CLF) | Beginner | [Search freeCodeCamp](https://www.youtube.com/@freecodecamp/search?query=AWS%20Cloud%20Practitioner) |
| AWS Solutions Architect – Associate (SAA) | Beginner to Intermediate | [Search freeCodeCamp](https://www.youtube.com/@freecodecamp/search?query=AWS%20Solutions%20Architect%20Associate) |
| AWS Developer – Associate and other AWS courses | Intermediate | [Search freeCodeCamp](https://www.youtube.com/@freecodecamp/search?query=AWS) |

Pick the most recent upload for the current exam code (e.g. CLF-C02, SAA-C03).

## Other good channels

| Channel | Why watch |
|---|---|
| [ExamPro](https://www.youtube.com/@ExamProChannel) | Andrew Brown's exam-focused AWS videos and course previews |
| [Abhishek Veeramalla](https://www.youtube.com/results?search_query=Abhishek+Veeramalla+AWS+zero+to+hero) | Popular free **AWS Zero to Hero** and DevOps playlists, explained for job seekers (Hindi/English-friendly) |
| [Be A Better Dev](https://www.youtube.com/@BeABetterDev) | Clear AWS service explanations and hands-on tutorials (Lambda, DynamoDB, SQS, API Gateway) |
| [TechWorld with Nana](https://www.youtube.com/@TechWorldwithNana) | DevOps basics: Docker, Kubernetes, Terraform, CI/CD. Useful for ECS, EKS and pipelines |
| [Digital Cloud Training](https://www.youtube.com/results?search_query=Digital+Cloud+Training+AWS) | Neal Davis's exam tips and AWS concept videos |

## Suggested watch order

```mermaid
flowchart LR
    A["AWS official<br/>service intros"] --> B["freeCodeCamp<br/>Cloud Practitioner"]
    B --> C["freeCodeCamp<br/>Solutions Architect Associate"]
    C --> D["DevOps playlists<br/>(Abhishek / Nana)"]
    D --> E["re:Invent deep dives<br/>+ Professional prep"]
```

1. **Week 1:** official intros for IAM, EC2, S3, VPC.
2. **Weeks 2-3:** Cloud Practitioner course: big picture, billing, shared responsibility (skip if you know cloud basics).
3. **Weeks 3-8:** Solutions Architect Associate course, building every demo in your own account. Pair it with [Free AWS certification courses](../certifications/free-aws-certification-courses.md).
4. **After SAA:** DevOps playlists (CI/CD, Docker, Kubernetes, Terraform), then re:Invent deep dives.

## Tips

- Check the upload date and **exam code**: exams get new versions every few years.
- The AWS console changes often; if a video looks different, follow the service docs for current steps.
- Watch at 1.25x-1.5x, slow down for demos.
- Clean up after every demo: NAT gateways, load balancers, Elastic IPs and RDS instances cost money even when idle.
