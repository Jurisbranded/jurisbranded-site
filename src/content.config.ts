import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// The blog: one markdown file per post in src/content/blog/. Set draft: true to keep a post off the site.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string().default('Jeff Folkersen'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
