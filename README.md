# pawanagarwal.com

Personal site of Pawan Agarwal: a blog ("the garden") plus a showcase of work. Built with [Astro](https://astro.build) as a fully static site, so it can be hosted for free on Cloudflare Pages (or any static host).

> **Status: first draft.** Text highlighted in lime, and anything tagged **PLACEHOLDER**, is sample content waiting for the real thing. See [Replacing the placeholders](#replacing-the-placeholders).

## What's inside

| Page | File | What it does |
| --- | --- | --- |
| Home | `src/pages/index.astro` | Professional first: hero with a "New in Forbes" pill, numbers, "As seen in", work, featured writing, lab, Now, latest notes, and a small "Off the clock" strip last |
| Work | `src/pages/work/` | Career projects (`kind: career`) plus Talks & press (`src/data/appearances.ts`) |
| Lab | `src/pages/lab/` | Side projects and GitHub work (`kind: lab`), each with charts |
| Writing | `src/pages/blog/` | Featured pieces up top, then every post with stage/tag filters |
| Life | `src/pages/life/` | "Off the clock": travel, robotics and fun, from `src/content/life/`. Never mixed into Writing or Work |
| About | `src/pages/about.astro` | Bio, principles, timeline, contact |
| RSS / sitemap | `src/pages/rss.xml.ts`, `astro.config.mjs` | `/rss.xml` and `/sitemap-index.xml` |

Design notes:

- **Type:** Bricolage Grotesque (variable: weight, width and optical size), Instrument Serif italic for accents, JetBrains Mono for small labels. All self-hosted.
- **Colour:** warm paper and ink, with signal orange, ultramarine and lime. Light and dark themes, toggle in the header.
- **Motion:** page transitions (Astro's `<ClientRouter />`), scroll reveals, card tilt and spotlight, a trailing cursor ring, marquees. Everything respects *Reduce motion* in the OS settings.

## Working on it

Needs Node 22.23 or newer.

```sh
npm install
npm run dev       # http://localhost:4321 with live reload
npm run build     # static site into dist/
npm run preview   # serve dist/ locally
npm run check     # type-check .astro and .ts files
```

## Writing a post

Add a file to `src/content/blog/`. Use `.md` for plain posts and `.mdx` when you want interactive components. The file name becomes the URL: `my-post.md` → `/blog/my-post/`.

```md
---
title: My post
description: One sentence that shows up in lists and link previews.
pubDate: 2027-01-15
updatedDate: 2027-02-01   # optional
tags: [design, ai]
stage: seedling           # seedling | budding | evergreen
draft: false              # true = only visible in `npm run dev`
---

Write here.
```

In `.mdx` posts you can use the components in `src/components/interactive/`:

```mdx
import EasingPlayground from '../../components/interactive/EasingPlayground.astro';
import Callout from '../../components/interactive/Callout.astro';

<Callout type="tip" title="Heads up">Some aside.</Callout>
<EasingPlayground />
```

### Featuring a piece

Add `featured: 1` (lower = more prominent) to a post's front matter. Number 1 becomes the big card on Home, Writing and Work, and the "New in …" pill in the hero. Optional: `pull:` (a short line from the piece) and `points: [..]` (chips on the big card). For pieces published elsewhere, set `external:` and `source:`; for posts copied from LinkedIn, set `originally: LinkedIn`.

## Adding something personal

Add a file to `src/content/life/` with `title`, `description`, `date`, `kind` (travel, robotics, making or fun) and optional `place`. It shows up only under Life and in the small strip at the bottom of Home.

## Adding a project

Add a file to `src/content/work/` with this front matter, then write the case study below it:

```md
---
title: Project name
summary: One or two sentences, outcome first.
year: '2026'
role: Founder · Engineer
tags: [Product, AI]
color: '#FF5B23'   # card colour
order: 1           # lower comes first
kind: career       # career → Work, lab → Lab
link: https://example.com   # optional
---
```

## Replacing the placeholders

1. `src/consts.ts`: site description, city and time zone (footer clock), social links.
2. `src/pages/index.astro`: tagline and the "Now" list.
3. `src/pages/about.astro`: bio, principles, timeline, photo.
4. `src/content/work/*` and `src/content/blog/*`: delete the samples and add your own (remove `placeholder: true`).
5. `public/og.png`: the image shown when the site is shared on social media (1200×630).
6. When nothing is left, set `SHOW = false` in `src/components/DraftBadge.astro` to remove the "Draft preview" notice.

## Deploying to Cloudflare Pages

1. Create a free account at [dash.cloudflare.com](https://dash.cloudflare.com).
2. **Workers & Pages → Create → Pages → Connect to Git**, and pick this repository.
3. Build settings: framework preset **Astro**, build command `npm run build`, output directory `dist`. The Node version comes from `.node-version`.
4. Every push to the production branch deploys the live site; every other branch and pull request gets its own preview URL.
5. **Custom domain:** in the Pages project, **Custom domains → Set up a domain** → `www.pawanagarwal.com`. The simplest route is to move the domain's DNS to Cloudflare (change the nameservers at GoDaddy); the domain itself can stay registered at GoDaddy. Then add a redirect from `pawanagarwal.com` to `www.pawanagarwal.com`.
