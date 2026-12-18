---
title: 'Open-weight models and the rise of vibe hacking'
description: 'Abliteration strips a model''s refusals for a few thousand dollars with little loss of capability, putting offensive cyber skills within reach of non-experts.'
pubDate: 2026-11-15
tags: [security, ai-safety]
stage: budding
originally: LinkedIn
theme: 'security'
cover: 'abliterate'
points:
  - 'Abliteration cut an open model''s refusals from over 90% to 2–12%, with capability barely changed.'
  - 'It cost about $4,400 in compute, and modified builds were public within days.'
  - 'Defenders gain powerful testing tools, but they need governance, provenance and explicit authorization.'
---

An abliterated model is an AI model whose learned tendency to say "no" to harmful requests has been deliberately reduced or removed through a technique called abliteration—without substantially compromising its underlying capabilities.

Frontier models like Claude Opus 5.5 and GPT-6 Astra ship with sophisticated safeguards. Requests to attack systems without authorization are generally blocked or restricted. Advanced offensive cyber capabilities often require vetting and approved access.

- **Closed weights:** The provider controls access and safeguards. You can't modify model weights you can't download.
- **Open weights:** Learned refusal behavior can be embedded in downloadable model weights—and surgically removed using abliteration.

Anthropic's Frontier Red Team recently demonstrated this on Z.ai's GLM-5.3. The results are striking:

- **Refusals:** Fell from over 90% to just 2–12% across three safety benchmarks.
- **Capability:** Barely changed—identical on GPQA-Diamond, a few points lower on a tested subset of CyberGym.
- **Cost:** \~$4,400 in compute. An experienced team could reportedly do it for \~$1,200.
- **Availability:** Abliterated builds were publicly available within days of release. Anyone with sufficient infrastructure could download and run the modified model without performing abliteration themselves.

## So what? Welcome to the era of Vibe Hacking.

A DIY attacker with limited cybersecurity expertise could increasingly use natural-language prompts to direct AI agents to discover vulnerabilities, develop exploits, and attempt multi-step attack chains. What previously required specialized hacking skills is becoming easier for non-experts to attempt.

## My takeaway

We're entering an era where frontier-level offensive cyber capabilities are increasingly accessible through open-weight models—and their built-in safeguards can be modified. This changes the equation for both attackers and defenders. For cybersecurity teams, the opportunity is significant: AI-driven vulnerability discovery, exploit validation, and multi-step attack chaining. But powerful capabilities also demand stronger governance, auditability, model provenance, and explicit authorization.

Should cyber defenders embrace community-modified, abliterated models for authorized security testing? Or do the security and misuse risks outweigh the benefits?
