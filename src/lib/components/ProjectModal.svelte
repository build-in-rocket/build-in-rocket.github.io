<script lang="ts">
	import { onMount } from 'svelte';
	import ShootingStars from '#lib/components/ShootingStars.svelte';

	type Slide = {
		label: string;
		caption: string;
		transform: string;
		origin: string;
	};

	type GalleryPreset = {
		status: string;
		highlights: string[];
		slides: Slide[];
	};

	const GALLERY_PRESETS: Record<string, GalleryPreset> = {
		'01': {
			status: 'Siap Rilis',
			highlights: [
				'Hierarki tipografi editorial presisi',
				'Waktu muat instan & SEO terstruktur',
				'Presentasi merek lintas perangkat'
			],
			slides: [
				{
					label: '01 / Tampilan Utama',
					caption: 'Komposisi hero dan navigasi ringkas yang membangun wibawa merek.',
					transform: 'scale(1)',
					origin: 'center center'
				},
				{
					label: '02 / Detail Konten',
					caption: 'Struktur grid presisi untuk membaca profil layanan tanpa distraksi.',
					transform: 'scale(1.16)',
					origin: '25% 30%'
				},
				{
					label: '03 / Fokus Konversi',
					caption: 'Penempatan ajakan konsultasi yang jelas dan mudah dijangkau.',
					transform: 'scale(1.16)',
					origin: '78% 72%'
				}
			]
		},
		'02': {
			status: 'Interaktif',
			highlights: [
				'Alur kerja modular & responsif',
				'Visualisasi metrik real-time',
				'Navigasi cepat berbasis komponen'
			],
			slides: [
				{
					label: '01 / Ruang Kerja Utama',
					caption: 'Dasbor analitik terstruktur dengan pemindaian data yang cepat.',
					transform: 'scale(1)',
					origin: 'center center'
				},
				{
					label: '02 / Panel Kontrol',
					caption: 'Kontrol filter dan aksi cepat yang menjaga ritme kerja tim.',
					transform: 'scale(1.16)',
					origin: '20% 35%'
				},
				{
					label: '03 / Detail Grafik',
					caption: 'Tampilan metrik kontras tinggi untuk keputusan operasional.',
					transform: 'scale(1.16)',
					origin: '76% 42%'
				}
			]
		},
		'03': {
			status: 'Terintegrasi',
			highlights: [
				'Kontrol akses berbasis peran',
				'Pelaporan data otomatis',
				'Arsitektur basis data terpusat'
			],
			slides: [
				{
					label: '01 / Portal Terpadu',
					caption: 'Ringkasan operasional lintas divisi dalam satu layar terpusat.',
					transform: 'scale(1)',
					origin: 'center center'
				},
				{
					label: '02 / Manajemen Data',
					caption: 'Tabel dan pencarian terstruktur untuk ribuan entri harian.',
					transform: 'scale(1.16)',
					origin: '30% 45%'
				},
				{
					label: '03 / Audit & Laporan',
					caption: 'Ekspor laporan rapi dengan jejak aktivitas yang jelas.',
					transform: 'scale(1.16)',
					origin: '72% 68%'
				}
			]
		},
		'04': {
			status: 'Konversi Tinggi',
			highlights: [
				'Katalog produk & filter instan',
				'Alur checkout ringkas tanpa hambatan',
				'Sinkronisasi stok & pesanan otomatis'
			],
			slides: [
				{
					label: '01 / Etalase Produk',
					caption: 'Tampilan katalog bersih yang menonjolkan detail visual produk.',
					transform: 'scale(1)',
					origin: 'center center'
				},
				{
					label: '02 / Kartu & Varian',
					caption: 'Pemilihan varian serta tombol aksi utama yang intuitif.',
					transform: 'scale(1.16)',
					origin: '28% 52%'
				},
				{
					label: '03 / Alur Checkout',
					caption: 'Ringkasan transaksi cepat untuk memaksimalkan tingkat konversi.',
					transform: 'scale(1.16)',
					origin: '74% 60%'
				}
			]
		}
	};

	let open = $state(false);
	let activeCategory = $state('');
	let activeTitle = $state('');
	let activeImageSrc = $state('');
	let activeSpec = $state('');
	let activeSlideIndex = $state(0);
	let activePreset = $state<GalleryPreset | null>(null);

	export function buildWaUrl(category: string, title: string, spec: string): string {
		const base = 'https://wa.me/6285180778247';
		const label = [category, title].filter(Boolean).join(' — ');
		let msg = 'Halo Build in Rocket, saya tertarik membuat proyek seperti "' + label + '".';
		if (spec) {
			msg += '\n\nSpesifikasi referensi:\n' + spec;
		}
		msg += '\n\nBoleh kita diskusikan kebutuhan, estimasi waktu, dan biayanya?';
		return base + '?text=' + encodeURIComponent(msg);
	}

	export function openPreview(category: string, title: string, imageSrc: string, spec: string) {
		const key = (category || '01').slice(0, 2);
		activePreset = GALLERY_PRESETS[key] || GALLERY_PRESETS['01'];
		activeCategory = category;
		activeTitle = title;
		activeImageSrc = imageSrc;
		activeSpec = spec;
		activeSlideIndex = 0;
		open = true;
	}

	function closePreview() {
		open = false;
		activePreset = null;
	}

	function prevSlide() {
		if (!activePreset) return;
		activeSlideIndex = (activeSlideIndex - 1 + activePreset.slides.length) % activePreset.slides.length;
	}

	function nextSlide() {
		if (!activePreset) return;
		activeSlideIndex = (activeSlideIndex + 1) % activePreset.slides.length;
	}

	function goToSlide(index: number) {
		if (!activePreset) return;
		activeSlideIndex = index;
	}

	function onBackdropClick(e: MouseEvent) {
		if (e.target === e.currentTarget) closePreview();
	}

	onMount(() => {
		function onKeydown(e: KeyboardEvent) {
			if (!open) return;
			if (e.key === 'Escape') closePreview();
			if (e.key === 'ArrowLeft') prevSlide();
			if (e.key === 'ArrowRight') nextSlide();
		}
		window.addEventListener('keydown', onKeydown);
		return () => window.removeEventListener('keydown', onKeydown);
	});

	let waUrl = $derived.by(() => buildWaUrl(activeCategory, activeTitle, activeSpec));
	let currentSlide = $derived.by(() => activePreset?.slides[activeSlideIndex] || null);
	let totalSlides = $derived.by(() => activePreset?.slides.length || 0);
	let slideCounter = $derived.by(() => {
		if (!activePreset) return '01 / 01';
		const cur = String(activeSlideIndex + 1).padStart(2, '0');
		const tot = String(totalSlides).padStart(2, '0');
		return `${cur} / ${tot}`;
	});
