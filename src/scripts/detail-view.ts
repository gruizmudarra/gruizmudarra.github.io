export function initDetailView() {
	const detailView = document.getElementById("detailView");
	const detailScroll = document.getElementById("detailScroll");
	const detailNavTitle = document.getElementById("detailNavTitle");
	const panels = [...document.querySelectorAll<HTMLElement>(".detail-panel")];
	if (!detailView || !detailScroll || !detailNavTitle || !panels.length) return;

	function openDetail(i: number, push = true) {
		const panel = panels[i];
		if (!panel) return;
		panels.forEach((p) => {
			p.hidden = p !== panel;
		});
		const title = panel.querySelector<HTMLElement>(".detail-title")?.textContent || "";

		detailNavTitle!.textContent = title;
		detailNavTitle!.classList.remove("visible");
		detailScroll!.scrollTop = 0;
		detailView!.classList.add("open");
		detailView!.setAttribute("aria-hidden", "false");
		detailView!.inert = false;
		document.body.style.overflow = "hidden";

		if (push) history.pushState({ project: i }, "", `#proyecto-${i}`);
		document.title = `${title} · Germán Ruiz`;
	}

	function closeDetail(pushState = true) {
		detailView!.classList.remove("open");
		detailView!.setAttribute("aria-hidden", "true");
		detailView!.inert = true;
		document.body.style.overflow = "";
		if (pushState) history.pushState(null, "", window.location.pathname + window.location.search);
		document.title = "Germán Ruiz · Portfolio";
	}

	detailScroll.addEventListener(
		"scroll",
		() => {
			const activeHero = document.querySelector<HTMLElement>(".detail-panel:not([hidden]) .detail-hero");
			if (!activeHero) return;
			detailNavTitle!.classList.toggle("visible", detailScroll!.scrollTop > activeHero.offsetHeight * 0.6);
		},
		{ passive: true },
	);

	document.addEventListener("click", (e) => {
		const card = (e.target as HTMLElement).closest<HTMLElement>("[data-i]");
		if (card && card.dataset.i !== undefined) openDetail(+card.dataset.i);
	});

	document.getElementById("detailBack")?.addEventListener("click", () => history.back());

	window.addEventListener("popstate", (e: PopStateEvent) => {
		const state = e.state as { project?: number } | null;
		if (detailView!.classList.contains("open")) {
			closeDetail(false);
		} else if (state && state.project !== undefined) {
			openDetail(state.project);
		}
	});

	document.addEventListener("keydown", (e) => {
		if (e.key === "Escape" && detailView!.classList.contains("open")) history.back();
	});

	const m = window.location.hash.match(/^#proyecto-(\d+)$/);
	if (m) {
		const i = parseInt(m[1], 10);
		if (panels[i]) {
			history.replaceState({ project: i }, "", window.location.href);
			openDetail(i, false);
		}
	}
}
