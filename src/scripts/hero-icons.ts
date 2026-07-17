interface IconState {
	el: HTMLElement;
	x: number;
	y: number;
	vx: number;
	vy: number;
	w: number;
	h: number;
	speed: number;
	placed: boolean;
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

// Por debajo de este ancho el contenido apila en una columna y ocupa ~93% del
// hero: esquivarlo dejaría a los iconos aplastados contra los bordes. En móvil
// pasan por detrás del contenido (más tenues, vía CSS) en vez de rebotar en él.
const OBSTACLE_MIN_WIDTH = 860;

function getTextObstacle(container: HTMLElement, textEl: HTMLElement): Rect | null {
	if (window.innerWidth < OBSTACLE_MIN_WIDTH) return null;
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
function resolveObstacleCollision(s: IconState, obstacle: Rect | null) {
	if (!obstacle) return;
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

	// Excluir iconos ocultos en móvil (display:none): offsetWidth 0 rompería el
	// reparto en grid (celdas vacías) y las colisiones. Física solo en visibles.
	const icons = [...container.querySelectorAll<HTMLElement>(".icon")].filter((el) => el.offsetWidth > 0);
	if (!icons.length) return;

	const states: IconState[] = icons.map((el) => ({
		el,
		x: 0,
		y: 0,
		vx: 0,
		vy: 0,
		w: 0,
		h: 0,
		speed: 16 + Math.random() * 14, // px/s
		placed: false,
	}));

	let bounds = { w: 0, h: 0 };
	let obstacle: Rect | null = null;
	// Los iconos ocultos por CSS (móvil) miden 0: quedan fuera de la simulación.
	let active: IconState[] = [];

	// Reparto homogéneo: una celda de rejilla por icono (dimensionada según el
	// aspect ratio del hero) en vez de puro azar, que tiende a amontonar.
	function place(s: IconState, i: number, total: number) {
		const aspect = bounds.w / bounds.h || 1;
		const cols = Math.max(1, Math.round(Math.sqrt(total * aspect)));
		const cellW = bounds.w / cols;
		const cellH = bounds.h / Math.max(1, Math.ceil(total / cols));
		s.x = (i % cols) * cellW + Math.random() * Math.max(cellW - s.w, 0);
		s.y = Math.floor(i / cols) * cellH + Math.random() * Math.max(cellH - s.h, 0);
		const angle = Math.random() * Math.PI * 2;
		s.vx = Math.cos(angle) * s.speed;
		s.vy = Math.sin(angle) * s.speed;
		s.placed = true;
		resolveObstacleCollision(s, obstacle);
	}

	// Único punto donde se lee el layout. Lo dispara un ResizeObserver, así que
	// cubre los cambios de alto que no emiten "resize" (swap de webfonts, carga
	// de la foto) sin medir en cada frame.
	function measure() {
		const c = container!.getBoundingClientRect();
		bounds = { w: c.width, h: c.height };
		obstacle = getTextObstacle(container!, textEl!);
		for (const s of states) {
			s.w = s.el.offsetWidth;
			s.h = s.el.offsetHeight;
		}
		active = states.filter((s) => s.w > 0);
		active.forEach((s, i) => {
			// Al ensanchar la ventana aparecen iconos que nunca se colocaron.
			if (!s.placed) place(s, i, active.length);
		});
	}

	measure();
	active.forEach((s, i) => {
		if (!s.placed) place(s, i, active.length);
		s.el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
	});

	const ro = new ResizeObserver(measure);
	ro.observe(container);
	ro.observe(textEl);

	// Con movimiento reducido: una única disposición estática, sin bucle de animación.
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

	let raf = 0;
	let last = performance.now();

	function tick(now: number) {
		const dt = Math.min((now - last) / 1000, 0.05);
		last = now;
		for (const s of active) {
			s.x += s.vx * dt;
			s.y += s.vy * dt;

			const limitX = Math.max(bounds.w - s.w, 0);
			const limitY = Math.max(bounds.h - s.h, 0);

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

		for (let i = 0; i < active.length; i++) {
			for (let j = i + 1; j < active.length; j++) {
				resolveIconCollision(active[i], active[j]);
			}
		}

		for (const s of active) {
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
