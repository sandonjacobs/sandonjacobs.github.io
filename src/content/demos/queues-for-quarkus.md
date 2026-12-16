---
title: Queues for Kafka with Quarkus
repo: sandonjacobs/queues-for-quarkus
summary: Kafka Share Groups with Quarkus and SmallRye Reactive Messaging, comparing a classic consumer group, a share group, and a share group with explicit accept/reject.
stack: [Java, Quarkus, SmallRye Reactive Messaging, Avro, Terraform, Confluent Cloud]
featured: true
---

All three consumers read the same Avro `UserProfile` records. The differences are in how records are dispatched and
acknowledged. Quarkus Dev Services run it locally with no setup, and Terraform provisions Confluent Cloud when you want
to run it there.
