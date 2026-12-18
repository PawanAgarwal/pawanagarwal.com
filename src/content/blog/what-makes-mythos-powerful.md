---
title: 'Long tasks, not raw intelligence: what Mythos really changed'
description: 'Mythos finished a 32-step attack chain 3 times in 10. Automate atomic work, pilot mid-horizon tasks, and keep staffing long-horizon craft.'
pubDate: 2026-04-20
tags: [agents, security]
stage: budding
originally: LinkedIn
featured: 3
pull: Automate the first. Pilot the second. Staff the third.
cover: 'mythos'
related: hackerone-agentic-pentest
theme: 'agents'
points:
  - 'On benchmarks Mythos beats Opus by single digits; the real leap is chaining 30+ steps.'
  - 'It completed a 32-step, 20-hour expert attack 3 times in 10, where Opus stalled.'
  - 'Error accumulation, not intelligence, is the limit. Automate atomic work, pilot mid-horizon, staff long-horizon.'
---

We finally have our first real independent signal on Mythos's capabilities, from a UK Government cybersecurity study.

Here's what it actually tells us.

Mythos is incrementally better than Claude Opus on raw intelligence. Across standard benchmarks, it wins by single digits: 73% vs 64% on expert hacking challenges, 95% vs 93% on easier ones. A real gain, but not the kind of jump that earns a headline.

**One number captures where it truly shines (it makes all the difference): end-to-end completion of a 32-step cybersecurity task went from near-zero to \~30%.**

That's the AISI experiment: a 32-step attack that takes a human expert \~20 hours. Opus 4.6 didn't finish it; averaged 16 steps and stalled. Mythos finished the full chain in 3 out of 10 attempts.

It independently chained 4–5 separate vulnerabilities into a working root exploit, the kind of chain that normally takes a skilled human days.

Still, 3 out of 10.

That's the leap. Chaining. Keeping state across 30 steps. Not losing the thread at step 17. Recovering when step 22 fails.

## Why this matters for executives

- **Atomic tasks (under \~10 steps) are solved:** Summarize this. Extract that. Draft this reply. Migrate a handful of files. Opus already handled this. Mythos handles it slightly better. If this is your workflow, you already have the tool.
- **Mid-horizon tasks (20–30 steps) just became real:** Scoped investigations, structured migrations, bounded research, junior-analyst work. This is the new territory Mythos opens up. Genuinely useful, and narrower than the hype suggests.
- **Real end-to-end enterprise work is still going to be hard:** Software engineering isn't one task. It's hundreds of steps, stitched to thousands of things you've learned by experience: architectural instincts, production war scars, knowing which corner not to cut. A quarterly close. An incident response. A product launch. Defending a real network.

The limiting factor isn't intelligence. It's error accumulation. As task length increases, reliability drops quickly. Even when individual steps are handled well, stitching them together consistently remains hard.

The evidence is already visible: on a slightly longer attack range called Cooling Tower in the UK Gov paper, Mythos fell short, not on the exotic parts, but on the ordinary IT steps it had just aced on the 32-step task. Stretch the chain a bit further and it starts to break.

So the real question isn't "will AI replace my engineers." It's: which of your workflows are atomic, which are mid-horizon, and which are long-horizon craft?

**Automate the first. Pilot the second. Staff the third.**

Mythos is the most powerful cyber model ever built. It can now complete 30+ step tasks end-to-end, something no prior model could do at all. And it still only lands them 3 times in 10, and can't yet stretch beyond that and that it has limits. IMO, that's the key signal.
