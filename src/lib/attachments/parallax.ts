import type { Attachment } from 'svelte/attachments';

export function parallax(speed: number): Attachment<Element> {
	return (element) => {
		if (!speed || speed === 0 || typeof window === 'undefined') return;
		if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

		let currentY = 0;
		let targetY = 0;
		let raf: number | null = null;

		const viewportH = () => window.innerHeight || 900;

		function computeTarget() {
			const rect = element.getBoundingClientRect();
			const centerOffset = rect.top + rect.height * 0.5 - viewportH() * 0.5;
			targetY = Math.max(-42, Math.min(42, centerOffset * speed));
		}

		function animate() {
			const diff = targetY - currentY;
			if (Math.abs(diff) > 0.05) {
				currentY += diff * 0.14;
				(element as HTMLElement | SVGElement).style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0)`;
				raf = window.requestAnimationFrame(animate);
			} else {
				currentY = targetY;
				(element as HTMLElement | SVGElement).style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0)`;
				raf = null;
			}
		}

		function onScroll() {
			computeTarget();
			if (!raf) {
				raf = window.requestAnimationFrame(animate);
			}
		}

		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });

		return () => {
			if (raf) window.cancelAnimationFrame(raf);
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	};
}
