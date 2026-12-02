# Amazon Kinesis

Amazon Kinesis consists of four main subservices: Data Streams, Data Firehose, Data Analytics, and Video Streams.

Key concepts for each service:

- Data Streams:

- Focuses on real-time data ingestion and temporary storage

- Handles high-volume data like telemetry and clickstream events

- Supports multiple independent consumers

- Offers data durability and replay capabilities

- Data Firehose:

- Manages data ingestion and transformation

- Provides batching capabilities based on time or payload size

- Delivers to single destinations like S3, Redshift, or OpenSearch

- Data Analytics:

- Uses Apache Flink for real-time analysis

- Enables complex processing like dynamic data joins

- Handles time window analysis and late-arriving data

- Video Streams:

- Specialized for video processing applications

The service primarily serves data engineers, analysts, and big data developers who need to build data pipelines and perform real-time analysis

Overview of Amazon Kinesis

- Amazon Kinesis is a powerful service for data processing, particularly for streaming data, but it can be complex due to its multiple subservices and overlaps with other AWS services.

- The video aims to provide a broad overview of Kinesis, its subservices, and their use cases without delving into intricate details.

Kinesis Subservices

- Kinesis includes four main subservices: Data Streams, Data Firehose, Data Analytics, and Video Streams.

- Data Streams is focused on data ingestion and temporary storage, suitable for high-volume data like telemetry and clickstream events.

- Data Firehose is designed for data ingestion and transformation, allowing for simple transformations and delivery to various AWS services.

- Data Analytics utilizes Apache Flink for real-time data analysis and transformation, working in conjunction with Data Streams.

- Video Streams is primarily for video processing, which is a niche use case compared to the other services.

Use Cases for Kinesis

- Kinesis is typically used by data engineers, analysts, and big data developers for setting up data pipelines, performing real-time analysis, and storing data for later use.

- Common use cases include processing telemetry data from devices, analysing clickstream data from websites, and managing log files from various systems.

Kinesis Data Streams

- Data Streams serves as the ingestion layer for high-volume data, allowing for real-time processing and analysis.

- It supports multiple consumers that can independently process data at their own rates, enabling diverse applications like bot detection and customer profiling.

- Data in the stream is durable and can be replayed, allowing consumers to roll back to previous points in time if needed.

Kinesis Data Firehose

- Firehose can ingest data directly or in conjunction with Data Streams, providing options for data transformation and delivery.

- It supports batching of records based on time or payload size, optimizing resource use during data delivery.

- Firehose can deliver data to various destinations, including Amazon S3, Redshift, and OpenSearch, but only to one destination at a time.

Kinesis Data Analytics

- Data Analytics works with Data Streams to perform real-time analysis using Apache Flink, allowing for complex data processing tasks.

- It supports dynamic data joins, time window analysis, and handling late-arriving data, enhancing the insights derived from streaming data.

Comparison with Other AWS Services

- Kinesis is often compared to SNS, SQS, and Event Bridge, which serve different purposes in data processing and event handling.

- SNS is used for event coordination in a pub-sub model without a timeline concept, while SQS is a distributed queue for processing messages.

- Event Bridge acts as a filtering mechanism for events but lacks the timeline and rollback features of Kinesis

## Interview Questions

### What is the primary objective of Amazon Kinesis?

The main goal of **Amazon Kinesis** is to collect, process and analyze streaming data in real time, so you can react to events within seconds instead of waiting for batch jobs. It is built for continuous, high-volume data such as logs, IoT telemetry and website clickstreams.

### In which category of AWS services does Kinesis belong?

Kinesis is listed under the **Analytics** category in AWS, as a family of streaming-data services. It is often discussed alongside messaging services like SQS, SNS and EventBridge, but its focus is real-time data streaming rather than simple messaging.

### What is the primary purpose of Amazon Kinesis?

Amazon Kinesis exists to ingest, buffer, process and deliver **streaming data** as it is generated. It lets many producers write data continuously and lets applications read, analyze or load that data into stores like S3 or Redshift almost immediately.

### Who are the typical users of Amazon Kinesis?

Typical users are **data engineers**, data analysts and big data developers. They use Kinesis to build data pipelines, run real-time analytics and land streaming data in storage for later analysis.

### What is a primary use case for Amazon Kinesis Data Streams?

A classic use case is ingesting high-volume, real-time data such as **clickstream events**, application logs or IoT device telemetry. Several applications can then read the same stream independently, for example one for fraud or bot detection and another for building customer profiles.

