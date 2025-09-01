import fs from "node:fs";
import path from "node:path";

const DIR = "docs/adr";
fs.mkdirSync(DIR, { recursive: true });

const title = process.argv.slice(2).join(" ") || "Untitled decision";
const slug = title
	.toLowerCase()
	.replace(/[^a-z0-9]+/g, "-")
	.replace(/(^-|-$)/g, "")
	.slice(0, 80);

const numbered = fs
	.readdirSync(DIR)
	.filter((f) => /^\d{4}-.+\.md$/.test(f))
	.sort();
const next = (
	numbered.length ? parseInt(numbered.at(-1).slice(0, 4), 10) + 1 : 1
)
	.toString()
	.padStart(4, "0");

const id = `ADR-${next}`;
const date = new Date().toISOString().slice(0, 10);
const filename = `${next}-${slug || "decision"}.md`;

let contents;
const templatePath = "templates/adr.md";
if (fs.existsSync(templatePath)) {
	contents = fs
		.readFileSync(templatePath, "utf8")
		.replaceAll("{{ID}}", id)
		.replaceAll("{{TITLE}}", title)
		.replaceAll("{{DATE}}", date);
} else {
	contents = `---
id: ${id}
title: ${title}
status: Proposed
date: ${date}
deciders: []
tags: []
supersedes: []
supersededBy: ""
---

## Context

## Decision

## Options Considered

## Consequences

## References
`;
}

const full = path.join(DIR, filename);
fs.writeFileSync(full, contents, "utf8");
console.log(`Created ${full}`);
