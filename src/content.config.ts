import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// "owner/name" on GitHub, e.g. "sandonjacobs/queues-for-quarkus"
const repo = z.string().regex(/^[\w.-]+\/[\w.-]+$/, { error: 'Use the "owner/name" form' });

/** Long-form articles. */
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** Set this when the post first appeared elsewhere (Medium, a company blog). */
    canonicalUrl: z.url().optional(),
  }),
});

/** Short content: TILs, quick takes, links worth sharing. */
const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** For a link post: the thing being linked to. */
    link: z.url().optional(),
  }),
});

/** Demo and example repositories. The file name is the demo's id. */
const demos = defineCollection({
  loader: glob({ base: './src/content/demos', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    repo,
    summary: z.string(),
    /** Where the demo runs, if it's hosted somewhere you can try it. */
    liveUrl: z.url().optional(),
    stack: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** Pin to the top of the demos page. */
    featured: z.boolean().default(false),
  }),
});

/** Talks, with every event they were given at. */
const talks = defineCollection({
  loader: glob({ base: './src/content/talks', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    abstract: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** The talk's own demo repo, if it has one. */
    repo: repo.optional(),
    /** Other demos that go with this talk. */
    demos: z.array(reference('demos')).default([]),
    events: z
      .array(
        z.object({
          name: z.string(),
          date: z.coerce.date().optional(),
          location: z.string().optional(),
          url: z.url().optional(),
          slidesUrl: z.url().optional(),
          videoUrl: z.url().optional(),
        }),
      )
      .default([]),
    /** Latest slides, if they aren't tied to one event. */
    slidesUrl: z.url().optional(),
    videoUrl: z.url().optional(),
  }),
});

export const collections = { posts, notes, demos, talks };
