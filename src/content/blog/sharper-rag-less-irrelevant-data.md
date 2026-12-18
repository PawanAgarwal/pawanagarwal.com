---
title: 'Better RAG means less noise, not more data'
description: 'Irrelevant context cut accuracy by 55.9% on average across 13 models. Five lessons for building accurate agents and RAG.'
pubDate: 2025-05-15
tags: [rag, llms]
stage: budding
originally: LinkedIn
theme: 'building'
cover: 'rag'
points:
  - 'Adding irrelevant text to prompts dropped accuracy 55.9% on average (MIT study, 13 models).'
  - 'Smarter chunking, re-ranking and relevance thresholds are table stakes; reasoning doesn''t rescue bad retrieval.'
  - 'Bigger isn''t always better: some 7B models held up better than 39B and 100B ones.'
---

The secret to sharper RAG and LLM performance isn't more data, but "less irrelevant data".

I have experienced this in my work, however a recent MIT study articulated it the best - [Exploring LLM Reasoning Through Controlled Prompt Variations](https://arxiv.org/abs/2504.02111) - just tested 13 leading models by stuffing prompts with random & irrelevant data like Wikipedia, news articles and SEC-filing text.

**Result: RAG accuracy crashed 55.9% on average.**

Here are my top 5 key takeaways for Agent/RAG accuracy:

1. **Build systems to continually minimize noisy data:** Noise kills accuracy. Don't just throw more data to RAG assuming it will enhance prompt context. If additional data is not relevant to the prompt the user is asking, it will in fact hurt Agent accuracy.
2. **Investing in Prompt Engineering is mandatory** – Creating highly relevant prompt context using smarter chunking, semantic re-ranking and hard relevance thresholds are table stakes for any production-grade RAG.
3. **Reasoning prompts don't rescue bad retrieval** – chain-of-thought offers no immunity once noise dominates. 1-step or 11-step reasoning chains equally suffered accuracy drops.
4. **Bigger model isn't always better:** Don't just go with the biggest model out there. For example, 39B Mixtral and 100B Command-R lose more ground than some 7B models. Invest in researching and finding the best model for your use case.
5. **(Pro Tip) OpenAI models, esp. the latest ones, excel at sifting through noise.** Even if OpenAI isn't the best choice for your overall use-case, you will benefit from using these to optimize new prompts, and then use those prompts on other models for production use.
