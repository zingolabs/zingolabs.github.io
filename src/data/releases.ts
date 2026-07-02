/**
 * Resolves the latest stable and beta Android APK download links from the
 * zingo-mobile GitHub releases, at build time.
 *
 * Classification uses two agreeing signals so a mislabeled release can't slip
 * through: GitHub's `prerelease` flag AND a `beta|alpha|rc|pre` tag/name match.
 * Among a release's `.apk` assets we prefer the architecture-agnostic
 * "universal" build so the link "just works" on any device.
 *
 * If the API is unreachable or rate-limited during a build, callers fall back
 * to RELEASES_URL — the link still works, it just points at the listing.
 */
const REPO = "zingolabs/zingo-mobile";
export const RELEASES_URL = `https://github.com/${REPO}/releases`;

interface Asset {
	name: string;
	browser_download_url: string;
}
interface Release {
	tag_name: string;
	name: string | null;
	prerelease: boolean;
	draft: boolean;
	assets: Asset[];
}

export interface ApkLinks {
	stable: string | null;
	beta: string | null;
}

const BETA_RE = /beta|alpha|\brc\b|preview|pre-?release/i;
const ARCH_RE = /arm64|armeabi|v7a|v8a|x86(_64)?/i;

const isBeta = (r: Release): boolean =>
	r.prerelease || BETA_RE.test(r.tag_name) || BETA_RE.test(r.name ?? "");

/** Pick the universal `.apk` (arch-agnostic), else the first available. */
function universalApk(assets: Asset[]): string | null {
	const apks = assets.filter((a) => a.name.toLowerCase().endsWith(".apk"));
	if (apks.length === 0) return null;
	const pick =
		apks.find((a) => /universal/i.test(a.name)) ??
		apks.find((a) => !ARCH_RE.test(a.name)) ??
		apks[0];
	return pick.browser_download_url;
}

async function fetchApkLinks(): Promise<ApkLinks> {
	try {
		const headers: Record<string, string> = {
			Accept: "application/vnd.github+json",
			"User-Agent": "zingolabs-website",
		};
		// Optional: set GITHUB_TOKEN in CI to lift the unauthenticated rate limit.
		const token = process.env.GITHUB_TOKEN;
		if (token) headers.Authorization = `Bearer ${token}`;

		const res = await fetch(
			`https://api.github.com/repos/${REPO}/releases?per_page=30`,
			{ headers }
		);
		if (!res.ok) throw new Error(`GitHub API ${res.status}`);

		// GitHub returns releases newest-first, so the first match in each
		// bucket is the latest.
		const releases = (await res.json() as Release[]).filter((r) => !r.draft);
		const stable = releases.find((r) => !isBeta(r));
		const beta = releases.find((r) => isBeta(r));

		return {
			stable: stable ? universalApk(stable.assets) : null,
			beta: beta ? universalApk(beta.assets) : null,
		};
	} catch (err) {
		console.warn(
			"[downloads] Falling back to the releases page; could not resolve APK links:",
			err
		);
		return { stable: null, beta: null };
	}
}

// Memoize so both download pages share a single request per build.
let cached: Promise<ApkLinks> | null = null;
export const getApkLinks = (): Promise<ApkLinks> => (cached ??= fetchApkLinks());
