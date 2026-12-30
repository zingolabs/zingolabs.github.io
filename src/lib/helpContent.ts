import { getEntry } from "astro:content";
import { helpHref, helpText, TOPICS, type HelpLang } from "@/lib/help";
import { withBase } from "@/lib/withBase";

const TERMS = /(^|[^\p{L}])(Nym|[Tt]ransparent\p{L}*|Sapling|Orchard|Ironwood)/gu;

function decorate(html: string) {
	return html
		.split(/(<[^>]+>)/)
		.map((part) =>
			part.startsWith("<")
				? part.replace(/ href="(\/[^"]*)"/, (_, path) => ` href="${withBase(path)}"`)
				: part.replace(
						TERMS,
						(_, before, term) => `${before}<span class="term ${term.toLowerCase()}">${term}</span>`,
					),
		)
		.join("");
}

/** Stops the build when a listed question has no file, instead of leaving it out. */
export async function getQuestion(lang: HelpLang, id: string) {
	const entry = await getEntry("help", `${lang}/${id}`);
	if (!entry?.rendered?.html) {
		throw new Error(`Help question not found: src/content/help/${lang}/${id}.md`);
	}
	return { id, question: entry.data.question, html: decorate(entry.rendered.html) };
}

function toText(html: string) {
	return html
		.replace(/<[^>]+>/g, " ")
		.replace(/&(?:quot|#34|#x22);/gi, '"')
		.replace(/&(?:#39|#x27|apos);/gi, "'")
		.replace(/&amp;/g, "&")
		.replace(/\s+/g, " ")
		.trim();
}

/** What the search box loads. A question on two pages is listed once. */
export async function searchIndex(lang: HelpLang) {
	const seen = new Set<string>();
	const index = [];
	for (const topic of TOPICS) {
		const { label, sections } = helpText(lang).topics[topic];
		for (const section of sections) {
			for (const id of section.questions) {
				if (seen.has(id)) continue;
				seen.add(id);
				const { question, html } = await getQuestion(lang, id);
				index.push({
					question,
					label,
					text: `${section.title ?? ""} ${toText(html)}`.trim(),
					href: helpHref(lang, topic, id),
				});
			}
		}
	}
	return index;
}
