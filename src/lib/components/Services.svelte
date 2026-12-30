<script lang="ts">
	import { parallax } from '#lib/attachments/parallax.ts';

	type Service = {
		id: string;
		number: string;
		title: string;
		description: string;
		image: string;
		imageAlt: string;
		thumb: string | null;
		thumbAlt: string;
		caption: string;
		badge: string;
	};

	const services: Service[] = [
		{
			id: 'company-profile',
			number: '01',
			title: 'Company Profile',
			description:
				'Halaman profil bisnis dengan hierarki editorial yang tenang, waktu muat instan, dan presentasi merek yang berwibawa.',
			image: '/images/laptop_company_profile.jpg',
			imageAlt: 'Pratinjau antarmuka Company Profile pada layar laptop',
			thumb: null,
			thumbAlt: '',
			caption: 'Antarmuka Company Profile',
			badge: 'Siap Rilis'
		},
		{
			id: 'web-app',
			number: '02',
			title: 'Web App',
			description:
				'Aplikasi web interaktif dengan alur kerja responsif, struktur kode modular, dan performa stabil untuk pengguna aktif.',
			image: '/images/laptop_web_app.jpg',
			imageAlt: 'Pratinjau antarmuka Web App pada layar laptop',
			thumb: '/images/laptop_web_app.jpg',
			thumbAlt: 'Pratinjau mini Web App',
			caption: 'Antarmuka Web App',
			badge: 'Interaktif'
		},
		{
			id: 'sistem-informasi',
			number: '03',
			title: 'Sistem Informasi',
			description:
				'Platform manajemen data internal dan otomasi alur operasional dengan kontrol akses terstruktur serta pelaporan rapi.',
			image: '/images/laptop_sistem_informasi.jpg',
			imageAlt: 'Pratinjau antarmuka Sistem Informasi pada layar laptop',
			thumb: '/images/laptop_sistem_informasi.jpg',
			thumbAlt: 'Pratinjau mini Sistem Informasi',
			caption: 'Antarmuka Sistem Informasi',
			badge: 'Terintegrasi'
		},
		{
			id: 'ecommerce',
			number: '04',
			title: 'E-Commerce',
			description:
				'Katalog produk modern dengan alur pembayaran ringkas, pencarian cepat, dan manajemen stok otomatis.',
			image: '/images/laptop_ecommerce.jpg',
			imageAlt: 'Pratinjau antarmuka E-Commerce pada layar laptop',
			thumb: null,
			thumbAlt: '',
			caption: 'Antarmuka E-Commerce',
			badge: 'Konversi Tinggi'
		}
	];

	let openIndex = $state(0);

	function toggleService(index: number) {
		openIndex = openIndex === index ? -1 : index;
	}
</script>

