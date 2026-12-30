import { en, type HelpText } from "@/data/help/en";
import { withBase } from "@/lib/withBase";

export const TOPICS = [
	"getting-started",
	"safety",
	"privacy",
	"backup",
	"sending",
	"swapping",
	"troubleshooting",
] as const;
export type TopicSlug = (typeof TOPICS)[number];

export interface HelpTopic {
	label: string;
	/** The line on the topic's card on the Help home. */
	card: string;
	title: string;
	description: string;
	heading: string;
	intro: string;
	notice?: { title: string; text: string };
	sections: {
		id?: string;
		title?: string;
		lead?: string;
		questions: string[];
	}[];
}

/**
 * The published languages. Adding one takes a text file next to `en.ts` and an
 * entry here. English has no language code in its address, the others do:
 * /zingo/help/swapping/ and /zingo/help/es/swapping/.
 */
const texts = { en } satisfies Record<string, HelpText>;
export type HelpLang = keyof typeof texts;
export const HELP_LANGS = Object.keys(texts) as HelpLang[];

export function helpText(lang: HelpLang): HelpText {
	return texts[lang];
}

/** The address without `base`, for absolute URLs such as hreflang tags. */
export function helpPath(lang: HelpLang, topic?: TopicSlug) {
	const parts = ["zingo", "help"];
	if (lang !== "en") parts.push(lang);
	if (topic) parts.push(topic);
	return `/${parts.join("/")}/`;
}

export function helpHref(lang: HelpLang, topic?: TopicSlug, anchor?: string) {
	return withBase(helpPath(lang, topic)) + (anchor ? `#${anchor}` : "");
}
