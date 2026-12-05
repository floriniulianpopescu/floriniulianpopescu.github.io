import type { Locale } from "../i18n/ui";

// What the site is built with, shown on the Others page.
type Text = Record<Locale, string>;

export interface Credit {
	name: string;
	href: string;
	what: Text;
}

export const techStack: Credit[] = [
	{
		name: "Astro",
		href: "https://astro.build",
		what: {
			en: "framework that builds every page into static HTML",
			ro: "framework-ul care generează fiecare pagină ca HTML static",
		},
	},
	{
		name: "TypeScript",
		href: "https://www.typescriptlang.org",
		what: {
			en: "strict typing for all the code",
			ro: "tipare strictă pentru tot codul",
		},
	},
	{
		name: "Tailwind CSS",
		href: "https://tailwindcss.com",
		what: {
			en: "styling, plus its Typography plugin for project pages",
			ro: "stilizare, plus pluginul Typography pentru paginile de proiect",
		},
	},
	{
		name: "MDX",
		href: "https://mdxjs.com",
		what: {
			en: "project write-ups, via Astro content collections",
			ro: "descrierile proiectelor, prin colecțiile de conținut Astro",
		},
	},
	{
		name: "Keystatic",
		href: "https://keystatic.com",
		what: {
			en: "local editor for the project entries (with React, during development only)",
			ro: "editor local pentru proiecte (cu React, doar în dezvoltare)",
		},
	},
	{
		name: "Pagefind",
		href: "https://pagefind.app",
		what: { en: "static search", ro: "căutare statică" },
	},
	{
		name: "Bun",
		href: "https://bun.sh",
		what: {
			en: "package manager and script runner",
			ro: "manager de pachete și rulare de scripturi",
		},
	},
	{
		name: "Biome",
		href: "https://biomejs.dev",
		what: {
			en: "linting and formatting, alongside astro check",
			ro: "linting și formatare, alături de astro check",
		},
	},
	{
		name: "GitHub Actions & GitHub Pages",
		href: "https://pages.github.com",
		what: {
			en: "build, deployment and hosting",
			ro: "build, publicare și găzduire",
		},
	},
	{
		name: "Fontsource",
		href: "https://fontsource.org",
		what: { en: "self-hosted fonts", ro: "fonturile, găzduite local" },
	},
	{
		name: "fontTools",
		href: "https://github.com/fonttools/fonttools",
		what: {
			en: "a small patch font adding the Romanian ț and Ț",
			ro: "un mic font suplimentar care adaugă ț și Ț",
		},
	},
	{
		name: "Simple Icons",
		href: "https://simpleicons.org",
		what: {
			en: "brand icons on the Contact page",
			ro: "iconițele platformelor de pe pagina Contact",
		},
	},
	{
		name: "SVG filters & Canvas",
		href: "https://developer.mozilla.org/en-US/docs/Web/SVG/Element/feTurbulence",
		what: {
			en: "the wobbly hover effect and the drifting background",
			ro: "efectul tremurat la hover și fundalul în mișcare",
		},
	},
];

export const fonts: Credit[] = [
	{
		name: "Gloria Hallelujah",
		href: "https://fonts.google.com/specimen/Gloria+Hallelujah",
		what: {
			en: "by Kimberly Geswein, for titles",
			ro: "de Kimberly Geswein, pentru titluri",
		},
	},
	{
		name: "Indie Flower",
		href: "https://fonts.google.com/specimen/Indie+Flower",
		what: {
			en: "by Kimberly Geswein, for body text",
			ro: "de Kimberly Geswein, pentru text",
		},
	},
];

export const catImageUrl =
	"https://www.istockphoto.com/ro/vector/desen-animat-pisica-de-dormit-gm1247824605-363403958";
