---
title: Flink Agents Ticket Router
repo: sandonjacobs/flink-agents-talk
summary: Support tickets land on Kafka; a Flink Agents agent running inside a Flink job asks a local LLM which team owns each ticket and pages on-call for P1s.
stack: [Java 21, Apache Flink 2.2, Flink Agents, Apache Kafka, Avro, Schema Registry, Ollama]
featured: true
---

The agent runs *inside* the Flink job. A first LLM step picks the owning team and priority. For P1 tickets, a second
step pages that team's on-call through a tool call. Routing decisions go back to Kafka, and both topics use Avro with
Schema Registry. The LLM is Ollama running natively on the host.
