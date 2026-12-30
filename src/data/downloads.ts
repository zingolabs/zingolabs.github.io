import type { ImageMetadata } from "astro";
import AppStoreDownload from "@/assets/appstore-download.svg";
import PlayStoreDownload from "@/assets/playstore-download.svg";

/* ─────────────────────────────────────────────────────────────────────────
 * TODO: replace the placeholder "#" URLs below with the real ones.
 * A value of "#" renders a tasteful "Coming soon" state instead of a broken
 * link/QR, so the page is safe to ship before every channel exists.
 * ──────────────────────────────────────────────────────────────────────── */
const APP_STORE_URL = "https://apps.apple.com/us/app/zingo/id1668209531";
const PLAY_STORE_URL =
	"https://play.google.com/store/apps/details?id=org.ZingoLabs.Zingo&hl=en&referrer=utm_source%3Dzingolabs.org%26utm_medium%3Dwebsite%26utm_campaign%3Dzingo%26utm_content%3Dzingo%2Fdownload_button";

const TESTFLIGHT_URL = "https://testflight.apple.com/join/NReufRYK"; // iOS beta — public TestFlight invite link
const ANDROID_BETA_URL =
	"https://play.google.com/store/apps/details?id=org.ZingoLabs.Zingo.Beta&hl=en&referrer=utm_source%3Dzingolabs.org%26utm_medium%3Dwebsite%26utm_campaign%3Dzingo_beta%26utm_content%3Dzingo%2Fdownload%2Fbeta_button";

// Android .apk links are resolved at build time from GitHub releases — see
// src/data/releases.ts and the download pages.

/** Source repository. Per-platform repos can be set on each Platform if desired. */
export const SOURCE_CODE_URL = "https://github.com/zingolabs/zingo-mobile";

export interface StoreTarget {
	/** Distribution URL (store listing, TestFlight, beta opt-in). */
	url: string;
	/** Button label + aria text when no store badge is shown. */
	label: string;
	/** Caption shown beneath the QR code on desktop. */
	scanLabel: string;
	/** Official store badge — when present, mobile shows the badge instead of a button. */
	badge?: ImageMetadata;
	badgeAlt?: string;
	badgeHeight?: number;
	/** Button variant used when no badge is present (beta channels). */
	variant?: "default" | "secondary";
}

export interface PlatformTrack {
	store: StoreTarget;
	/**
	 * Label for the Android .apk link. Presence of this field marks the track
	 * as offering an APK; the URL itself is resolved at build time from GitHub
	 * releases (see src/data/releases.ts).
	 */
	apkLabel?: string;
}

export interface Platform {
	id: "ios" | "android";
	name: string;
	stable: PlatformTrack;
	beta: PlatformTrack;
}

export const platforms: Platform[] = [
	{
		id: "ios",
		name: "iOS",
		stable: {
			store: {
				url: APP_STORE_URL,
				label: "Download on the App Store",
				scanLabel: "Scan to download for iOS",
				badge: AppStoreDownload,
				badgeAlt: "Download on the App Store",
				badgeHeight: 83,
			},
		},
		beta: {
			store: {
				url: TESTFLIGHT_URL,
				label: "Join the iOS beta on TestFlight",
				scanLabel: "Scan to join the TestFlight beta",
				variant: "default",
			},
		},
	},
	{
		id: "android",
		name: "Android",
		stable: {
			store: {
				url: PLAY_STORE_URL,
				label: "Get it on Google Play",
				scanLabel: "Scan to download for Android",
				badge: PlayStoreDownload,
				badgeAlt: "Get it on Google Play",
				badgeHeight: 80,
			},
			apkLabel: "Download .apk",
		},
		beta: {
			store: {
				url: ANDROID_BETA_URL,
				label: "Join the Android beta",
				scanLabel: "Scan to join the Android beta",
				variant: "default",
			},
			apkLabel: "Download beta .apk",
		},
	},
];

export const desktop = {
	name: "Zingo PC",
	systems: "Windows, macOS and Linux",
	releases: { label: "Download Zingo PC", url: "https://github.com/zingolabs/zingo-pc/releases" },
	macAppStore: { label: "Mac App Store", url: "https://apps.apple.com/app/zingo-pc/id6763584326" },
	sourceCodeUrl: "https://github.com/zingolabs/zingo-pc",
};

export const isLive = (url?: string): url is string => !!url && url !== "#";
