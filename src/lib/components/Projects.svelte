<script lang="ts">
	type Project = {
		id: string;
		meta: string;
		status: string;
		title: string;
		description: string;
		image: string;
		imageAlt: string;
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
		}
	];
</script>

<section
	id="proyek"
	class="relative blueprint-grid py-20 border-t border-space-black/15 overflow-hidden"
>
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

		<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
			{#each projects as project (project.id)}
				<article
					class="rounded-md border border-space-black/15 bg-warm-white/90 backdrop-blur-sm overflow-hidden flex flex-col"
				>
					<div class="relative overflow-hidden bg-space-black/5 border-b border-space-black/10">
						<img
							src={project.image}
							alt={project.imageAlt}
							loading="lazy"
							decoding="async"
							class="w-full h-52 object-cover"
						/>
					</div>
					<div class="p-6 flex-1 flex flex-col justify-between">
						<div>
							<div class="flex items-center justify-between mb-3">
								<span
									class="text-[11px] font-semibold tracking-widest uppercase text-space-black/70"
								>
									{project.meta}
								</span>
								<span
									class="inline-flex items-center gap-1.5 text-[11px] font-semibold text-space-black"
								>
									<span class="w-1.5 h-1.5 rounded-full bg-rocket-orange"></span>
									{project.status}
								</span>
							</div>
							<h3 class="text-[20px] font-semibold tracking-tight text-space-black mb-2">
								{project.title}
							</h3>
							<p class="text-[13px] leading-relaxed font-light text-space-black/75">
								{project.description}
							</p>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
