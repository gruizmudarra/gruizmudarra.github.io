export function initCarousel() {
	const track = document.getElementById("carouselTrack");
	const prev = document.getElementById("carouselPrev") as HTMLButtonElement | null;
	const next = document.getElementById("carouselNext") as HTMLButtonElement | null;
	const dotsEl = document.getElementById("carouselDots");
	if (!track || !prev || !next || !dotsEl) return;

	const slides = [...track.children];
	const total = slides.length;
	let cur = 0;

	function goTo(n: number) {
		cur = Math.max(0, Math.min(total - 1, n));
		track!.style.transform = `translateX(-${cur * 100}%)`;
		prev!.disabled = cur === 0;
		next!.disabled = cur === total - 1;
		[...dotsEl!.children].forEach((d, i) => d.classList.toggle("active", i === cur));
	}

	prev.addEventListener("click", () => goTo(cur - 1));
	next.addEventListener("click", () => goTo(cur + 1));
	dotsEl.addEventListener("click", (e) => {
		const d = (e.target as HTMLElement).closest<HTMLElement>(".carousel-dot");
		if (d && d.dataset.idx) goTo(+d.dataset.idx);
	});

	let startX = 0;
	let startY = 0;
	let isDragging = false;
	track.addEventListener(
		"touchstart",
		(e: TouchEvent) => {
			startX = e.touches[0].clientX;
			startY = e.touches[0].clientY;
			isDragging = true;
		},
		{ passive: true },
	);
	track.addEventListener(
		"touchmove",
		(e: TouchEvent) => {
			if (!isDragging) return;
			const dx = e.touches[0].clientX - startX;
			const dy = e.touches[0].clientY - startY;
			if (Math.abs(dy) > Math.abs(dx)) isDragging = false;
		},
		{ passive: true },
	);
	track.addEventListener("touchend", (e: TouchEvent) => {
		if (!isDragging) return;
		const dx = e.changedTouches[0].clientX - startX;
		if (Math.abs(dx) > 44) goTo(dx < 0 ? cur + 1 : cur - 1);
		isDragging = false;
	});

	goTo(0);
}
