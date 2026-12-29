import type { Attachment } from 'svelte/attachments';

export function parallax(speed: number): Attachment<Element> {
	return (element) => {
		if (!speed || typeof window === 'undefined') return;
		if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

		let ticking = false;

		const update = () => {
			ticking = false;
			const viewportH = window.innerHeight || 900;
			const rect = element.getBoundingClientRect();
			const centerOffset = rect.top + rect.height * 0.5 - viewportH * 0.5;
			const shiftY = Math.max(-42, Math.min(42, centerOffset * speed));
			(element as HTMLElement | SVGElement).style.transform =
				`translate3d(0, ${shiftY.toFixed(2)}px, 0)`;
		};

		const onScroll = () => {
			if (!ticking) {
				ticking = true;
				window.requestAnimationFrame(update);
			}
		};

		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll, { passive: true });

		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
		};
	};
}
