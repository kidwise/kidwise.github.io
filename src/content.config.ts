import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const thoughts = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/thoughts" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** Optional picture shown under the title, in public/, e.g. "/thoughts/my-post.jpg" */
    cover: z.string().optional(),
    /** Optional picture shown in dark mode instead */
    coverDark: z.string().optional(),
    /** What the picture shows, for people who can't see it */
    coverAlt: z.string().default(""),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    description: z.string(),
    /** Optional cover image in public/, e.g. "/projects/west-lake-dreams.jpg" */
    cover: z.string().optional(),
    /** Optional cover shown in dark mode instead, e.g. a dusk or night view */
    coverDark: z.string().optional(),
    /** Built-in illustrated card art, used when there is no cover */
    art: z.enum(["west-lake", "los-gatos"]).optional(),
    /** Where to try it. Leave out for tools with nothing to visit; the card then links to `repo`. */
    url: z.string().optional(),
    repo: z.string().optional(),
    year: z.number(),
    status: z.enum(["active", "shipped", "archived"]).default("active"),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    order: z.number().default(100),
  }).refine((d) => d.url || d.repo, { message: "A project needs a url or a repo" }),
});

export const collections = { thoughts, projects };