### How does Amazon Kinesis support temporary data storage?

Kinesis Data Streams keeps every record in the stream for a configurable **retention period**: 24 hours by default, extendable up to 365 days. During that window the data is stored durably across multiple Availability Zones, so consumers can read it later or replay it from an earlier point.

### What is the primary purpose of Kinesis Data Streams?

**Kinesis Data Streams** is the real-time ingestion layer: it captures large volumes of records from many producers and stores them temporarily in ordered shards. Multiple consumers can then process the same data in parallel, each at its own pace, with the ability to replay it.

### How can Kinesis Data Streams be used in conjunction with Kinesis Data Analytics?

A data stream acts as the source, and an Apache Flink application reads from it to filter, aggregate, join or window the data in real time, often writing results back to another stream or to a store. Kinesis Data Analytics has been renamed **Amazon Managed Service for Apache Flink**, but the pattern is the same.

### What is the primary function of Kinesis Data Firehose in data ingestion?

Kinesis Data Firehose, now called **Amazon Data Firehose**, is a fully managed delivery service: it ingests streaming data, optionally transforms it, batches it and loads it into a destination such as S3, Redshift or OpenSearch. You do not manage shards or write consumer code.

### How does Kinesis Data Firehose relate to Kinesis Data Streams?

Firehose (now **Amazon Data Firehose**) can receive data directly from producers, or it can use a Kinesis data stream as its source. A common pattern is Data Streams for ingestion and real-time consumers, with Firehose attached as one consumer that loads the data into S3 or a warehouse.

### What are the three main services of Amazon Kinesis mentioned in the video?

The three data-focused services are:

- Kinesis Data Streams, for real-time ingestion and temporary storage
- Kinesis Data Firehose, now **Amazon Data Firehose**, for transforming and delivering data to destinations
- Kinesis Data Analytics, now Amazon Managed Service for Apache Flink, for real-time analysis

Kinesis Video Streams is a fourth, more specialized service for video.

### What is the primary use case for Kinesis Video Streams?

**Kinesis Video Streams** securely ingests and stores video (and other time-encoded media) from devices like security cameras, smartphones and drones. The video can then be played back live or on demand, or analyzed with services such as Amazon Rekognition or custom machine learning models.

### What is Kinesis Data Firehose primarily used for?

It is used to load streaming data into storage and analytics destinations with almost no setup, now under the name **Amazon Data Firehose**. Typical examples are delivering logs or events into S3 data lakes, Redshift, OpenSearch or Splunk, with optional format conversion and compression along the way.

### How does Kinesis Data Firehose differ from Kinesis Data Streams?

- Data Streams stores records for replay (24 hours to 365 days) and supports many custom consumers; Firehose has no replay and simply delivers data.
- Data Streams is real time (milliseconds); Firehose is **near real time** because it buffers data before delivery.
- Data Streams needs you to write consumer code; Firehose (now Amazon Data Firehose) is fully managed and delivers to built-in destinations.

### What is the role of AWS EC2 in data stream ingestion with Kinesis?

EC2 instances often act as **producers**, such as web or application servers that send logs or events into a stream using the AWS SDK, the Kinesis Producer Library or the Kinesis Agent. EC2 can also host consumer applications, for example ones built with the Kinesis Client Library, that read and process records from the stream.

### What are some use cases for consuming clickstream data from Kinesis streams?

- Detecting bots or fraudulent activity in real time
- Building and updating customer profiles
- Personalized recommendations and live dashboards of user behavior
- Archiving raw events to S3 for later analytics

### What is the default time range of data available in a Kinesis stream?

By default, a Kinesis data stream keeps records for **24 hours**. You can increase the retention period up to 7 days (extended retention) or up to 365 days (long-term retention) for an extra cost.

### How do consumers in a Kinesis stream manage their data consumption rate?

Each consumer tracks its own position in each shard, called a **checkpoint** or sequence number, so it reads at its own pace without affecting other consumers. Slow consumers simply fall behind and catch up later, as long as they do so within the retention period; enhanced fan-out can give each consumer its own dedicated read throughput.

### What is the significance of consumer rate flexibility in data streams?

Because each consumer reads independently, a fast real-time consumer and a slower batch-style consumer can share the same stream without blocking each other. It also means a consumer that fails or needs reprocessing can **replay** data from an earlier point instead of losing it.

### How long can data persist in a stream according to the default settings?

