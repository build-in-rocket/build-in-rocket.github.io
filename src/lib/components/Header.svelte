<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import logo from '#lib/assets/v1-logo.png';
</script>

<header class="sticky top-0 z-50 bg-warm-white/95 border-b border-space-black/10">
	<div class="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
		<a href="#top" class="flex items-center gap-3 group">
			<span class="w-8 h-8 rounded-full overflow-hidden border border-space-black/20 flex items-center justify-center group-hover:border-rocket-orange transition-colors">
				<img src={logo} alt="Build in Rocket logo" class="w-full h-full object-cover object-center" />
			</span>
			<span class="text-[15px] font-semibold tracking-tight text-space-black">Build in Rocket</span>
		</a>

	<nav aria-label="Navigasi utama" class="flex items-center gap-4 md:gap-8">
		<a
			href="#layanan"
			class="hidden md:inline text-[14px] font-medium text-space-black/75 hover:text-space-black transition-colors"
		>
			Layanan
		</a>
		<a
			href="#proses"
			class="hidden md:inline text-[14px] font-medium text-space-black/75 hover:text-space-black transition-colors"
		>
			Proses
		</a>
		<a
			href="#proyek"
			class="hidden md:inline text-[14px] font-medium text-space-black/75 hover:text-space-black transition-colors"
		>
			Proyek
		</a>
		<a
			href="#kontak"
			class="hidden md:inline text-[14px] font-medium text-space-black/75 hover:text-space-black transition-colors"
		>
			Kontak
		</a>
		<a
			href="#kontak"
			class="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-rocket-orange text-space-black text-[13px] font-semibold tracking-wide hover:opacity-90 transition-opacity"
		>
			Mulai Proyek
			<ArrowRight class="w-4 h-4" />
		</a>
	</nav>
	</div>
</header>
