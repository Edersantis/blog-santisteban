import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

import { EDITORIAL_TOPICS } from './consts';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			seoTitle: z.string().optional(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			tags: z.array(z.string()).default([]),
			section: z.enum(['articulos', 'radar-ia']).default('articulos'),
			topic: z.enum(EDITORIAL_TOPICS).optional(),
			heroImage: z.optional(image()),
			heroAlt: z.string().optional(),
			/** Respuesta breve (2 o 3 frases) que abre la nota en un bloque «En resumen». */
			summary: z.string().optional(),
			/** Imagen para redes (1200 × 630). Si falta, se recorta la portada. */
			socialImage: z.optional(image()),
			showCover: z.boolean().default(true),
			draft: z.boolean().default(false),
			author: z.string().default('Eder Santisteban'),
			faq: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
		}),
});

export const collections = { blog };
