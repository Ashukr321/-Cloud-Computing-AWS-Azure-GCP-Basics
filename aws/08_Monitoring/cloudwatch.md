# Amazon CloudWatch

CloudWatch serves as AWS's primary monitoring service that provides visibility into resources and applications, helping track metrics like website traffic and performance

Key concepts include:

- Namespaces

- Function as containers for metrics

- Include standard options for AWS services (like DynamoDB, EBS)

- Can be customized but are region-specific

- Monitoring Levels

- Basic monitoring: Free, 5-minute intervals, automatically enabled

- Detailed monitoring: Paid, 1-minute intervals, requires manual activation

- Metric Resolution

- Standard resolution: 1-minute granularity

- High resolution: 1-second accuracy

- Console Features

- Ability to filter and view specific metrics

- Customizable time ranges and visualization options

- Capability to set up alarms based on metric thresholds

Overview of Amazon CloudWatch

- CloudWatch is a core service in AWS that provides visibility into AWS resources and applications, essential for monitoring applications deployed on EC2 instances and databases.

- It helps answer questions about website traffic, performance, bandwidth usage, and optimization of compute resources.

CloudWatch Metrics

- Metrics are stored in namespaces, which are containers for the metrics, with standard namespaces like Dynamo DB and EBS available.

- Custom namespaces can also be created, but metrics are region-specific.

- Metrics consist of time-ordered sets of data points that change over time, each accompanied by a timestamp.

Types of Monitoring

- Basic monitoring is automatically enabled for most AWS services, offering metrics at 5-minute intervals for free.

- Detailed monitoring, which requires manual activation and incurs extra costs, provides metrics at 1- minute intervals.

- Metric resolution allows for different granularities, with standard resolution offering 1-minute granularity and high resolution allowing 1-second accuracies.

Navigating the CloudWatch Console

- In the CloudWatch console, users can find metrics under different namespaces and filter specific instances.

- Users can adjust time ranges, zoom in on metrics, and change how data is displayed (line chart, stacked area, etc.).

- Alarms can be set to trigger emails or messages based on specific metrics, such as CPU utilization reaching a certain threshold.

Detailed Monitoring Activation

- To enable detailed monitoring, it must be done at the service level. For example, in EC2, detailed monitoring can be activated via the management settings for specific instances.

- It’s important to note that this option comes with additional costs.

## Interview Questions

### What is Amazon CloudWatch primarily used for?

**Amazon CloudWatch** is AWS's monitoring and observability service. It collects metrics, logs and events from AWS resources and applications so you can track performance (like CPU usage or website traffic), set alarms and troubleshoot problems.

### What are namespaces in Amazon CloudWatch?

A **namespace** is a container that groups related metrics, such as AWS/EC2, AWS/DynamoDB or AWS/EBS for AWS services. You can also create custom namespaces for your own application metrics, and metrics in different namespaces are kept separate.

### What are the two types of monitoring available in AWS CloudWatch?

- **Basic monitoring**: enabled by default and free; for EC2 it sends metrics every 5 minutes.
- Detailed monitoring: optional and paid; it sends metrics every 1 minute and must be turned on per resource.

### What is the difference between standard resolution and high resolution in CloudWatch metrics?

Standard resolution stores data points with 1-minute granularity, which is what AWS service metrics use. **High resolution** is available for custom metrics and stores data down to 1-second granularity, useful for spotting short spikes, and alarms on it can evaluate as often as every 10 seconds.

### What is the difference between basic monitoring and detailed monitoring in Amazon CloudWatch?

Basic monitoring is free, on by default, and for EC2 publishes metrics every 5 minutes. **Detailed monitoring** costs extra, must be enabled manually, and publishes metrics every 1 minute, giving faster visibility and quicker alarm and Auto Scaling reactions.

### What does 'resolution' refer to in the context of Amazon CloudWatch metrics?

**Resolution** is the granularity at which a metric's data points are stored, meaning how close together in time the data points can be. Standard resolution is 1 minute, while high resolution (for custom metrics) goes down to 1 second.

### What should you do if you can't find a specific metric in Amazon CloudWatch?

First check that you are in the **correct Region** and namespace, and use the metric search box to look it up by name or resource ID. Remember that metrics only appear after the resource has actually sent data, metrics with no new data for 2 weeks drop out of the console, and some data (like EC2 memory or disk usage) needs the CloudWatch agent.

### How can you narrow down metrics to a specific EC2 instance in CloudWatch?

In the CloudWatch console, open Metrics, choose the **EC2** namespace, then the Per-Instance Metrics dimension. Search or filter by the instance ID (or name) to see only that instance's metrics, such as CPUUtilization.

### How can you filter metrics for a specific CloudWatch instance?

Browse into the relevant namespace and dimension, then type the **instance ID** or name into the search bar to filter the list. You can then tick only the metrics you want to graph for that instance.

### What should you do if you don't see any metrics for your CloudWatch instance?

Make sure the console is set to the **Region** where the instance runs and that the instance has been running long enough to report data (up to 5 minutes with basic monitoring). If metrics still do not appear, refresh, widen the time range, and confirm that agent-based metrics have the CloudWatch agent installed with the right IAM permissions.

### What is the default monitoring resolution in Amazon CloudWatch when using basic monitoring?

For EC2, basic monitoring sends data every **5 minutes**. Many other AWS services publish their basic metrics at 1-minute intervals for free, so the 5-minute default mainly applies to EC2 and a few similar services.

### How can you change the way data is displayed in Amazon CloudWatch?

In the graph view you can switch the **graph type** (line, stacked area, number, bar, pie and others), change the time range, zoom into a period, and adjust the statistic (such as Average, Sum or Maximum) and period. You can also add the graph to a dashboard for ongoing viewing.

### What are some actions you can take with CloudWatch metrics in the AWS console?

- Graph and compare metrics across resources and time ranges
- Create **alarms** that send notifications (for example via SNS email) or trigger Auto Scaling and EC2 actions
- Add graphs to dashboards and use metric math to combine metrics
- Share or download graph data

### How can you enable detailed monitoring for an EC2 instance in CloudWatch?

In the EC2 console, select the instance and choose Actions, then Monitor and troubleshoot, then **Manage detailed monitoring**, and enable it. You can also turn it on at launch or with the AWS CLI command `aws ec2 monitor-instances`; remember it adds extra cost.

### What is Amazon CloudWatch used for?

CloudWatch is used to **monitor** AWS resources and applications by collecting metrics and logs, visualizing them on graphs and dashboards, and raising alarms when thresholds are crossed. It helps answer questions like how much traffic a site gets, how it is performing and whether compute resources are sized correctly.

### How can you access CloudWatch metrics in the AWS console?

Open the CloudWatch service in the AWS Management Console, make sure the right Region is selected, and choose **All metrics** under Metrics in the left menu. From there you browse namespaces (like EC2 or DynamoDB) to find and graph the metrics you need.

### How can users navigate the CloudWatch console effectively?

Use the left menu to move between Metrics, Alarms, Logs and **Dashboards**, and use the search and namespace browsing to find metrics quickly. Set a sensible time range, save useful graphs to a dashboard, and always double-check the Region, since metrics are Region-specific.
