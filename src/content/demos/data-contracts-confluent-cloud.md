---
title: Data Contracts in Confluent Cloud
repo: sandonjacobs/talmbout-data-contracts
summary: Evolving a schema with migration rules in Confluent Cloud, using Terraform, Schema Registry and apps that download the schema version they build against.
stack: [Kotlin, Terraform, Schema Registry, Confluent Cloud]
featured: true
---

Data contracts are more than schemas: rulesets add finer-grained validation, controls and discovery. This demo evolves
a schema by adding migration rules. It builds on [Gilles Philippart's migration rules demo](https://github.com/gphilipp/migration-rules-demo)
and adds common developer tooling around it.
