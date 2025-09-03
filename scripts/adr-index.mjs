import fs from "node:fs";
import path from "node:path";

const DIR = "docs/adr";
fs.mkdirSync(DIR, { recursive: true });

function readFrontmatter(md) {
	if (!md.startsWith("---")) return {};
	const end = md.indexOf("\n---", 3);
	if (end === -1) return {};
	const fm = md.slice(3, end).trim().split("\n");
	const data = {};
	for (const line of fm) {
		const m = line.match(/^(\w+):\s*(.*)$/);
		if (!m) continue;
		let [, k, v] = m;
		v = v.replace(/^["']|["']$/g, ""); // strip quotes
		data[k] = v;
	}
	return data;
}

const files = fs
	.readdirSync(DIR)
	.filter((f) => /^\d{4}-.+\.md$/.test(f))
	.sort((a, b) => a.localeCompare(b));

const items = files.map((f) => {
	const p = path.join(DIR, f);
	const raw = fs.readFileSync(p, "utf8");
	const fm = readFrontmatter(raw);
	const num = f.slice(0, 4);
	const id = fm.id || `ADR-${num}`;
	const title = fm.title || f.replace(/^\d{4}-|\.md$/g, "").replace(/-/g, " ");
	const status = fm.status || "Proposed";
	const date = fm.date || "";
	return `- [${num} – ${title}](./${f})${
		status || date ? ` — (${status}${date ? `, ${date}` : ""})` : ""
	}`;
});

const out = `# Architectural Decision Records

> This index is auto-generated. Do not edit by hand; run \`npm run adr:index\`.

${items.join("\n")}
`;

fs.writeFileSync(path.join(DIR, "README.md"), out, "utf8");
console.log("Updated docs/adr/README.md");
