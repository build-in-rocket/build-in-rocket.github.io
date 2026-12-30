<script lang="ts">
	import { onMount } from 'svelte';

	let canvas: HTMLCanvasElement | null = null;

	onMount(() => {
		if (!canvas) return;
		const ctx = canvas.getContext('2d')!;

		const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
		if (isCoarsePointer) return;

		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		let cw = 0;
		let ch = 0;

		function resize() {
			if (!canvas) return;
			cw = window.innerWidth || 1280;
			ch = window.innerHeight || 800;
			canvas.width = Math.floor(cw * dpr);
			canvas.height = Math.floor(ch * dpr);
			canvas.style.width = cw + 'px';
			canvas.style.height = ch + 'px';
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		}
		resize();
		window.addEventListener('resize', resize, { passive: true });

		type Particle = {
			x: number;
			y: number;
			vx: number;
			vy: number;
			radius: number;
			life: number;
			maxLife: number;
			kind: 'core' | 'flame' | 'spark';
		};

		const particles: Particle[] = [];
		let lastMouseX: number | null = null;
		let lastMouseY: number | null = null;
		let exhaustRaf: number | null = null;
		let lastExhaustTime = 0;

		function spawnExhaust(x: number, y: number, dx: number, dy: number) {
			const dist = Math.hypot(dx, dy);
			if (dist < 1.5) return;
			const nx = dx / dist;
			const ny = dy / dist;
			const count = Math.min(6, Math.max(2, Math.floor(dist / 6)));

			for (let i = 0; i < count; i++) {
				const spread = (Math.random() - 0.5) * 0.75;
				const cos = Math.cos(spread);
				const sin = Math.sin(spread);
				const dirX = -(nx * cos - ny * sin);
				const dirY = -(nx * sin + ny * cos);
				const speed = 45 + Math.random() * 110 + Math.min(90, dist * 1.6);
				const roll = Math.random();
				const kind = roll < 0.28 ? 'core' : roll < 0.86 ? 'flame' : 'spark';

				particles.push({
					x: x + dirX * (3 + Math.random() * 5),
					y: y + dirY * (3 + Math.random() * 5),
					vx: dirX * speed,
					vy: dirY * speed,
					radius:
						kind === 'core'
							? 2.2 + Math.random() * 2.2
							: kind === 'flame'
							? 3.5 + Math.random() * 4.5
							: 1.2 + Math.random() * 1.6,
					life: 0,
					maxLife:
						kind === 'core'
							? 0.14 + Math.random() * 0.1
							: kind === 'flame'
							? 0.24 + Math.random() * 0.18
							: 0.3 + Math.random() * 0.2,
					kind
				});
			}

			if (particles.length > 160) {
				particles.splice(0, particles.length - 160);
			}
		}

		function tick(now: number) {
			if (lastExhaustTime === 0) lastExhaustTime = now;
			const dt = Math.min(0.05, (now - lastExhaustTime) / 1000);
			lastExhaustTime = now;

			ctx.clearRect(0, 0, cw, ch);

			for (let i = particles.length - 1; i >= 0; i--) {
				const p = particles[i];
				p.life += dt;
				if (p.life >= p.maxLife) {
					particles.splice(i, 1);
					continue;
				}
				const t = p.life / p.maxLife;
				p.x += p.vx * dt;
				p.y += p.vy * dt;
				p.vx *= 0.94;
				p.vy *= 0.94;

				const alpha = (1 - t) * (1 - t);
				const r = p.radius * (p.kind === 'flame' ? 1 - t * 0.55 : 1 - t * 0.7);
				if (r <= 0.2) continue;

				ctx.beginPath();
				ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
				if (p.kind === 'core') {
					ctx.fillStyle = `rgba(242, 240, 235, ${(alpha * 0.95).toFixed(3)})`;
				} else if (p.kind === 'flame') {
					ctx.fillStyle = `rgba(232, 100, 30, ${(alpha * 0.85).toFixed(3)})`;
				} else {
					ctx.fillStyle = `rgba(10, 10, 11, ${(alpha * 0.45).toFixed(3)})`;
				}
				ctx.fill();
			}

			if (particles.length > 0) {
				exhaustRaf = window.requestAnimationFrame(tick);
			} else {
				exhaustRaf = null;
				lastExhaustTime = 0;
			}
		}

		window.addEventListener(
			'mousemove',
			(e) => {
				const x = e.clientX;
				const y = e.clientY;
				if (lastMouseX !== null && lastMouseY !== null) {
					spawnExhaust(x, y, x - lastMouseX, y - lastMouseY);
					if (particles.length > 0 && !exhaustRaf) {
						exhaustRaf = window.requestAnimationFrame(tick);
					}
				}
				lastMouseX = x;
				lastMouseY = y;
			},
			{ passive: true }
		);

		window.addEventListener('mouseleave', () => {
			lastMouseX = null;
			lastMouseY = null;
		});

		return () => {
			if (exhaustRaf) window.cancelAnimationFrame(exhaustRaf);
			window.removeEventListener('resize', resize);
		};
	});
</script>

<canvas
	bind:this={canvas}
	aria-hidden="true"
	class="fixed inset-0 pointer-events-none z-[55]"
	id="cursor-exhaust-canvas"
></canvas>
