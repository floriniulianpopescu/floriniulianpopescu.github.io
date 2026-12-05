import { collection, config, fields } from "@keystatic/core";

// One collection per language. Give a project the same title (so the same
// file name) in both, and the EN | RO switch links the two versions.
const projectCollection = (label: string, lang: "en" | "ro") =>
	collection({
		label,
		slugField: "title",
		path: `src/content/projects/${lang}/*`,
		format: { contentField: "content" },
		entryLayout: "content",
		schema: {
			title: fields.slug({ name: { label: "Title" } }),
			description: fields.text({
				label: "Description",
				multiline: true,
				validation: { length: { min: 1 } },
			}),
			date: fields.date({ label: "Date", validation: { isRequired: true } }),
			tags: fields.array(fields.text({ label: "Tag" }), {
				label: "Tags",
				itemLabel: (props) => props.value,
			}),
			link: fields.url({ label: "Link" }),
			draft: fields.checkbox({ label: "Draft", defaultValue: false }),
			content: fields.mdx({ label: "Content", extension: "mdx" }),
		},
	});

// Local mode: edits made at /keystatic (during `bun run dev`) are written
// straight to src/content/projects as .mdx files, ready to commit.
export default config({
	storage: { kind: "local" },
	collections: {
		projectsEn: projectCollection("Projects (English)", "en"),
		projectsRo: projectCollection("Projects (Romanian)", "ro"),
	},
});
