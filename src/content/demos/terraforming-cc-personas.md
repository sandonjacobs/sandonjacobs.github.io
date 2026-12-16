---
title: Terraforming Confluent Cloud by Persona
repo: sandonjacobs/terraforming-cc-talk
summary: Five personas (operator, integrator, app developer, data engineer, data team) each use the Confluent Terraform provider to do their own job.
stack: [Terraform, Confluent Cloud, Apache Flink, Tableflow, Java]
---

Each persona has its own directory, Terraform workspace and README:

- **Omar the Operator**: environment, Kafka cluster and Flink compute pool
- **Ida the Integrator**: a managed Datagen connector
- **Ali the App Developer**: topics and a Java producer
- **Dan the Data Guy**: schemas and Flink SQL
- **Teresa from the data team**: Tableflow to Iceberg

They pass details to each other through one `.env` file, which stands in for a secrets manager.
