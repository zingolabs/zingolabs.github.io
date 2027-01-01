import type { HelpText } from "@/data/help/en";
import type { HelpTopic, TopicSlug } from "@/lib/help";

export const es: HelpText = {
	nav: {
		main: "Principal",
		home: "Inicio de Zingo",
		blog: "Blog",
		help: "Ayuda",
		support: "Soporte",
	},
	search: {
		label: "Buscar en el centro de ayuda",
		placeholder: "Buscar en la ayuda",
		clear: "Borrar",
		one: "1 respuesta encontrada",
		many: "{n} respuestas encontradas",
		capped: "{n} respuestas encontradas; se muestran las {max} mejores",
		none: "No encontramos respuestas. Prueba con otra palabra, o",
		noneLink: "contacta al soporte",
	},
	topicPage: {
		breadcrumb: "Ruta de navegación",
		topics: "Temas de ayuda",
		back: "Inicio de ayuda",
		notFound: "¿No encontraste tu respuesta?",
		contact: "Contactar al soporte",
	},
	home: {
		title: "Centro de ayuda de Zingo, la billetera privada de Zcash",
		description:
			"Respuestas sobre Zingo, la billetera privada de Zcash: primeros pasos, seguridad de tus ZEC, privacidad, respaldo, envíos e intercambios.",
		heading: "Centro de ayuda de Zingo: respuestas sobre la billetera Zcash Zingo",
		badge: "Nuevo",
		banner:
			"Intercambia ZEC: el menor costo efectivo promedio en nuestra prueba de diciembre de 2026",
		safety: {
			eyebrow: "Empieza aquí",
			title: "Cómo te protege Zingo",
			text: "Ningún banco, empresa o gobierno se interpone entre tú y tu dinero.",
			button: "Lee la guía de seguridad",
			bank: {
				title: "Cuando tu banco quiebra",
				text: "Ningún banco guarda tus ZEC, así que siguen a salvo aunque un banco quiebre.",
			},
			frozen: {
				title: "Cuando un exchange congela tu cuenta",
				text: "En Zingo no hay ninguna cuenta que congelar. Solo tú puedes mover tus ZEC.",
			},
			tracked: {
				title: "Cuando rastrean tus pagos",
				text: "Los pagos blindados ocultan montos, remitentes y destinatarios.",
			},
			phone: {
				title: "Cuando pierdes tu teléfono",
				text: "La semilla de tu billetera te devuelve tus ZEC. Guárdala bien: nadie más puede hacerlo.",
			},
		},
		topicsTitle: "Explora por tema",
		popularTitle: "Preguntas frecuentes",
		popular: [
			{
				question: "¿Alguien puede congelar mi dinero en Zingo?",
				topic: "safety",
				id: "can-anyone-freeze-my-money-in-zingo",
			},
			{
				question: "¿Y si pierdo mi teléfono?",
				topic: "backup",
				id: "what-if-i-lose-my-phone",
			},
			{
				question: "¿Quién puede ver mi saldo y mis pagos?",
				topic: "safety",
				id: "who-can-see-my-balance-and-payments",
			},
			{
				question: "¿Cuánto cuesta un intercambio?",
				topic: "swapping",
				id: "what-does-a-swap-cost",
			},
		] as { question: string; topic: TopicSlug; id: string }[],
		contact: {
			title: "¿Todavía necesitas ayuda?",
			text: "Personas reales responden tus preguntas. Nunca te pediremos la semilla de tu billetera.",
			button: "Contactar al soporte",
		},
	},
	/* Each question is a file in src/content/help/es/, listed here by its file name. */
	topics: {
		"getting-started": {
			label: "Primeros pasos",
			card: "Cómo descargar Zingo, crear tu billetera y recibir tus primeros ZEC.",
			title:
				"Cómo empezar con Zingo | Ayuda de Zingo",
			description:
				"Descarga Zingo de forma segura, crea tu primera billetera de Zcash, respalda tu semilla y recibe tus primeros ZEC.",
			heading:
				"Cómo empezar con Zingo",
			intro:
				"Configurar Zingo toma unos minutos. El paso que nunca debes saltarte: anota la semilla de tu billetera antes de recibir ZEC.",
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
			label: "Tu seguridad",
			card: "Cómo Zingo deja tu dinero en tus manos, y cómo puedes ayudar.",
			title:
				"Cómo te protege Zingo | Ayuda de Zingo",
			description:
				"Por qué ningún banco puede perder tus ZEC en Zingo, ninguna empresa puede congelarlos y nadie puede vigilarlos, y cómo cuidar tu semilla.",
			heading:
				"Cómo te protege Zingo",
			intro:
				"Zingo deja tu dinero en tus manos, en tu propio teléfono, lejos de la vista de extraños. Ningún banco, empresa o gobierno se interpone entre tú y tu dinero, así que ninguno puede perderlo, congelarlo ni vigilarlo. Zingo es para cualquiera que quiera ese control, y sobre todo para familias y comunidades que no siempre pueden contar con un banco.",
			notice: {
				title: "Zingo nunca te pedirá la semilla de tu billetera",
				text: "Ni por correo, ni por chat, ni por teléfono. La semilla da acceso total a tus ZEC, así que no se la des a nadie, aunque la solicitud parezca oficial.",
			},
			sections: [
				{
					id: "banks",
					title: "Cuando un banco quiebra",
					questions: [
						"what-happens-to-my-money-if-a-bank-fails",
						"does-zingo-hold-my-money",
						"what-if-zingo-stopped-existing",
					],
				},
				{
					id: "frozen",
					title: "Cuando un exchange o una app de pagos congela tu cuenta",
					questions: [
						"can-anyone-freeze-my-money-in-zingo",
						"can-someone-reverse-a-payment-i-received",
						"do-i-need-to-show-id-kyc-or-have-a-bank-account-to-use-zingo",
						"can-i-send-money-to-anyone-anywhere",
					],
				},
				{
					id: "privacy",
					title: "Cuando se rastrean los pagos",
					questions: [
						"who-can-see-my-balance-and-payments",
						"what-does-zingo-know-about-me",
					],
				},
				{
					id: "yourpart",
					title: "Tu parte para estar a salvo",
					lead: "La misma libertad que deja fuera a los bancos y a otros también significa que nadie puede rescatar tu dinero por ti. La semilla de tu billetera es la llave de todo.",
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
			label: "Privacidad",
			card: "Cómo los pagos blindados, los memos y la red Nym protegen tu privacidad.",
			title:
				"Cómo Zingo mantiene privados tus pagos | Ayuda de Zingo",
			description:
				"Cómo Zcash blindado y la red Nym mantienen privados tu saldo y tus pagos, y cuándo algo es público.",
			heading:
				"Cómo Zingo mantiene privados tus pagos",
			intro:
				"En muchos países están cambiando las reglas sobre quién puede ver tu información financiera. Con Zingo, tu saldo y tus pagos son privados por defecto, vivas donde vivas. Estas respuestas explican qué queda oculto, para quién, y los pocos momentos en que algo es público.",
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
			label: "Respaldo y recuperación",
			card: "Cómo te protege la semilla de tu billetera, y cómo restaurar una billetera.",
			title:
				"Semilla, respaldo y recuperación | Ayuda de Zingo",
			description:
				"Qué son la semilla de 24 palabras y el cumpleaños de la billetera, cómo guardarlos y cómo restaurar tu billetera de Zingo.",
			heading:
				"Cómo respaldar y recuperar tu billetera",
			intro:
				"La semilla de 24 palabras de tu billetera es tu respaldo. Con ella puedes recuperar tu billetera en cualquier teléfono, aunque el anterior se pierda o se rompa.",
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
			label: "Enviar y recibir",
			card: "Cómo enviar y recibir ZEC: direcciones, memos, comisiones y confirmaciones.",
			title:
				"Cómo enviar y recibir ZEC | Ayuda de Zingo",
			description:
				"Envía y recibe ZEC con Zingo: direcciones, códigos QR, memos, comisiones, confirmaciones y pagos por la red Nym.",
			heading:
				"Cómo enviar y recibir ZEC",
			intro:
				"Enviar ZEC funciona como una transferencia bancaria pero sin banco: necesitas una dirección y un monto, y puedes agregar un mensaje privado.",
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
			label: "Intercambios",
			card: "Cómo cambiar ZEC por otras monedas, y al revés, dentro de la app.",
			title:
				"Cómo intercambiar ZEC en Zingo | Ayuda de Zingo",
			description:
				"Intercambia ZEC por Bitcoin, Ethereum y otras monedas dentro de Zingo, sin cuenta en un exchange. Comisiones, privacidad, reembolsos y pruebas.",
			heading:
				"Cómo funcionan los intercambios",
			intro:
				"Nuevo en Zingo: cambia ZEC por otras monedas, u otras monedas por ZEC, dentro de la app. Sin cuenta en un exchange y, en nuestra prueba de diciembre de 2026, con el costo efectivo promedio más bajo.",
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
			label: "Solución de problemas",
			card: "Cómo resolver rápido lo que no se ve bien.",
			title:
				"Cómo resolver problemas comunes en Zingo | Ayuda de Zingo",
			description:
				"Soluciones rápidas si tu billetera se está sincronizando, tus ZEC no aparecen, un pago está pendiente o un intercambio falló.",
			heading:
				"Cómo resolver problemas comunes",
			intro:
				"¿Algo no se ve bien? A menudo, Zingo solo necesita terminar de sincronizarse. Si eso no ayuda, reescanea la billetera. Estas respuestas explican qué pasa y cuándo contactar al soporte.",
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
		socials: "Redes",
		resources: "Recursos",
		download: "Descargar",
		legal: "Legal",
		privacyPolicy: "Política de privacidad",
		getZingo: "Consigue Zingo",
		pitch: "Una billetera de Zcash blindada para iOS, Android y computadora, creada por ZingoLabs.",
		github: "ZingoLabs en GitHub",
	},
};
