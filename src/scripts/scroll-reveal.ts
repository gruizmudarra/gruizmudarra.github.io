export function initScrollReveal() {
	const reveals = [...document.querySelectorAll<HTMLElement>(".reveal")];
	let ioFired = false;

	const revealAll = () =>
		reveals.forEach((el) => {
			el.classList.add("in");
			el.style.transition = "none";
			el.style.opacity = "1";
			el.style.transform = "none";
		});

	const revealInView = () =>
		reveals.forEach((el) => {
			if (el.classList.contains("in")) return;
			const r = el.getBoundingClientRect();
			if (r.top < (window.innerHeight || 800) * 0.95) el.classList.add("in");
		});

	if ("IntersectionObserver" in window) {
		const io = new IntersectionObserver(
			(entries) => {
				ioFired = true;
				entries.forEach((en) => {
					if (en.isIntersecting) {
						en.target.classList.add("in");
						io.unobserve(en.target);
					}
				});
			},
			{ threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
		);
		reveals.forEach((el) => io.observe(el));
		revealInView();
		setTimeout(() => {
			if (!ioFired) revealAll();
		}, 900);
	} else {
		revealAll();
	}
}
