interface IconState {
	el: HTMLElement;
	x: number;
	y: number;
	vx: number;
	vy: number;
	w: number;
	h: number;
	speed: number;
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

// Colisión elástica entre dos iconos (masas iguales, aproximados como
// círculos): si se solapan, los separa y les intercambia la componente de
// velocidad a lo largo de la normal de contacto.
function resolveIconCollision(a: IconState, b: IconState) {
	const acx = a.x + a.w / 2;
	const acy = a.y + a.h / 2;
	const bcx = b.x + b.w / 2;
	const bcy = b.y + b.h / 2;
	const dx = bcx - acx;
	const dy = bcy - acy;
	const minDist = (a.w + b.w) / 4 + (a.h + b.h) / 4;
	const dist = Math.hypot(dx, dy);
	if (dist === 0 || dist >= minDist) return;

	const nx = dx / dist;
	const ny = dy / dist;
	const overlap = minDist - dist;
	a.x -= (nx * overlap) / 2;
	a.y -= (ny * overlap) / 2;
	b.x += (nx * overlap) / 2;
	b.y += (ny * overlap) / 2;

	const avn = a.vx * nx + a.vy * ny;
	const bvn = b.vx * nx + b.vy * ny;
	const diff = bvn - avn;
	a.vx += diff * nx;
	a.vy += diff * ny;
	b.vx -= diff * nx;
	b.vy -= diff * ny;
}

// Si el icono invade el rectángulo del obstáculo, lo empuja fuera por el eje
// de menor solape (vector de traslación mínima). Así siempre sale por el borde
// más cercano con un desplazamiento pequeño — nada de teletransportarlo al
// lado opuesto, que era lo que provocaba los "saltos" ocasionales.
function resolveObstacleCollision(s: IconState, obstacle: Rect) {
	const dx = s.x + s.w / 2 - (obstacle.x + obstacle.w / 2);
	const dy = s.y + s.h / 2 - (obstacle.y + obstacle.h / 2);
	const overlapX = s.w / 2 + obstacle.w / 2 - Math.abs(dx);
	const overlapY = s.h / 2 + obstacle.h / 2 - Math.abs(dy);

	if (overlapX <= 0 || overlapY <= 0) return;

	if (overlapX < overlapY) {
		if (dx < 0) {
			s.x -= overlapX;
			s.vx = -Math.abs(s.vx);
		} else {
			s.x += overlapX;
			s.vx = Math.abs(s.vx);
		}
	} else {
		if (dy < 0) {
			s.y -= overlapY;
			s.vy = -Math.abs(s.vy);
		} else {
			s.y += overlapY;
			s.vy = Math.abs(s.vy);
		}
	}
}

export function initHeroIcons() {
	const container = document.querySelector<HTMLElement>(".hero-shapes");
	// .hero-grid envuelve texto + foto: un único obstáculo cubre ambos, así los
	// iconos rebotan en el bloque de contenido y no pasan por debajo de la foto.
	const textEl = document.querySelector<HTMLElement>(".hero-grid");
	if (!container || !textEl) return;

	const icons = [...container.querySelectorAll<HTMLElement>(".icon")];
	if (!icons.length) return;

	let bounds = container.getBoundingClientRect();
	let obstacle = getTextObstacle(container, textEl);

	// Reparto homogéneo: una celda de rejilla por icono (dimensionada según el
	// aspect ratio del hero) en vez de puro azar, que tiende a amontonar.
	const aspect = bounds.width / bounds.height || 1;
	const cols = Math.max(1, Math.round(Math.sqrt(icons.length * aspect)));
	const rows = Math.max(1, Math.ceil(icons.length / cols));
	const cellW = bounds.width / cols;
	const cellH = bounds.height / rows;

	const states: IconState[] = icons.map((el, i) => {
		const w = el.offsetWidth;
		const h = el.offsetHeight;
		const cellX = (i % cols) * cellW;
		const cellY = Math.floor(i / cols) * cellH;
		const x = cellX + Math.random() * Math.max(cellW - w, 0);
		const y = cellY + Math.random() * Math.max(cellH - h, 0);
		const angle = Math.random() * Math.PI * 2;
		const speed = 16 + Math.random() * 14; // px/s
		const s: IconState = { el, x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, w, h, speed };
		resolveObstacleCollision(s, obstacle);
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

			resolveObstacleCollision(s, obstacle);
			s.x = Math.min(Math.max(s.x, 0), limitX);
			s.y = Math.min(Math.max(s.y, 0), limitY);
		}

		for (let i = 0; i < states.length; i++) {
			for (let j = i + 1; j < states.length; j++) {
				resolveIconCollision(states[i], states[j]);
			}
		}

		for (const s of states) {
			// Renormalizar la velocidad a la propia de cada icono: los choques
			// solo cambian la dirección, nunca frenan (energía constante por icono).
			const sp = Math.hypot(s.vx, s.vy);
			if (sp > 0) {
				s.vx = (s.vx / sp) * s.speed;
				s.vy = (s.vy / sp) * s.speed;
			}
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
