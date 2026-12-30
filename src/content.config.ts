import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { POST_TYPES } from './consts';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: image().optional(),
			type: z.enum(POST_TYPES),
		}),
});

const help = defineCollection({
	// One file per question, in a folder per language. The file name is the anchor.
	loader: glob({ base: './src/content/help', pattern: '**/*.md' }),
	schema: z.object({ question: z.string() }),
});

export const collections = { blog, help };
