<script lang="ts">
	import { parallax } from '#lib/attachments/parallax.ts';
</script>

<section id="top" class="relative blueprint-grid pt-16 pb-24 min-h-screen">
	<div
		class="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 mb-6 flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold tracking-widest uppercase text-space-black/65"
	>
		<div class="flex items-center gap-3 bg-warm-white/80 backdrop-blur-sm px-2.5 py-1 rounded-sm">
			<span>+ REF 00-A</span>
			<span class="w-12 h-px bg-space-black/25"></span>
			<span>SCALE 1:24</span>
		</div>
		<div class="flex items-center gap-3 bg-warm-white/80 backdrop-blur-sm px-2.5 py-1 rounded-sm">
			<span>1280 MM</span>
			<span class="w-12 h-px bg-space-black/25"></span>
			<span>AXIS 0.0° +</span>
		</div>
	</div>

	<div class="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
		<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
			<div class="col-span-12 lg:col-span-9 parallax-layer" {@attach parallax(-0.12)}>
				<div class="inline-block bg-warm-white/80 backdrop-blur-sm rounded-md px-5 py-4 lg:-ml-5">
					<p class="text-[12px] font-semibold tracking-widest uppercase text-space-black/65 mb-5">
						Pengembang Website Independen
					</p>
					<h1
						class="text-[40px] sm:text-[56px] lg:text-[80px] leading-none font-extrabold tracking-tight text-space-black uppercase"
					>
						IDEMU,<br />SIAP MELUNCUR
					</h1>
					<p class="mt-6 text-[15px] leading-relaxed font-light text-space-black/75 max-w-[460px]">
						Rancang, dan bangun produk digital dengan presisi tinggi — dari
						konsep hingga <b class="bold italic">online</b> di internet .
					</p>
				</div>
			</div>
			<div
				class="col-span-12 lg:col-span-3 pt-6 lg:pt-0 pb-2 flex flex-col items-start lg:items-end text-left lg:text-right parallax-layer"
				{@attach parallax(-0.06)}
			>
				<div
					class="bg-warm-white/80 backdrop-blur-sm rounded-md p-4 flex flex-col items-start lg:items-end"
				>
					<p class="text-[14px] leading-relaxed font-light text-space-black/75 mb-6 max-w-[240px]">
						Merancang produk digital yang solid, aman, cepat dan tangguh.
					</p>
					<div
						class="flex items-center gap-3 text-[12px] font-semibold tracking-widest uppercase text-space-black/70"
					>
						<span>Scroll ke bawah</span>
						<span
							class="w-5 h-8 rounded-full border border-space-black/25 flex items-start justify-center pt-1.5 bg-warm-white"
						>
							<span class="w-1 h-1.5 rounded-full bg-rocket-orange scroll-dot"></span>
						</span>
					</div>
				</div>
			</div>
		</div>

		<!-- Thin technical dimension divider -->
		<div class="mt-12 relative flex items-center">
			<span class="w-1.5 h-1.5 border border-space-black/40 rotate-45 shrink-0"></span>
			<div class="h-px flex-1 bg-space-black/15"></div>
			<span
				class="px-3 py-0.5 bg-warm-white/85 backdrop-blur-sm rounded-sm text-[10px] font-semibold tracking-widest uppercase text-space-black/65"
			>
				SEC. A-A
			</span>
			<div class="h-px w-24 bg-space-black/15"></div>
			<span class="w-1.5 h-1.5 border border-space-black/40 rotate-45 shrink-0"></span>
		</div>
	</div>
</section>
