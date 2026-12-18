---
title: 'Codex extended a real codebase where other tools stalled'
description: 'I built Langfuse''s missing prompt export and import in a weekend: 7 iterations in about 5 hours, with Codex writing the code and me reviewing it.'
pubDate: 2025-06-15
tags: [coding-agents]
stage: budding
originally: LinkedIn
theme: 'building'
cover: 'codex'
points:
  - 'Cursor and Windsurf couldn''t keep Langfuse''s TypeScript UI and backend in sync.'
  - 'Codex reasoned across the whole repo and shipped backend, auth and UI as one pull request.'
  - 'About 1 hour of agent coding and 4 hours of my review and tests. End-to-end tests are still missing.'
---

OpenAI Codex just pushed vibe coding from \~70% to \~90% reality. We're edging toward a world where, if you can think it, you can build it. No IDE, no compiler—just you, your imagination, and a prompt.

Vibe coding now has a new champion: Codex. Earlier tools shine on green-field demos, but they sputter when you ask them to refactor or extend complex, real-world codebases.

I'm a big fan of the open-source Langfuse prompt-management platform, yet it still lacks a solid prompt export / import flow. I decided to build the feature myself. I tried AI assistants Cursor and Windsurf, but they couldn't keep the TypeScript UI and backend in sync—especially with Langfuse's API-key auth.

Over the weekend I pointed Codex at the repo. It understood the architecture and generated clean, working code—backend logic, auth, and front-end UI. It just worked.

## Why this feels like a step-change

- Full-repo / multi-file reasoning
- Production-grade code, not boilerplate
- Zero local setup—no IDE, link the GitHub repo, describe the feature, wait a few minutes, and boom: a PR lands
- 7 iterations in \~5 h (Codex ≈ 1 h coding, me ≈ 4 h review + tests) with impressive quality

## What it can't do (yet)

- Run full end-to-end (E2E) tests
- Auto-install new dependencies or search the web for fixes

But let's be honest—that's coming.

**Bottom line:** Soon, for real-world applications - if you can think it, you can build it. No IDE. No compiler. Just you and your imagination.
