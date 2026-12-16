---
title: Share Group Visualizer
repo: sandonjacobs/queues-for-kafka-visualizer
liveUrl: https://queuesforkafkaviz.dev/
summary: An interactive browser simulation of Kafka Share Groups (KIP-932) that shows the share-partition state machine, SPSO/SPEO offsets, and consumer scaling.
stack: [JavaScript, KIP-932]
featured: true
---

Watch records move through AVAILABLE, ACQUIRED, ACKNOWLEDGED and ARCHIVED. See how the Share Partition Start and End
Offsets advance, and scale up to 25 consumers across 1–9 partitions without repartitioning.

It's for learning only. Everything is simulated in the browser, and nothing connects to a real Kafka cluster.
