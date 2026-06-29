/**
 * Prefix an internal path with Astro's configured `base`.
 *
 * In production `base` is "/", so `withBase("/zingo")` → "/zingo" (unchanged).
 * In a PR preview built with `base: "/pr-preview/pr-12/"`, the same call →
 * "/pr-preview/pr-12/zingo", which keeps in-site navigation inside the preview.
 *
 * Astro auto-prefixes bundled assets but NOT hardcoded link hrefs, so every
 * internal `href` should go through this helper.
 */
export function withBase(path: string): string {
	const base = import.meta.env.BASE_URL.replace(/\/$/, "");
	return `${base}/${path.replace(/^\//, "")}`;
}
