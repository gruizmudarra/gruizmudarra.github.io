interface IconState {
	el: HTMLElement;
	x: number;
	y: number;
	vx: number;
	vy: number;
	w: number;
	h: number;
}

interface Rect {
	x: number;
	y: number;
	w: number;
	h: number;
}

// Margen alrededor del bloque de texto que los iconos no invaden, para que
// nunca queden pegados a las letras.
const TEXT_PADDING = 14;

function getTextObstacle(container: HTMLElement, textEl: HTMLElement): Rect {
	const c = container.getBoundingClientRect();
	const t = textEl.getBoundingClientRect();
	return {
		x: t.left - c.left - TEXT_PADDING,
		y: t.top - c.top - TEXT_PADDING,
		w: t.width + TEXT_PADDING * 2,
		h: t.height + TEXT_PADDING * 2,
	};
}

// Si el icono invade el rectángulo del texto, lo empuja fuera. Solo escapa
// en horizontal si de verdad cabe al lado del texto (layout de 2 columnas
// en desktop); si no hay hueco lateral (una columna en móvil/tablet, donde
// el texto ocupa casi todo el ancho), escapa siempre en vertical, que es
// donde el hero (min-height: 100vh) siempre tiene sobra de espacio.
function resolveTextCollision(s: IconState, obstacle: Rect, bounds: DOMRect) {
	const iconCx = s.x + s.w / 2;
	const iconCy = s.y + s.h / 2;
	const obsCx = obstacle.x + obstacle.w / 2;
	const obsCy = obstacle.y + obstacle.h / 2;

	const dx = iconCx - obsCx;
	const dy = iconCy - obsCy;
	const combinedHalfW = s.w / 2 + obstacle.w / 2;
	const combinedHalfH = s.h / 2 + obstacle.h / 2;

	if (combinedHalfW - Math.abs(dx) <= 0 || combinedHalfH - Math.abs(dy) <= 0) return;

	const leftSpace = Math.max(obstacle.x, 0);
	const rightSpace = Math.max(bounds.width - (obstacle.x + obstacle.w), 0);

	if (dx < 0 && s.w <= leftSpace) {
		s.x = obstacle.x - s.w;
		s.vx = -Math.abs(s.vx);
		return;
	}
	if (dx >= 0 && s.w <= rightSpace) {
		s.x = obstacle.x + obstacle.w;
		s.vx = Math.abs(s.vx);
		return;
	}

	const topSpace = Math.max(obstacle.y, 0);
	if (dy < 0 && s.h <= topSpace) {
		s.y = obstacle.y - s.h;
		s.vy = -Math.abs(s.vy);
		return;
	}
	s.y = Math.min(obstacle.y + obstacle.h, Math.max(bounds.height - s.h, 0));
	s.vy = Math.abs(s.vy);
}

export function initHeroIcons() {
	const container = document.querySelector<HTMLElement>(".hero-shapes");
	const textEl = document.querySelector<HTMLElement>(".hero-copy");
	if (!container || !textEl) return;

	const icons = [...container.querySelectorAll<HTMLElement>(".icon")];
	if (!icons.length) return;

	let bounds = container.getBoundingClientRect();
	let obstacle = getTextObstacle(container, textEl);

	const states: IconState[] = icons.map((el) => {
		const w = el.offsetWidth;
		const h = el.offsetHeight;
		const x = Math.random() * Math.max(bounds.width - w, 0);
		const y = Math.random() * Math.max(bounds.height - h, 0);
		const angle = Math.random() * Math.PI * 2;
		const speed = 16 + Math.random() * 14; // px/s
		const s: IconState = { el, x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, w, h };
		resolveTextCollision(s, obstacle, bounds);
		el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
		return s;
	});

	// Con movimiento reducido: una única disposición estática, sin bucle de animación.
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

	let raf = 0;
	let last = performance.now();

	function tick(now: number) {
		const dt = Math.min((now - last) / 1000, 0.05);
		last = now;
		// Re-medir cada frame (no solo en resize): el alto del hero cambia con
		// el swap de webfonts, la carga de la foto, etc., sin disparar "resize".
		bounds = container!.getBoundingClientRect();
		obstacle = getTextObstacle(container!, textEl!);
		for (const s of states) {
			s.x += s.vx * dt;
			s.y += s.vy * dt;

			const limitX = Math.max(bounds.width - s.w, 0);
			const limitY = Math.max(bounds.height - s.h, 0);

			if (s.x <= 0) {
				s.x = 0;
				s.vx = Math.abs(s.vx);
			} else if (s.x >= limitX) {
				s.x = limitX;
				s.vx = -Math.abs(s.vx);
			}
			if (s.y <= 0) {
				s.y = 0;
				s.vy = Math.abs(s.vy);
			} else if (s.y >= limitY) {
				s.y = limitY;
				s.vy = -Math.abs(s.vy);
			}

			resolveTextCollision(s, obstacle, bounds);
			s.x = Math.min(Math.max(s.x, 0), limitX);
			s.y = Math.min(Math.max(s.y, 0), limitY);

			s.el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
		}
		raf = requestAnimationFrame(tick);
	}

	function start() {
		last = performance.now();
		raf = requestAnimationFrame(tick);
	}
	function stop() {
		cancelAnimationFrame(raf);
	}

	document.addEventListener("visibilitychange", () => {
		if (document.hidden) stop();
		else start();
	});

	start();
}
