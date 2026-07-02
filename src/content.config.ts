import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
	schema: z.object({
		featured: z.boolean().default(false),
		order: z.number(),
		title: z.string(),
		kicker: z.string(),
		short: z.string(),
		tags: z.array(z.string()),
		links: z.array(z.tuple([z.string(), z.string().url()])).default([]),
	}),
});

export const collections = { projects };
