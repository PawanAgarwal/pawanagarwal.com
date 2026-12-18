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

export const collections = { blog, work };
