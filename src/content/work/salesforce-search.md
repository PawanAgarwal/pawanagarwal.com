---
title: Salesforce Search
company: Salesforce
summary: Search for the world’s largest enterprise tenants, rebuilt on Solr with an ML platform for ranking and experimentation.
year: 2016 – 2020
role: Director of Engineering
tags: [Search, Distributed systems, ML inference]
color: '#C9F560'
order: 3
stats:
  - value: '50k'
    label: queries a second
  - value: '<20 ms'
    label: query latency
  - value: '15'
    label: data centres
---

## The problem

Search sits in front of every Salesforce product, and the original stack couldn't keep up with the scale, reliability and latency the biggest customers needed.

## What we built

- **A team of 21** across three teams (promoted from Principal Engineering Manager to Director in 2017).
- **A migration** of Salesforce Search from its legacy stack to a scalable, reliable, low-latency stack built on Solr.
- **The query-serving platform**: a large distributed serving stack with intelligent query distribution and ML model inference, scaled to 50,000 queries a second at under 20 ms across 15 data centres: billions of queries a day across 200,000 of the largest enterprise tenants in Sales, Service, Marketing and Industries.
- **An AI platform for search**: ML inference infrastructure built for search, at 20,000 requests per second and under 50 ms at p95.
- **An online experimentation platform** to A/B test ML models and query improvements.
