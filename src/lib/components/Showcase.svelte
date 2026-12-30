<script lang="ts">
	import { onMount } from 'svelte';
	import ProjectModal from '#lib/components/ProjectModal.svelte';

	type Project = {
		id: string;
		meta: string;
		status: string;
		title: string;
		description: string;
		image: string;
		imageAlt: string;
	};

	type ProjectModalApi = {
		openPreview: (category: string, title: string, imageSrc: string, spec: string) => void;
	};

	const projects: Project[] = [
		{
			id: 'company-profile',
			meta: '01 / Company Profile',
			status: 'Siap Rilis',
			title: 'Identitas & Profil Korporat',
			description:
				'Halaman editorial dengan tipografi tegas, navigasi ringkas, dan waktu muat instan di berbagai perangkat.',
			image: '/images/laptop_company_profile.jpg',
			imageAlt: 'Showcase proyek Company Profile pada layar laptop'
		},
		{
			id: 'web-app',
			meta: '02 / Web App',
			status: 'Interaktif',
			title: 'Ruang Kerja & Analitik Web',
			description:
				'Antarmuka aplikasi modular dengan alur kerja responsif dan komponen data yang mudah dipindai.',
			image: '/images/laptop_web_app.jpg',
			imageAlt: 'Showcase proyek Web App pada layar laptop'
		},
		{
			id: 'sistem-informasi',
			meta: '03 / Sistem Informasi',
			status: 'Terintegrasi',
			title: 'Portal Operasional Terpadu',
			description:
				'Pengelolaan data internal, kontrol akses terstruktur, dan pelaporan otomatis dalam satu sistem.',
			image: '/images/laptop_sistem_informasi.jpg',
			imageAlt: 'Showcase proyek Sistem Informasi pada layar laptop'
		},
		{
			id: 'ecommerce',
			meta: '04 / E-Commerce',
			status: 'Konversi Tinggi',
			title: 'Etalase & Checkout Digital',
			description:
				'Katalog produk modern dengan alur pembayaran ringkas, pencarian cepat, dan manajemen stok otomatis.',
			image: '/images/laptop_ecommerce.jpg',
			imageAlt: 'Showcase proyek E-Commerce pada layar laptop'
		}
	];

	// Duplicated for seamless horizontal loop
	const showcaseProjects = [...projects, ...projects];

	function buildWaUrl(project: Project): string {
		const base = 'https://wa.me/6285180778247';
		const label = [project.meta, project.title].filter(Boolean).join(' — ');
		const msg =
			'Halo Build in Rocket, saya tertarik membuat proyek seperti "' +
			label +
			'".' +
			'\n\nSpesifikasi referensi:\n' +
			project.description +
			'\n\nBoleh kita diskusikan kebutuhan, estimasi waktu, dan biayanya?';
		return base + '?text=' + encodeURIComponent(msg);
	}

	let viewportEl = $state<HTMLDivElement | null>(null);
	let trackEl = $state<HTMLDivElement | null>(null);
	let modal = $state<ProjectModalApi | undefined>(undefined);

	let isShowcaseHovered = $state(false);
	let isShowcaseInMiddle = $state(false);
	let isManuallyExited = $state(false);

	let isActive = $derived(isShowcaseHovered && isShowcaseInMiddle && !isManuallyExited);

	onMount(() => {
		const viewport = viewportEl;
		const track = trackEl;
		if (!viewport || !track) return;
		const vp: HTMLDivElement = viewport;
		const tr: HTMLDivElement = track;

		const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
		const autoVelocity = prefersReduced ? 0 : 46;
		let currentSpeedFactor = prefersReduced ? 0 : 1;
		let currentX = 0;
		let targetX = 0;
		let lastTime: number | null = null;
		let rafId = 0;
		let wasScrollActive = false;

		const getLoopWidth = () => tr.scrollWidth / 2;

		const normalizeX = (val: number, loopW: number) => {
			if (loopW <= 0) return val;
			return ((val % loopW) + loopW) % loopW;
		};

		const computeInMiddle = () => {
			const rect = vp.getBoundingClientRect();
			const viewportH = window.innerHeight || 900;
			const center = rect.top + rect.height * 0.5;
			return center >= viewportH * 0.22 && center <= viewportH * 0.78;
		};

		function updateActiveBorder() {
			const inMiddle = computeInMiddle();
			isShowcaseInMiddle = inMiddle;
			if (!inMiddle) {
				isManuallyExited = false;
			}
			const active = isShowcaseHovered && inMiddle && !isManuallyExited;
			if (active && !wasScrollActive) {
				const loopW = getLoopWidth();
				const norm = normalizeX(currentX, loopW);
				currentX = norm;
				targetX = norm;

				const rect = vp.getBoundingClientRect();
				const viewportH = window.innerHeight || 900;
				const centerDelta = Math.abs(rect.top + rect.height * 0.5 - viewportH * 0.5);
				if (centerDelta > 12 && vp.scrollIntoView) {
					vp.scrollIntoView({
						behavior: prefersReduced ? 'auto' : 'smooth',
						block: 'center'
					});
				}
			}
			wasScrollActive = active;
		}

		function onMouseEnter() {
			isShowcaseHovered = true;
			updateActiveBorder();
		}

		function onMouseLeave() {
			isShowcaseHovered = false;
			isManuallyExited = false;
			updateActiveBorder();
		}

		function onFocusIn() {
			isShowcaseHovered = true;
			updateActiveBorder();
		}

		function onFocusOut() {
			isShowcaseHovered = false;
			isManuallyExited = false;
			updateActiveBorder();
		}

		function onContextMenu(e: MouseEvent) {
			if (isShowcaseHovered && computeInMiddle() && !isManuallyExited) {
				e.preventDefault();
				isManuallyExited = true;
				updateActiveBorder();
			}
		}

		function onWheel(e: WheelEvent) {
			updateActiveBorder();
			if (!computeInMiddle() || isManuallyExited) return;

			const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
			if (delta === 0) return;

			e.preventDefault();
			targetX += delta;
		}

		function tickShowcase(now: number) {
			if (lastTime === null) lastTime = now;
			const dt = Math.min(0.05, (now - lastTime) / 1000);
			lastTime = now;

			const active = isShowcaseHovered && computeInMiddle() && !isManuallyExited;
			const targetFactor = !prefersReduced && !active ? 1 : 0;
			currentSpeedFactor += (targetFactor - currentSpeedFactor) * Math.min(1, dt * 8);

			if (currentSpeedFactor > 0.001) {
				targetX += autoVelocity * currentSpeedFactor * dt;
			}

			const ease = 1 - Math.pow(0.0015, dt);
			currentX += (targetX - currentX) * ease;

			const loopW = getLoopWidth();
			if (loopW > 0) {
				const renderX = normalizeX(currentX, loopW);
				tr.style.transform = `translate3d(${(-renderX).toFixed(3)}px, 0, 0)`;
				if (!active && Math.abs(targetX - currentX) < 0.05 && (currentX >= loopW || currentX < 0)) {
					currentX = renderX;
					targetX = renderX;
				}
			}

			rafId = window.requestAnimationFrame(tickShowcase);
		}

		vp.addEventListener('mouseenter', onMouseEnter);
		vp.addEventListener('mouseleave', onMouseLeave);
		vp.addEventListener('focusin', onFocusIn);
		vp.addEventListener('focusout', onFocusOut);
		vp.addEventListener('contextmenu', onContextMenu);
		vp.addEventListener('wheel', onWheel, { passive: false });
		window.addEventListener('scroll', updateActiveBorder, { passive: true });
		window.addEventListener('resize', updateActiveBorder, { passive: true });

		updateActiveBorder();
		rafId = window.requestAnimationFrame(tickShowcase);

		return () => {
			window.cancelAnimationFrame(rafId);
			vp.removeEventListener('mouseenter', onMouseEnter);
			vp.removeEventListener('mouseleave', onMouseLeave);
			vp.removeEventListener('focusin', onFocusIn);
			vp.removeEventListener('focusout', onFocusOut);
			vp.removeEventListener('contextmenu', onContextMenu);
			vp.removeEventListener('wheel', onWheel);
			window.removeEventListener('scroll', updateActiveBorder);
			window.removeEventListener('resize', updateActiveBorder);
		};
	});
