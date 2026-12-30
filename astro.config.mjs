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
	site: "https://zingolabs.org",
	base,
	integrations: [
		mdx(),
		// Old addresses that only forward to a new page don't belong in the sitemap.
		sitemap({
			filter: (page) => !/^\/(about|blog|zingo\/legacy)\//.test(new URL(page).pathname),
		}),
		react(),
	],

	vite: {
		plugins: [tailwindcss()],
	},
});
