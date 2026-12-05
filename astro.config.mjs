// @ts-check
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// Keystatic's admin UI (/keystatic) needs a server, so it only runs under
// `astro dev`. Production builds stay fully static for GitHub Pages.
const isDev = process.argv.includes("dev");

export default defineConfig({
	site: "https://floriniulianpopescu.github.io",
	// English at /, Romanian at /ro/. Strings live in src/i18n/ui.ts.
	i18n: {
		defaultLocale: "en",
		locales: ["en", "ro"],
		routing: { prefixDefaultLocale: false },
	},
	// Old addresses of renamed pages keep working.
	redirects: {
		"/others": "/other/",
		"/ro/others": "/ro/other/",
	},
	integrations: [mdx(), react(), ...(isDev ? [keystatic()] : [])],
	vite: {
		plugins: [tailwindcss()],
		// Pre-bundling @keystatic/astro fails on Astro's virtual
		// "astro:env/server" module, so let Astro load it directly.
		optimizeDeps: { exclude: ["@keystatic/astro"] },
	},
});
