<script lang="ts">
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

	function buildWaUrl(project: Project): string {
		const base = 'https://wa.me/6285180778247';
		const label = [project.meta, project.title].filter(Boolean).join(' — ');
		const msg = `Halo Build in Rocket, saya tertarik membuat proyek seperti "${label}".

Spesifikasi referensi:
${project.description}

Boleh kita diskusikan kebutuhan, estimasi waktu, dan biayanya?`;
		return base + '?text=' + encodeURIComponent(msg);
	}

	let modal = $state<ProjectModalApi | undefined>(undefined);
</script>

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

		<div class="flex items-center justify-between gap-4 mb-8">
			<span
				class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase text-space-black/65 bg-warm-white/85 backdrop-blur-sm px-3 py-1 rounded-sm"
			>
				<span class="w-1.5 h-1.5 rounded-full bg-rocket-orange"></span>
				4 Proyek Pilihan • Grid 2×2
			</span>
			<span
				class="hidden sm:inline-block text-[11px] font-medium text-space-black/60 bg-warm-white/85 backdrop-blur-sm px-3 py-1 rounded-sm"
			>
				Arahkan kursor pada kartu untuk aksi &amp; pratinjau
			</span>
		</div>

		<!-- 2x2 Project Grid -->
		<div id="showcase-grid" class="max-w-[880px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
			{#each projects as project (project.id)}
				<article
					class="group rounded-md border border-space-black/15 bg-warm-white/90 backdrop-blur-sm overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:bg-space-black hover:border-space-black"
				>
					<div
						class="relative overflow-hidden bg-space-black/5 border-b border-space-black/10 group-hover:border-warm-white/15 transition-colors duration-300"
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
									modal?.openPreview(project.meta, project.title, project.image, project.description)}
							>
								Lihat
							</button>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>

	<ProjectModal bind:this={modal} />
</section>