<section id="layanan" class="relative blueprint-grid pt-10 pb-24">
	<div class="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
		<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
			<!-- Left editorial anchor -->
			<div
				class="col-span-12 lg:col-span-3 pt-4 lg:sticky lg:top-28 parallax-layer"
				{@attach parallax(0.04)}
			>
				<div class="bg-warm-white/85 backdrop-blur-sm rounded-md p-5 lg:-ml-5">
					<span
						class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase text-space-black mb-3"
					>
						<span class="w-1.5 h-1.5 rounded-full bg-rocket-orange"></span>
						01 / Misi Peluncuran
					</span>
					<h2 class="text-[26px] leading-snug font-semibold tracking-tight text-space-black mb-4">
						Arsitektur presisi dari konsep hingga orbit.
					</h2>
					<p class="text-[14px] leading-relaxed font-light text-space-black/75 mb-8">
						Setiap proyek dirancang sebagai wahana tunggal: ringan secara struktur, tangguh di
						produksi, dan siap berkembang.
					</p>

					<div class="border-t border-space-black/15 pt-5 space-y-3">
						<div class="flex items-center justify-between text-[12px]">
							<span class="font-medium text-space-black/65 uppercase tracking-wider">Lintasan</span>
							<span class="font-semibold text-space-black">0° — 90° Vertikal</span>
						</div>
						<div class="flex items-center justify-between text-[12px]">
							<span class="font-medium text-space-black/65 uppercase tracking-wider">Fokus</span>
							<span class="font-semibold text-space-black">Web &amp; Sistem</span>
						</div>
						<div class="flex items-center justify-between text-[12px]">
							<span class="font-medium text-space-black/65 uppercase tracking-wider">
								Pendekatan
							</span>
							<span class="inline-flex items-center gap-1.5 font-semibold text-space-black">
								<span class="w-1.5 h-1.5 rounded-full bg-rocket-orange"></span>
								Custom Build
							</span>
						</div>
					</div>
				</div>
			</div>

			<!-- Center rocket silhouette background and blueprint annotations -->
			<div class="col-span-12 lg:col-span-4 flex flex-col items-center relative min-h-[520px]">
				<!-- Vertical trajectory guide line -->
				<div
					class="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-space-black/15 pointer-events-none"
				></div>

				<!-- Subtle rocket silhouette watermark (parallax) -->
				<div
					class="absolute inset-x-4 top-10 bottom-6 bg-contain bg-center bg-no-repeat opacity-[0.09] pointer-events-none select-none parallax-layer"
					{@attach parallax(0.14)}
					style="background-image: url('/images/luxury_spacecraft_silhouette.png')"
					aria-hidden="true"
				></div>

				<!-- Technical drawing dimension frame -->
				<div
					id="parallax-rocket-solid"
					class="relative z-10 w-full py-4 flex flex-col items-center"
				>
					<div
						class="px-3 py-1 rounded-full border border-space-black/20 bg-warm-white/90 backdrop-blur-sm text-[11px] font-semibold tracking-widest uppercase text-space-black/75 mb-5"
					>
						Wahana Utama
					</div>

					<div
						class="relative w-full max-w-[300px] h-[420px] flex flex-col items-center justify-between px-6 pt-3 pb-5"
					>
						<!-- Vertical height dimension ruler on left -->
						<div
							class="absolute left-0 top-3 bottom-7 flex flex-col items-center justify-between pointer-events-none"
							aria-hidden="true"
						>
							<span class="w-2 h-px bg-space-black/35"></span>
							<span class="w-px flex-1 bg-space-black/20 my-1"></span>
							<span
								class="text-[9px] font-semibold tracking-widest uppercase text-space-black/65 bg-warm-white/85 backdrop-blur-sm px-1.5 py-0.5 rounded-sm -rotate-90 whitespace-nowrap my-3"
							>
								H: 460 MM
							</span>
							<span class="w-px flex-1 bg-space-black/20 my-1"></span>
							<span class="w-2 h-px bg-space-black/35"></span>
						</div>

						<!-- Subtle technical target ring and center crosshair -->
						<div
							class="flex-1 w-full flex items-center justify-center relative pointer-events-none"
							aria-hidden="true"
						>
							<div
								class="w-52 h-52 rounded-full border border-dashed border-space-black/15 flex items-center justify-center"
							>
								<div class="w-3 h-px bg-space-black/25"></div>
								<div class="w-px h-3 bg-space-black/25 -ml-1.5"></div>
							</div>
						</div>

						<!-- Bottom width dimension annotation -->
						<div
							class="w-full max-w-[220px] mt-3 flex items-center gap-2 text-[9px] font-semibold tracking-widest uppercase text-space-black/65"
						>
							<span class="w-px h-2 bg-space-black/35"></span>
							<span class="h-px flex-1 bg-space-black/25"></span>
							<span class="bg-warm-white/85 backdrop-blur-sm px-1.5 py-0.5 rounded-sm">
								W: 260 MM
							</span>
							<span class="h-px flex-1 bg-space-black/25"></span>
							<span class="w-px h-2 bg-space-black/35"></span>
						</div>
					</div>
				</div>
			</div>

			<!-- Right: accordion service cards with laptop photo insets -->
			<div class="col-span-12 lg:col-span-5 pt-2 parallax-layer" {@attach parallax(-0.05)}>
				<div class="bg-warm-white/85 backdrop-blur-sm rounded-md p-6 lg:-mr-6">
					<div class="flex items-center justify-between mb-5">
						<span class="text-[11px] font-semibold tracking-widest uppercase text-space-black/70">
							Kapabilitas &amp; Layanan
						</span>
						<span
							class="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-space-black"
						>
							<span class="w-1.5 h-1.5 rounded-full bg-rocket-orange"></span>
							3 Spesialisasi
						</span>
					</div>

					<div
						class="border-t border-space-black/15 divide-y divide-space-black/15"
						id="services-accordion"
					>
						{#each services as service, index (service.id)}
							<div
								class="accordion-item py-5 {index === services.length - 1
									? 'border-b border-space-black/15'
									: ''}"
								data-open={openIndex === index}
							>
								<button
									type="button"
									class="accordion-trigger w-full flex items-center justify-between text-left group"
									aria-expanded={openIndex === index}
									aria-controls={`service-panel-${service.id}`}
									id={`service-trigger-${service.id}`}
									onclick={() => toggleService(index)}
								>
									<div class="flex items-center gap-4">
										<span
											class={index === 0
												? 'text-[12px] font-semibold text-space-black px-1.5 py-0.5 rounded-sm border border-rocket-orange'
												: 'text-[12px] font-semibold text-space-black/70 px-1.5 py-0.5 rounded-sm border border-space-black/20'}
										>
											{service.number}
										</span>
										<span class="text-[20px] font-semibold tracking-tight text-space-black">
											{service.title}
										</span>
									</div>
									<div class="flex items-center gap-3">
										{#if service.thumb}
											<img
												src={service.thumb}
												alt={service.thumbAlt}
												loading="lazy"
												decoding="async"
												class="w-14 h-9 object-cover rounded-sm border border-space-black/15"
											/>
										{/if}
										<span
											class="w-7 h-7 rounded-full border border-space-black/20 flex items-center justify-center shrink-0"
										>
											<svg
												width="12"
												height="12"
												viewBox="0 0 12 12"
												fill="none"
												aria-hidden="true"
											>
												<line x1="2" y1="6" x2="10" y2="6" stroke="#0A0A0B" stroke-width="1.3"
												></line>
												<line
													class="accordion-plus-v"
													x1="6"
													y1="2"
													x2="6"
													y2="10"
													stroke="#0A0A0B"
													stroke-width="1.3"
												></line>
											</svg>
										</span>
									</div>
								</button>
								<div
									class="accordion-content"
									id={`service-panel-${service.id}`}
									role="region"
									aria-labelledby={`service-trigger-${service.id}`}
								>
									<div class="accordion-inner pt-4">
										<p class="text-[14px] leading-relaxed font-light text-space-black/75 mb-4">
											{service.description}
										</p>
										<div
											class="rounded border border-space-black/15 overflow-hidden bg-space-black/5"
										>
											<img
												src={service.image}
												alt={service.imageAlt}
												loading="lazy"
												decoding="async"
												class="w-full h-44 object-cover"
											/>
											<div
												class="px-3.5 py-2.5 flex items-center justify-between bg-warm-white border-t border-space-black/10"
											>
												<span
													class="text-[11px] font-semibold tracking-wider uppercase text-space-black/70"
												>
													{service.caption}
												</span>
												<span
													class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-space-black"
												>
													<span class="w-1.5 h-1.5 rounded-full bg-rocket-orange"></span>
													{service.badge}
												</span>
											</div>
										</div>
									</div>
								</div>
							</div>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
