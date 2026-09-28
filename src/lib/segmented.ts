export function segmented(
	group: HTMLElement,
	onSelect: (button: HTMLButtonElement, animate: boolean) => void
) {
	const thumb = group.querySelector<HTMLElement>("[data-thumb]");
	const buttons = [...group.querySelectorAll<HTMLButtonElement>("button")];
	const pressed = () =>
		buttons.find((b) => b.getAttribute("aria-pressed") === "true") ?? buttons[0];

	let placed = false;
	const place = () => {
		if (!thumb || !group.offsetWidth) return;
		const button = pressed();
		thumb.style.setProperty("--x", `${button.offsetLeft}px`);
		thumb.style.setProperty("--w", `${button.offsetWidth}px`);
		if (!placed) {
			placed = true;
			thumb.getBoundingClientRect();
			group.dataset.ready = "";
		}
	};

	const select = (button: HTMLButtonElement, animate = true) => {
		buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
		place();
		onSelect(button, animate);
	};

	buttons.forEach((b) => b.addEventListener("click", () => select(b)));
	new ResizeObserver(place).observe(group);

	return { select };
}

export function withTransition(update: () => void, animate = true) {
	const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (animate && !reduce && document.startViewTransition) {
		document.startViewTransition(update);
	} else {
		update();
	}
}
