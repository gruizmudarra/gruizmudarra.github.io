const ROLES = [
	"ingeniero en mecatrónica",
	"desarrollador de firmware y backend en C & Rust",
	"constructor de sistemas IoT",
	"ingeniero de datos y machine learning",
];

export function initTypewriter(elId: string) {
	const el = document.getElementById(elId);
	if (!el) return;

	const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (reduce) {
		el.textContent = ROLES[0];
		return;
	}

	let r = 0;
	let c = 0;
	let deleting = false;

	function tick() {
		const word = ROLES[r];
		el!.textContent = word.slice(0, c);
		if (!deleting && c < word.length) {
			c++;
			setTimeout(tick, 65);
		} else if (!deleting && c === word.length) {
			deleting = true;
			setTimeout(tick, 1600);
		} else if (deleting && c > 0) {
			c--;
			setTimeout(tick, 32);
		} else {
			deleting = false;
			r = (r + 1) % ROLES.length;
			setTimeout(tick, 350);
		}
	}
	tick();
}
