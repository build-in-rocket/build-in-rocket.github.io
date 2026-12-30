<script lang="ts">
	import { onMount } from 'svelte';

	let canvas: HTMLCanvasElement | null = null;
	let {
		class: className = 'fixed inset-0 pointer-events-none z-[45]',
		id = 'shooting-stars-canvas',
		density = 1
	}: { class?: string; id?: string; density?: number } = $props();

	onMount(() => {
		if (!canvas) return;
		const ctx = canvas.getContext('2d')!;

		let rafId = 0;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		let sw = 0;
		let sh = 0;

		function resize() {
			if (!canvas) return;
			sw = window.innerWidth || 1280;
			sh = window.innerHeight || 800;
			canvas.width = Math.floor(sw * dpr);
			canvas.height = Math.floor(sh * dpr);
			canvas.style.width = sw + 'px';
			canvas.style.height = sh + 'px';
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		}
		resize();
		window.addEventListener('resize', resize, { passive: true });

		type Star = {
			x: number;
			y: number;
			vx: number;
			vy: number;
			length: number;
			life: number;
			maxLife: number;
			thickness: number;
		};

		const shootingStars: Star[] = [];
		let lastStarTime = 0;
		let nextSpawnIn = 0.15 / Math.max(1, density);

		function spawnShootingStar() {
			const goRight = Math.random() > 0.45;
			const angle = goRight ? 0.45 + Math.random() * 0.4 : Math.PI - 0.45 - Math.random() * 0.4;
			const speed = 440 + Math.random() * 360;
			shootingStars.push({
				x: Math.random() * sw,
				y: Math.random() * (sh * 0.78),
				vx: Math.cos(angle) * speed,
				vy: Math.sin(angle) * speed,
				length: 75 + Math.random() * 85,
				life: 0,
				maxLife: 0.55 + Math.random() * 0.45,
				thickness: 1.2 + Math.random() * 1.1
			});
		}

		function tick(now: number) {
			if (lastStarTime === 0) lastStarTime = now;
			const dt = Math.min(0.05, (now - lastStarTime) / 1000);
			lastStarTime = now;

			nextSpawnIn -= dt;
			if (nextSpawnIn <= 0) {
				spawnShootingStar();
				const extraChance = Math.min(0.8, 0.28 * density);
				if (Math.random() < extraChance) {
					spawnShootingStar();
				}
				if (Math.random() < extraChance * 0.5) {
					spawnShootingStar();
				}
				nextSpawnIn = (1.1 + Math.random() * 2.2) / Math.max(1, density);
			}

			ctx.clearRect(0, 0, sw, sh);

			for (let i = shootingStars.length - 1; i >= 0; i--) {
				const st = shootingStars[i];
				st.life += dt;
				if (st.life >= st.maxLife) {
					shootingStars.splice(i, 1);
					continue;
				}

				st.x += st.vx * dt;
				st.y += st.vy * dt;

				const progress = st.life / st.maxLife;
				const alpha = Math.sin(progress * Math.PI);
				const mag = Math.hypot(st.vx, st.vy) || 1;
				const tailX = st.x - (st.vx / mag) * st.length * (0.5 + 0.5 * alpha);
				const tailY = st.y - (st.vy / mag) * st.length * (0.5 + 0.5 * alpha);

				const grad = ctx.createLinearGradient(tailX, tailY, st.x, st.y);
				grad.addColorStop(0, 'rgba(232, 100, 30, 0)');
				grad.addColorStop(0.65, `rgba(232, 100, 30, ${(alpha * 0.55).toFixed(3)})`);
				grad.addColorStop(1, `rgba(232, 100, 30, ${(alpha * 0.95).toFixed(3)})`);

				ctx.strokeStyle = grad;
				ctx.lineWidth = st.thickness;
				ctx.lineCap = 'round';
				ctx.beginPath();
				ctx.moveTo(tailX, tailY);
				ctx.lineTo(st.x, st.y);
				ctx.stroke();

				ctx.beginPath();
				ctx.arc(st.x, st.y, st.thickness * 1.15, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(242, 240, 235, ${(alpha * 0.9).toFixed(3)})`;
				ctx.fill();
			}

			rafId = window.requestAnimationFrame(tick);
		}

		rafId = window.requestAnimationFrame(tick);

		return () => {
			window.cancelAnimationFrame(rafId);
			window.removeEventListener('resize', resize);
		};
	});
</script>

<canvas
	bind:this={canvas}
	aria-hidden="true"
	class={className}
	id={id}
></canvas>
