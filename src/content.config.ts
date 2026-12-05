import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Files sit in en/ and ro/ folders, so ids look like "en/my-project".
// Fields must stay in step with keystatic.config.ts.
const projects = defineCollection({
	loader: glob({ pattern: "**/*.mdx", base: "./src/content/projects" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		date: z.coerce.date(),
		tags: z.array(z.string()).default([]),
		link: z.string().url().nullish(),
		draft: z.boolean().default(false),
	}),
});

export const collections = { projects };
