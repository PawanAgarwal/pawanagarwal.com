import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // Digital-garden growth stage: how finished the piece is.
    stage: z.enum(['seedling', 'budding', 'evergreen']).default('seedling'),
    draft: z.boolean().default(false),
    // Marks sample content that should be replaced before launch.
    placeholder: z.boolean().default(false),
    // Posts published elsewhere: the list links out instead of to a page here.
    external: z.url().optional(),
    source: z.string().optional(),
    // Republished here from somewhere else (e.g. LinkedIn): shown as a note on the post.
    originally: z.string().optional(),
    // Standout pieces shown up top on Home, Writing and Work. Lower number = more prominent.
    featured: z.number().optional(),
    // A short line from the piece, shown on its featured card.
    pull: z.string().optional(),
    // Key ideas shown as chips on the lead featured card.
    points: z.array(z.string()).optional(),
    // Cover diagram for featured cards (see ArticleCover.astro).
    cover: z.string().optional(),
    // The work project this piece relates to, so Home can show them together.
    related: z.string().optional(),
    // Bigger theme the piece belongs to, for grouping on Writing (see THEMES in consts.ts).
    theme: z.enum(['agents', 'security', 'building', 'compute']).optional(),
  }),
});

const work = defineCollection({
  loader: glob({ base: './src/content/work', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.string(),
    role: z.string(),
    company: z.string(),
    // Big headline numbers shown on the case study.
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    tags: z.array(z.string()).default([]),
    // Card colour on the Work grid.
    color: z.string().default('#FF5B23'),
    // career = day-job work; lab = personal projects and experiments
    kind: z.enum(['career', 'lab']).default('career'),
    order: z.number().default(99),
    link: z.url().optional(),
    placeholder: z.boolean().default(false),
  }),
});

// Personal life: travel, robotics, fun. Kept apart from Writing and Work on purpose.
const life = defineCollection({
  loader: glob({ base: './src/content/life', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['travel', 'robotics', 'making', 'fun']),
    place: z.string().optional(),
    // Card colour on the Off the clock page.
    color: z.string().optional(),
    draft: z.boolean().default(false),
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { blog, work, life };