</script>

{#if open}
	<div
		role="dialog"
		aria-modal="true"
		aria-labelledby="modal-project-title"
		class="fixed inset-0 z-[70] flex items-center justify-center bg-space-black/90 backdrop-blur-md p-6 md:p-10"
		id="project-preview-modal"
		tabindex="-1"
		onclick={onBackdropClick}
		onkeydown={(e) => {
			if (e.key === 'Escape') closePreview();
		}}
	>
		<ShootingStars class="absolute inset-0 pointer-events-none z-0" id="modal-shooting-stars-canvas" density={8} />
		<div
			class="relative z-10 w-full max-w-[1040px] max-h-[calc(100vh-3rem)] md:max-h-[calc(100vh-5rem)] rounded-md border border-rocket-orange/80 bg-space-black text-warm-white overflow-y-auto overflow-x-hidden"
		>
			<!-- Top Editorial Header -->
			<div class="px-6 md:px-8 py-5 border-b border-warm-white/15 flex items-center justify-between gap-4">
				<div class="flex items-center gap-4">
					<div>
						<div class="flex items-center gap-3 mb-1">
							<span
								class="text-[11px] font-semibold tracking-widest uppercase text-warm-white/70"
								id="modal-project-category"
							>
								{activeCategory}
							</span>
							<span class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-warm-white/90">
								<span class="w-1.5 h-1.5 rounded-full bg-rocket-orange"></span>
								<span id="modal-project-status">{activePreset?.status}</span>
							</span>
						</div>
						<h3 class="text-[22px] font-bold tracking-tight text-warm-white" id="modal-project-title">
							{activeTitle}
						</h3>
					</div>
				</div>
				<div class="flex items-center gap-3">
					<span
						class="text-[11px] font-semibold tracking-widest uppercase text-warm-white/70 border border-warm-white/20 px-3 py-1.5 rounded"
						id="modal-slide-counter"
					>
						{slideCounter}
					</span>
					<button
						class="px-3.5 py-1.5 rounded bg-warm-white text-space-black text-[12px] font-semibold tracking-wide hover:bg-warm-white/90 transition-colors"
						id="modal-close-btn"
						type="button"
						onclick={closePreview}
					>
						Tutup
					</button>
				</div>
			</div>

			<!-- Gallery Body -->
			<div class="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 bg-space-black">
				<!-- Left: Stage + Thumbnails -->
				<div class="lg:col-span-8 flex flex-col gap-4">
					<div
						class="relative rounded-md border border-warm-white/15 overflow-hidden bg-warm-white/5 h-[clamp(190px,33vh,340px)]"
					>
						<!-- Subtle Technical Corner Marks -->
						<span
							class="pointer-events-none absolute top-3 left-3 z-10 text-[11px] font-mono text-warm-white/40"
							aria-hidden="true">+</span
						>
						<span
							class="pointer-events-none absolute top-3 right-3 z-10 text-[11px] font-mono text-warm-white/40"
							aria-hidden="true">+</span
						>
						<span
							class="pointer-events-none absolute bottom-3 left-3 z-10 text-[11px] font-mono text-warm-white/40"
							aria-hidden="true">+</span
						>
						<span
							class="pointer-events-none absolute bottom-3 right-3 z-10 text-[11px] font-mono text-warm-white/40"
							aria-hidden="true">+</span
						>

						<img
							alt={`${activeTitle} — ${currentSlide?.label ?? ''}`}
							class="w-full h-full object-cover transition-all duration-300"
							id="modal-project-image"
							src={activeImageSrc}
							style:transform={currentSlide?.transform}
							style:transform-origin={currentSlide?.origin}
						/>

						<!-- Prev / Next Stage Controls -->
						<button
							aria-label="Tampilan sebelumnya"
							class="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-space-black/85 border border-warm-white/25 text-warm-white flex items-center justify-center hover:border-rocket-orange transition-colors"
							id="modal-prev-btn"
							type="button"
							onclick={prevSlide}
						>
							<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
								<path
									d="M10 3.5L5.5 8L10 12.5"
									stroke="#F2F0EB"
									stroke-width="1.6"
									stroke-linecap="round"
									stroke-linejoin="round"
								></path>
							</svg>
						</button>
						<button
							aria-label="Tampilan berikutnya"
							class="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-space-black/85 border border-warm-white/25 text-warm-white flex items-center justify-center hover:border-rocket-orange transition-colors"
							id="modal-next-btn"
							type="button"
							onclick={nextSlide}
						>
							<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
								<path
									d="M6 3.5L10.5 8L6 12.5"
									stroke="#F2F0EB"
									stroke-width="1.6"
									stroke-linecap="round"
									stroke-linejoin="round"
								></path>
							</svg>
						</button>
					</div>

					<!-- Active Slide Caption -->
					<div class="flex items-center justify-between gap-4 px-1">
						<div>
							<span
								class="text-[11px] font-semibold tracking-widest uppercase text-rocket-orange"
								id="modal-slide-label"
							>
								{currentSlide?.label}
							</span>
							<p class="text-[13px] font-light text-warm-white/80 mt-0.5" id="modal-slide-caption">
								{currentSlide?.caption}
							</p>
						</div>
					</div>

					<!-- 3-Thumbnail Strip -->
					<div class="grid grid-cols-3 gap-3" id="modal-thumbnails">
						{#each activePreset?.slides ?? [] as slide, idx (slide.label)}
							<button
								class={`group text-left rounded border overflow-hidden bg-warm-white/5 transition-all duration-200 hover:opacity-100 ${idx === activeSlideIndex ? 'border-rocket-orange opacity-100' : 'border-warm-white/15 opacity-60'}`}
								type="button"
								onclick={() => goToSlide(idx)}
							>
								<div class="aspect-[16/10] overflow-hidden">
									<img
										alt={slide.label}
										class="w-full h-full object-cover"
										src={activeImageSrc}
										style:transform={slide.transform}
										style:transform-origin={slide.origin}
									/>
								</div>
								<div
									class="px-2.5 py-1.5 bg-space-black border-t border-warm-white/10 text-[10px] font-semibold tracking-wider uppercase text-warm-white/80 truncate"
								>
									{slide.label}
								</div>
							</button>
						{/each}
					</div>
				</div>

				<!-- Right: Editorial Spec & Actions -->
				<div
					class="lg:col-span-4 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-warm-white/15 pt-5 lg:pt-0 lg:pl-7"
				>
					<div>
						<span class="block text-[11px] font-semibold tracking-widest uppercase text-warm-white/60 mb-2">
							Ringkasan Arsitektur
						</span>
						<p
							id="modal-project-spec"
							class="text-[14px] leading-relaxed font-light text-warm-white/85 mb-6"
						>
							{activeSpec}
						</p>

						<span class="block text-[11px] font-semibold tracking-widest uppercase text-warm-white/60 mb-3">
							Spesifikasi Utama
						</span>
						<ul class="space-y-2.5 text-[13px] text-warm-white/85" id="modal-project-highlights">
							{#each activePreset?.highlights ?? [] as point}
								<li class="flex items-start gap-2.5">
									<span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-rocket-orange shrink-0"></span>
									<span>{point}</span>
								</li>
							{/each}
						</ul>
					</div>

					<div class="mt-8 pt-5 border-t border-warm-white/15 flex items-center gap-2.5">
						<a
							id="modal-cta-link"
							href={waUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-rocket-orange text-space-black text-[13px] font-bold tracking-wide hover:opacity-90 transition-opacity"
							onclick={closePreview}
						>
							<span>Buat seperti ini</span>
							<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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
							id="modal-close-secondary"
							type="button"
							class="shrink-0 px-4 py-3 rounded bg-warm-white text-space-black text-[12px] font-semibold tracking-wide hover:bg-warm-white/90 transition-colors"
							onclick={closePreview}
						>
							Kembali
						</button>
					</div>
				</div>
			</div>
		</div>
	</div>
{/if}
