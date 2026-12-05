import { collection, config, fields } from "@keystatic/core";

// Local mode: edits made at /keystatic (during `bun run dev`) are written
// straight to src/content/projects as .mdx files, ready to commit.
export default config({
	storage: { kind: "local" },
	collections: {
		projects: collection({
			label: "Projects",
			slugField: "title",
			path: "src/content/projects/*",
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
		}),
	},
});
