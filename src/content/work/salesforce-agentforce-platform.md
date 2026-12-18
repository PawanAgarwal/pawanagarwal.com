---
title: Agentforce AI Platform
company: Salesforce
summary: The AI platform under Salesforce Agentforce, from reasoning engines and RAG pipelines to model training and inference at B2C scale.
year: 2020 – 2025
role: Senior Director of Engineering
tags: [Agentic AI, LLMs, ML platform]
color: '#8FB8FF'
order: 2
stats:
  - value: '100k'
    label: requests per second served
  - value: '<15 ms'
    label: latency overhead
  - value: '5 yrs'
    label: building the platform
---

## The problem

Salesforce wanted AI in every product it sells (Sales, Service, Marketing, MuleSoft) for hundreds of thousands of companies, each with its own data and its own trust boundaries. That needs one platform that is multi-tenant, secure and fast enough to sit inside every request.

## What we built

I led engineering for the Salesforce AI Platform, which powers Agentforce, Salesforce AI Research, the Customer Service and Sales agents, Employee Agents, and earlier features such as chatbots, language and vision models, and generative reply recommendations.

- **Reasoning engines and planners** for agents, including the Atlas reasoning engine, with heavy prompt engineering and optimisation.
- **RAG pipelines** that chunk, embed and prepare customer data for retrieval.
- **An LLM gateway** for access to, control over and security for models from OpenAI, Cohere, Anthropic and others.
- **Multi-tenant ML**: model training, evaluation, benchmarking and publishing, plus a model repository.
- **A real-time, in-memory serving layer** for complex ML graphs.
- **Online and offline inference** at B2C scale: 100,000 requests per second with under 15 ms of added latency.
- **One platform instead of five.** We migrated five legacy AI stacks onto the unified platform, serving 20,000 customers.

## What I took away

The hardest problems in enterprise AI aren't the models. They're tenancy, trust and latency. Get those right and teams can swap in better models every few months without rebuilding everything.

## Written and talked about

- [Boosting Einstein's code-generating model performance with Amazon SageMaker](https://aws.amazon.com/blogs/machine-learning/boosting-salesforce-einsteins-code-generating-model-performance-with-amazon-sagemaker), which I co-wrote with AWS: throughput for the CodeGen model went from about 6 to about 400 requests a minute.
- [How SageMaker enhances Einstein's LLM latency and throughput](https://engineering.salesforce.com/revolutionizing-ai-how-sagemaker-enhances-salesforce-einsteins-large-language-model-latency-and-throughput/), an interview on the Salesforce Engineering blog.
- Talks with AWS at re:Invent 2024 (Custom Model Import on Bedrock) and NVIDIA GTC 2024 (scaling to hundreds of foundation models on SageMaker).
