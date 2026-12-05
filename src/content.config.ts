import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Must stay in step with the `projects` collection in keystatic.config.ts.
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
