// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";

// Production serves at the domain root ("/"). PR previews are deployed to a
// subfolder on GitHub Pages (e.g. "/pr-preview/pr-12/"); the preview workflow
// sets PR_PREVIEW_PATH so Astro emits asset/link paths under that base.
const base = process.env.PR_PREVIEW_PATH || "/";

// https://astro.build/config
export default defineConfig({
	site: "https://zingolabs.github.io",
	base,
	integrations: [mdx(), sitemap(), react()],

	vite: {
		plugins: [tailwindcss()],
	},

	redirects: {
		// "/" is handled by src/pages/index.astro so the redirect respects `base`.
		"/zingo/blog": "/zingo/blog/inside-zingo-development",
	},
});
