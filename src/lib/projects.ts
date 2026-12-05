import { type CollectionEntry, getCollection } from "astro:content";
import type { Locale } from "../i18n/ui";

export type Project = CollectionEntry<"projects">;

/** The part of an id after the language folder: "en/my-project" → "my-project". */
export const projectSlug = (project: Project) =>
	project.id.split("/").slice(1).join("/");

/** Projects in one language, newest first. Drafts only show in dev. */
export async function getProjects(locale: Locale): Promise<Project[]> {
	const projects = await getCollection(
		"projects",
		({ id, data }) =>
			id.startsWith(`${locale}/`) && (import.meta.env.DEV || !data.draft),
	);
	return projects.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const formatDate = (date: Date, locale: Locale) =>
	date.toLocaleDateString(locale === "ro" ? "ro-RO" : "en-GB", {
		month: "long",
		year: "numeric",
	});