With default settings, records persist for **24 hours** and are then automatically removed. The retention can be raised to a maximum of 365 days if you need longer replay windows.

### What is the primary feature of data streams in Amazon Kinesis?

The key feature is durable, ordered, **replayable** storage of real-time records that many consumers can read independently. This combination of a timeline plus the ability to rewind is what separates Kinesis Data Streams from simple queues or pub/sub services.

### How does Kinesis Firehose relate to data ingestion and transformation?

Firehose, now **Amazon Data Firehose**, handles both: it ingests streaming data and can transform it in flight before delivery. Transformations include invoking a Lambda function on each batch, converting JSON to Parquet or ORC, and compressing data.

### What is the primary function of Kinesis Firehose?

Its primary function is reliable, managed **delivery** of streaming data to a destination. Firehose (now Amazon Data Firehose) buffers incoming records, optionally transforms them, and writes them to targets like S3 or Redshift, scaling automatically.

### What are some common destinations for data delivered by Kinesis Firehose?

- Amazon S3
- Amazon Redshift (staged through S3)
- Amazon OpenSearch Service and OpenSearch Serverless
- Apache Iceberg tables, Snowflake and Splunk
- Custom HTTP endpoints and partners such as Datadog or New Relic

### What is a key limitation of Amazon Kinesis Firehose regarding delivery destinations?

Each Firehose stream (now Amazon Data Firehose) delivers to only **one destination**. To send the same data to several destinations you create multiple Firehose streams, often reading from a shared Kinesis data stream.

### What is the primary advantage of using Amazon Kinesis Firehose for data delivery?

It is **fully managed** and serverless: no shards to size, no consumer code to write, and it scales automatically with the incoming data. You get batching, compression, format conversion and retries out of the box and pay only for the data you send through it.

### What are the two criteria for batching data in Amazon Kinesis Firehose?

Firehose batches data by buffer size (a number of MiB) and buffer interval (a number of seconds), together called its **buffering hints**. Whichever limit is reached first triggers delivery of that batch to the destination.

### What happens when the data volume exceeds the set payload size in Kinesis Firehose?

As soon as the buffered data reaches the configured buffer size, Firehose flushes that batch to the destination right away, even if the buffer interval has not passed. A new buffer then starts filling, so high volumes simply result in more frequent deliveries.

### What is the purpose of using Transformers in data processing with Firehose?

Transformers, usually **AWS Lambda** functions, modify records in flight before Firehose delivers them. Typical uses are cleaning or enriching data, filtering out records, masking sensitive fields, or converting formats such as CSV to JSON.

### Can Firehose be used independently or does it require other services?

Firehose can be used on its own: producers can write directly to it using the SDK, the Kinesis Agent, or integrations like CloudWatch Logs and AWS IoT. It can optionally use a Kinesis data stream or Amazon MSK as a source, and Lambda for transformations, but neither is required.

### What is Apache Flink?

**Apache Flink** is an open-source framework for stateful processing of data streams (and batch data) with low latency and high throughput. On AWS it runs as a managed service called Amazon Managed Service for Apache Flink, formerly Kinesis Data Analytics.

### What is a key feature of Apache Flink regarding event processing?

Flink supports **event-time processing**, meaning it processes events based on when they actually happened rather than when they arrived. Together with watermarks, this lets it handle out-of-order and late-arriving data correctly while keeping exactly-once state consistency.

### What is Apache Flink used for in data analytics?

Flink is used for real-time analytics such as **time-window aggregations** (for example, counts per minute), joining multiple streams, anomaly and fraud detection, and continuously updating dashboards or metrics. It can be programmed in Java, Python or SQL.

### What are watermarks in Apache Flink?

A **watermark** is a marker in the stream that tells Flink how far event time has progressed, essentially saying that no events older than a given timestamp are expected. Flink uses watermarks to decide when a time window is complete, while allowing some tolerance for late-arriving data.

### What is the main difference between SNS and Kinesis data streams?

**SNS** is a pub/sub service that pushes each message to subscribers immediately and does not keep it afterwards, so there is no timeline or replay. Kinesis Data Streams stores ordered records for a retention period, and consumers pull data at their own pace and can rewind to reprocess it.

### How does SQS differ from SNS in terms of message processing?

**SQS** is a queue: messages wait until a consumer polls them, and each message is processed by one consumer and then deleted. SNS pushes each message to all of its subscribers at once (fan-out) and does not store it, which is why the two are often combined as SNS to multiple SQS queues.
