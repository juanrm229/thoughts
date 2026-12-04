import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  // ID catatan = nama file (harus unik di seluruh kebun), supaya [[wikilink]] pendek.
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/notes',
    generateId: ({ entry }) => entry.split('/').pop()!.replace(/\.mdx?$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    icon: z.string().default('📄'),
    subject: z.string(),
    module: z.string(),
    order: z.number().default(0),
    part: z.string().optional(),
    summary: z.string(),
    tags: z.array(z.string()).default([]),
    status: z.enum(['draft', 'growing', 'evergreen']).default('growing'),
    updated: z.coerce.date(),
    readingMinutes: z.number().optional(),
    timeline: z
      .array(z.object({ year: z.number(), label: z.string(), display: z.string().optional() }))
      .default([]),
    sources: z
      .array(z.object({ title: z.string(), author: z.string(), year: z.number().optional(), note: z.string().optional() }))
      .default([]),
    cards: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    feynman: z.string().optional(),
  }),
});

export const collections = { notes };