</script>

<div
	class={`showcase-active-border fixed inset-0 pointer-events-none z-[60] border-[3px] border-rocket-orange transition-opacity duration-300 flex justify-center items-start ${isActive ? 'opacity-100' : 'opacity-0'}`}
	id="showcase-active-border"
	aria-hidden="true"
>
	<span class="bg-rocket-orange text-space-black text-[11px] font-bold tracking-wide px-3.5 py-1 rounded-b-md">
		Right Click to Exit
	</span>
</div>

<section id="proyek" class="relative blueprint-grid py-20 border-t border-space-black/15 overflow-hidden">
	<div class="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
		<div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
			<div class="bg-warm-white/85 backdrop-blur-sm rounded-md px-5 py-3 lg:-ml-5">
				<span
					class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase text-space-black mb-3"
				>
					<span class="w-1.5 h-1.5 rounded-full bg-rocket-orange"></span>
					03 / Proyek Pilihan
				</span>
				<h2 class="text-[40px] leading-tight font-bold tracking-tight text-space-black">
					Showcase Proyek
				</h2>
			</div>
			<p
				class="text-[14px] leading-relaxed font-light text-space-black/75 max-w-[380px] text-left lg:text-right bg-warm-white/85 backdrop-blur-sm rounded-md px-4 py-3 lg:-mr-4"
			>
				Contoh arsitektur antarmuka dan sistem digital yang dirancang untuk kejelasan, kecepatan,
				serta daya tahan jangka panjang.
			</p>
		</div>

		<div class="flex items-center justify-between gap-4 mb-6">
			<span
				class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase text-space-black/65 bg-warm-white/85 backdrop-blur-sm px-3 py-1 rounded-sm"
			>
				<span class="w-1.5 h-1.5 rounded-full bg-rocket-orange"></span>
				4 Proyek • Gulir Otomatis
			</span>
			<span
				class="hidden sm:inline-block text-[11px] font-medium text-space-black/60 bg-warm-white/85 backdrop-blur-sm px-3 py-1 rounded-sm"
			>
				Arahkan kursor &amp; scroll mouse untuk geser manual
			</span>
		</div>
	</div>

	<!-- Horizontal Autoscroller Viewport -->
	<div class="relative max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
		<!-- Subtle Left & Right Edge Fades -->
		<div
			class="pointer-events-none absolute inset-y-0 left-5 sm:left-8 lg:left-12 w-16 bg-gradient-to-r from-warm-white to-transparent z-10"
			aria-hidden="true"
		></div>
		<div
			class="pointer-events-none absolute inset-y-0 right-5 sm:right-8 lg:right-12 w-16 bg-gradient-to-l from-warm-white to-transparent z-10"
			aria-hidden="true"
		></div>

		<div
			bind:this={viewportEl}
			class={`showcase-viewport overflow-hidden ${isShowcaseInMiddle && !isManuallyExited ? 'showcase-in-middle' : ''}`}
			id="showcase-viewport"
		>
			<div bind:this={trackEl} class="showcase-track gap-8 pr-8 py-2">
				{#each showcaseProjects as project, i (i)}
					<article
						class="group w-[360px] shrink-0 rounded-md border border-space-black/15 bg-warm-white/90 backdrop-blur-sm overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:bg-space-black hover:border-rocket-orange"
					>
						<div
							class="relative overflow-hidden bg-space-black/5 border-b border-space-black/10 group-hover:border-rocket-orange/40 transition-colors duration-300"
						>
							<img
								src={project.image}
								alt={project.imageAlt}
								loading="lazy"
								decoding="async"
								class="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-[1.04]"
							/>
						</div>
						<div class="p-6 flex-1 flex flex-col justify-between">
							<div>
								<div class="flex items-center justify-between mb-3">
									<span
										class="text-[11px] font-semibold tracking-widest uppercase text-space-black/70 group-hover:text-warm-white/75 transition-colors duration-300"
									>
										{project.meta}
									</span>
									<span
										class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-space-black group-hover:text-warm-white transition-colors duration-300"
									>
										<span class="w-1.5 h-1.5 rounded-full bg-rocket-orange"></span>
										{project.status}
									</span>
								</div>
								<h3
									class="text-[20px] font-semibold tracking-tight text-space-black group-hover:text-warm-white transition-colors duration-300 mb-2"
								>
									{project.title}
								</h3>
								<p
									class="text-[13px] leading-relaxed font-light text-space-black/75 group-hover:text-warm-white/75 transition-colors duration-300"
								>
									{project.description}
								</p>
							</div>
							<div
								class="mt-5 pt-4 border-t border-space-black/10 group-hover:border-warm-white/15 flex items-center gap-2.5 opacity-0 translate-y-1.5 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300"
							>
								<a
									href={buildWaUrl(project)}
									target="_blank"
									rel="noopener noreferrer"
									class="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded bg-rocket-orange text-space-black text-[12px] font-bold tracking-wide hover:opacity-90 transition-opacity"
								>
									<span>Buat seperti ini</span>
									<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
										<path
											d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
											stroke="#0A0A0B"
											stroke-width="1.6"
											stroke-linecap="round"
											stroke-linejoin="round"
										></path>
									</svg>
								</a>
								<button
									class="project-preview-btn shrink-0 px-3.5 py-2.5 rounded bg-warm-white text-space-black text-[12px] font-semibold tracking-wide hover:bg-warm-white/90 transition-colors"
									data-project-category={project.meta}
									data-project-image={project.image}
									data-project-title={project.title}
									type="button"
									onclick={() =>
										modal?.openPreview(
											project.meta,
											project.title,
											project.image,
											project.description
										)}
								>
									Lihat
								</button>
							</div>
						</div>
						<div
							class="h-0.5 w-full bg-transparent group-hover:bg-rocket-orange transition-colors duration-300"
						></div>
					</article>
				{/each}
			</div>
		</div>
	</div>

	<ProjectModal bind:this={modal} />
</section>
