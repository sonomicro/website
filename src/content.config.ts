import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lang = z.enum(['is', 'en']);

const news = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    lang,
    description: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    author: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '{is,en}/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().default(10),
    icon: z.enum(['sensor', 'cloud', 'chip']).default('sensor'),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    sponsor: z
      .object({ text: z.string(), logo: z.string(), url: z.string() })
      .optional(),
  }),
});

const team = defineCollection({
  loader: glob({ pattern: '{is,en}/*.md', base: './src/content/team' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    order: z.number().default(10),
    photo: z.string(),
    linkedin: z.string().optional(),
    summary: z.string(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '{is,en}/*.md', base: './src/content/pages' }),
  schema: z.looseObject({
    title: z.string(),
    description: z.string().optional(),
  }),
});

export const collections = { news, services, team, pages };
