import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				// Lesson metadata (optional so non-lesson pages like the home page still validate)
				level: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
				topic: z.string().optional(),
				// Slugs of lessons to read first, e.g. "ml-fundamentals/what-is-ml"
				prerequisites: z.array(z.string()).default([]),
			}),
		}),
	}),
};
