// Mock blog metadata for the dev-only layout prototype at /prototype/blog.
// None of these posts exist. Only "Inside Zingo's development" is real.
import type { ImageMetadata } from "astro";
import clay from "@/assets/blog/clay-seedlings.png";
import fern from "@/assets/blog/fern-fiddleheads.png";
import leaf from "@/assets/blog/leaf-venation.png";
import mycelium from "@/assets/blog/mycelium.png";
import pepper from "@/assets/blog/pepper-roots.png";
import sprout from "@/assets/blog/seed-sprout.png";

export const categories = ["Announcement", "Release", "Engineering", "Interview"] as const;

export type MockPost = {
	slug: string;
	title: string;
	description: string;
	pubDate: Date;
	category: (typeof categories)[number];
	author: string;
	readingMinutes: number;
	heroImage: ImageMetadata;
};

export const mockPosts: MockPost[] = [
	{
		slug: "zingo-2-0",
		title: "Zingo 2.0 is out",
		description:
			"A rebuilt sync engine, a new send flow and shielded-by-default accounts. Here is what changed and how to upgrade.",
		pubDate: new Date("2026-08-12"),
		category: "Release",
		author: "Zingo team",
		readingMinutes: 6,
		heroImage: sprout,
	},
	{
		slug: "pepper-sync-scanning",
		title: "How pepper-sync scans the chain",
		description:
			"Pepper-sync downloads compact blocks in parallel and scans them out of order. This post walks through the scheduler and the trade-offs behind it.",
		pubDate: new Date("2026-06-03"),
		category: "Engineering",
		author: "Zingo team",
		readingMinutes: 14,
		heroImage: leaf,
	},
	{
		slug: "nu7-testnet",
		title: "Zingo joins the NU7 testnet",
		description:
			"Zingo now runs against the NU7 testnet. We explain what we are testing and how you can help.",
		pubDate: new Date("2026-04-21"),
		category: "Announcement",
		author: "Zingo team",
		readingMinutes: 4,
		heroImage: mycelium,
	},
	{
		slug: "zingo-1-12",
		title: "Release notes: Zingo 1.12",
		description:
			"Faster wallet restore, clearer fee estimates and a fix for memo encoding on Android.",
		pubDate: new Date("2026-02-10"),
		category: "Release",
		author: "Zingo team",
		readingMinutes: 3,
		heroImage: clay,
	},
	{
		slug: "designing-for-privacy",
		title: "Designing a wallet for the people who need privacy most",
		description:
			"We interviewed activists, journalists and small merchants. Their answers changed how Zingo handles addresses and receipts.",
		pubDate: new Date("2025-12-18"),
		category: "Engineering",
		author: "Zingo design",
		readingMinutes: 9,
		heroImage: fern,
	},
	{
		slug: "zingo-cli-scripting",
		title: "Scripting a shielded wallet with zingo-cli",
		description:
			"A practical guide to automating payments and exports with zingo-cli, with examples you can copy.",
		pubDate: new Date("2025-10-07"),
		category: "Engineering",
		author: "Zingo team",
		readingMinutes: 11,
		heroImage: leaf,
	},
	{
		slug: "inside-zingo-development",
		title: "Inside Zingo's development: a deep dive into the architecture",
		description:
			"An interview about the technical foundations of Zingo 2.0 and the role of pepper-sync.",
		pubDate: new Date("2025-08-19"),
		category: "Interview",
		author: "Zingo team",
		readingMinutes: 25,
		heroImage: pepper,
	},
	{
		slug: "zcash-privacy-conversation",
		title: "A conversation about Zcash privacy",
		description:
			"The team talks about unified addresses, viewing keys and why defaults matter more than options.",
		pubDate: new Date("2025-05-14"),
		category: "Interview",
		author: "Zingo team",
		readingMinutes: 18,
		heroImage: mycelium,
	},
	{
		slug: "hello-zingolabs",
		title: "Hello from Zingolabs",
		description:
			"Why we started a Zcash research lab and what we plan to publish here.",
		pubDate: new Date("2024-11-02"),
		category: "Announcement",
		author: "Zingo team",
		readingMinutes: 2,
		heroImage: clay,
	},
];
