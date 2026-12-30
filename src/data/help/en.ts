import type { HelpTopic, TopicSlug } from "@/lib/help";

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
		clear: "Clear",
		one: "1 answer found",
		many: "{n} answers found",
		capped: "{n} answers found, showing the best {max}",
		none: "No answers found. Try another word, or",
		noneLink: "contact support",
	},
	topicPage: {
		breadcrumb: "Breadcrumb",
		topics: "Help topics",
		back: "Help home",
		notFound: "Didn't find your answer?",
		contact: "Contact support",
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
	/* Each question is a file in src/content/help/en/, listed here by its file name. */
	topics: {
		"getting-started": {
			label: "Getting started",
			card: "How to download Zingo, create your wallet and get your first ZEC.",
			title:
				"How to get started with Zingo | Zingo Help",
			description:
				"Download Zingo safely, create your first Zcash wallet, back up your wallet seed and get your first ZEC.",
			heading:
				"How to get started with Zingo",
			intro:
				"Setting up Zingo takes a few minutes. The one step you must never skip: write down your wallet seed before you receive any ZEC.",
			sections: [
				{
					questions: [
						"how-do-i-download-zingo-safely",
						"is-there-a-desktop-version-of-zingo",
						"how-do-i-create-my-first-wallet",
						"what-should-i-do-before-i-receive-any-zec",
						"how-do-i-get-my-first-zec",
						"where-can-i-buy-zec",
						"can-i-use-zingo-on-more-than-one-device",
					],
				},
			],
		},
		safety: {
			label: "Your safety",
			card: "How Zingo keeps your money in your hands, and how you can help.",
			title:
				"How Zingo keeps you safe | Zingo Help",
			description:
				"Why no bank can lose your ZEC in Zingo, no company can freeze it and nobody can watch it, and how to keep your wallet seed safe.",
			heading:
				"How Zingo keeps you safe",
			intro:
				"Zingo keeps your money in your own hands, on your own phone, out of sight of strangers. No bank, company or government sits between you and your money, so none of them can lose it, freeze it or watch it. Zingo is for anyone who wants that control, and especially for families and communities who can't always count on a bank.",
			notice: {
				title: "Zingo will never ask for your wallet seed",
				text: "Not by email, chat or phone. Your wallet seed gives full access to your ZEC, so keep it to yourself, even when a request looks official.",
			},
			sections: [
				{
					id: "banks",
					title: "When a bank fails",
					questions: [
						"what-happens-to-my-money-if-a-bank-fails",
						"does-zingo-hold-my-money",
						"what-if-zingo-stopped-existing",
					],
				},
				{
					id: "frozen",
					title: "When an exchange or payment app freezes your account",
					questions: [
						"can-anyone-freeze-my-money-in-zingo",
						"can-someone-reverse-a-payment-i-received",
						"do-i-need-to-show-id-kyc-or-have-a-bank-account-to-use-zingo",
						"can-i-send-money-to-anyone-anywhere",
					],
				},
				{
					id: "privacy",
					title: "When payments are tracked",
					questions: [
						"who-can-see-my-balance-and-payments",
						"what-does-zingo-know-about-me",
					],
				},
				{
					id: "yourpart",
					title: "Your part in staying safe",
					lead: "The same freedom that keeps banks and others out also means nobody can rescue your money for you. Your wallet seed is the key to everything.",
					questions: [
						"what-is-a-wallet-seed",
						"how-do-i-keep-it-safe",
						"what-if-i-lose-my-wallet-seed",
						"can-zingo-support-help-me-get-my-money-back",
					],
				},
			],
		},
		privacy: {
			label: "Privacy",
			card: "How shielded payments, memos and the Nym network keep you private.",
			title:
				"How Zingo keeps your payments private | Zingo Help",
			description:
				"How shielded Zcash and the Nym network keep your balance and payments private, and when something is public.",
			heading:
				"How Zingo keeps your payments private",
			intro:
				"In many countries, the rules about who can see your financial information are changing. With Zingo, your balance and payments stay private by default, wherever you live. These answers explain what is hidden, from whom, and the few moments when something is public.",
			sections: [
				{
					questions: [
						"who-can-see-my-balance-and-payments",
						"what-are-memos-and-who-can-read-them",
						"can-someone-trace-a-payment-back-to-me",
						"what-is-the-difference-between-shielded-and-transparent-addresses",
						"which-address-should-i-give-to-people",
						"i-received-zec-on-a-transparent-address-what-now",
						"what-does-the-nym-network-do",
						"can-an-exchange-see-what-i-do-in-zingo",
						"does-zingo-use-cookies",
					],
				},
			],
		},
		backup: {
			label: "Backup and recovery",
			card: "How your wallet seed protects you, and how to restore a wallet.",
			title:
				"Wallet seed, backup and recovery | Zingo Help",
			description:
				"What your 24-word wallet seed and wallet birthday are, how to keep them safe, and how to restore your Zingo wallet.",
			heading:
				"How backup and recovery work",
			intro:
				"Your 24-word wallet seed is your backup. With it, you can get your wallet back on any phone, even if the old one is lost or broken.",
			sections: [
				{
					questions: [
						"what-is-a-wallet-seed",
						"how-do-i-keep-it-safe",
						"what-is-a-wallet-birthday",
						"how-do-i-see-my-wallet-seed-again",
						"how-do-i-restore-my-wallet-on-a-new-phone",
						"how-long-does-restoring-take",
						"what-if-i-lose-my-phone",
						"what-if-i-lose-my-wallet-seed",
						"can-i-restore-a-wallet-from-another-zcash-app-in-zingo",
					],
				},
			],
		},
		sending: {
			label: "Sending and receiving",
			card: "How to send and receive ZEC: addresses, memos, fees and confirmations.",
			title:
				"How to send and receive ZEC | Zingo Help",
			description:
				"Send and receive ZEC with Zingo: addresses, QR codes, memos, fees, confirmations and payments over the Nym network.",
			heading:
				"How sending and receiving work",
			intro:
				"Sending ZEC works like a bank transfer without the bank: you need an address and an amount, and you can add a private message.",
			sections: [
				{
					questions: [
						"how-do-i-send-zec",
						"how-do-i-receive-zec",
						"what-is-a-memo-and-how-do-i-add-one",
						"how-much-does-a-payment-cost",
						"how-long-does-a-payment-take",
						"what-is-the-address-book",
						"what-is-a-zcash-name",
						"what-is-a-tex-address",
					],
				},
			],
		},
		swapping: {
			label: "Swapping",
			card: "How to swap ZEC for other coins, and back, inside the app.",
			title:
				"How to swap ZEC in Zingo | Zingo Help",
			description:
				"Swap ZEC for Bitcoin, Ethereum and other coins inside Zingo, with no exchange account. Fees, privacy, refunds and test results.",
			heading:
				"How swapping works",
			intro:
				"New in Zingo: swap ZEC for other coins, or other coins for ZEC, right inside the app. No exchange account needed, and in our December 2026 test, the lowest average effective cost.",
			sections: [
				{
					questions: [
						"how-does-a-swap-work",
						"what-is-swapping",
						"who-handles-the-swap",
						"what-does-a-swap-cost",
						"is-a-swap-private",
						"what-if-my-swap-is-slow-or-doesnt-go-through",
						"is-there-a-minimum-amount",
					],
				},
			],
		},
		troubleshooting: {
			label: "Troubleshooting",
			card: "How to fix things quickly when something doesn't look right.",
			title:
				"How to fix common Zingo problems | Zingo Help",
			description:
				"Quick fixes when your wallet is syncing, your ZEC isn't showing, a payment is pending or a swap went wrong.",
			heading:
				"How to fix common problems",
			intro:
				"Something not looking right? Often, Zingo just needs to finish syncing. If that doesn't help, rescan your wallet. These answers explain what's going on, and when to contact support.",
			sections: [
				{
					questions: [
						"my-wallet-is-syncing-what-does-that-mean-and-can-i-still-use",
						"my-zec-isnt-showing-what-should-i-do",
						"my-payment-is-pending-is-something-wrong",
						"why-is-nym-still-connecting-when-my-wallet-is-already-synced",
						"i-sent-zec-to-the-wrong-address-can-i-get-it-back",
						"something-went-wrong-with-my-swap-what-now",
						"how-do-i-rescan-my-wallet-and-what-does-it-do",
						"how-do-i-report-a-bug",
					],
				},
			],
		},
	} as Record<TopicSlug, HelpTopic>,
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
