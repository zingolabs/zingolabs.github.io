import type { TopicSlug } from "@/lib/help";

export const en = {
	nav: {
		main: "Main",
		home: "Zingo home",
		blog: "Blog",
		help: "Help",
		support: "Support",
	},
	search: {
		label: "Search the help center",
		placeholder: "Search help",
	},
	home: {
		title: "Zingo Help Center: answers about the private Zcash wallet",
		description:
			"Answers about Zingo, the private Zcash wallet: getting started, keeping your ZEC safe, privacy, backups, sending and swapping ZEC.",
		heading: "Zingo Help Center: answers about the Zingo Zcash wallet",
		badge: "New",
		banner:
			"Swap ZEC in Zingo: lowest average effective swap cost in our December 2026 wallet test",
		safety: {
			eyebrow: "Start here",
			title: "How Zingo keeps you safe",
			text: "No bank, company or government sits between you and your money.",
			button: "Read the safety guide",
			bank: {
				title: "When your bank fails",
				text: "No bank holds your ZEC, so it stays safe even if a bank fails.",
			},
			frozen: {
				title: "When an exchange freezes your account",
				text: "Zingo has no account to freeze. Only you can move your ZEC.",
			},
			tracked: {
				title: "When your payments are tracked",
				text: "Shielded payments hide amounts, senders and receivers.",
			},
			phone: {
				title: "When you lose your phone",
				text: "Your wallet seed brings your ZEC back. Keep it safe: nobody else can.",
			},
		},
		topicsTitle: "Browse by topic",
		popularTitle: "Popular questions",
		popular: [
			{
				question: "Can anyone freeze my money in Zingo?",
				topic: "safety",
				id: "can-anyone-freeze-my-money-in-zingo",
			},
			{
				question: "What if I lose my phone?",
				topic: "backup",
				id: "what-if-i-lose-my-phone",
			},
			{
				question: "Who can see my balance and payments?",
				topic: "safety",
				id: "who-can-see-my-balance-and-payments",
			},
			{
				question: "What does a swap cost?",
				topic: "swapping",
				id: "what-does-a-swap-cost",
			},
		] as { question: string; topic: TopicSlug; id: string }[],
		contact: {
			title: "Still need help?",
			text: "Real people answer your questions. We will never ask for your wallet seed.",
			button: "Contact support",
		},
	},
	topics: {
		"getting-started": {
			label: "Getting started",
			card: "How to download Zingo, create your wallet and get your first ZEC.",
		},
		safety: {
			label: "Your safety",
			card: "How Zingo keeps your money in your hands, and how you can help.",
		},
		privacy: {
			label: "Privacy",
			card: "How shielded payments, memos and the Nym network keep you private.",
		},
		backup: {
			label: "Backup and recovery",
			card: "How your wallet seed protects you, and how to restore a wallet.",
		},
		sending: {
			label: "Sending and receiving",
			card: "How to send and receive ZEC: addresses, memos, fees and confirmations.",
		},
		swapping: {
			label: "Swapping",
			card: "How to swap ZEC for other coins, and back, inside the app.",
		},
		troubleshooting: {
			label: "Troubleshooting",
			card: "How to fix things quickly when something doesn't look right.",
		},
	} as Record<TopicSlug, { label: string; card: string }>,
	footer: {
		socials: "Socials",
		resources: "Resources",
		download: "Download",
		legal: "Legal",
		privacyPolicy: "Privacy Policy",
		getZingo: "Get Zingo",
		pitch: "A shielded Zcash wallet for iOS, Android and desktop, built by ZingoLabs.",
		github: "ZingoLabs on GitHub",
	},
};

export type HelpText = typeof en;
