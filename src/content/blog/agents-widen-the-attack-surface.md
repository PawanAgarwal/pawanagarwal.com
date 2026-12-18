---
title: 'Agents widen the attack surface'
description: 'Because agents act, not just chat, a successful prompt injection jumps from dangerous text to dangerous transactions.'
pubDate: 2025-07-01
tags: [security, agents]
stage: seedling
originally: LinkedIn
---

It's worth adding that the threat surface is widening far beyond foundation models. Every autonomous agent we ship bundles a maze of prompt instructions, retrieval chains, and API calls. A single cleverly crafted user prompt (or poisoned context) can:

- Override those internal instructions
- Steer downstream tool calls or API actions
- Cascade bad outputs into real-world consequences

Because agents act, not just chat, the blast radius of a successful injection can jump from "dangerous text" to "dangerous transactions."

That's why AI red teaming will gain importance as agent adoption increases in enterprises.

In short: model vendors can't shoulder this alone. As agent adoption soars, robust AI Red Team programs will be as essential as traditional pen-testing is today - only the scope now spans both code and cognition.
