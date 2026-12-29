<script lang="ts">
	import { parallax } from '#lib/attachments/parallax.ts';
</script>

<div class="relative w-full h-64 bg-warm-white overflow-hidden select-none">
	<!-- Subtle atmospheric sky-to-space depth behind the horizon arc -->
	<div
		class="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-warm-white/0 via-space-black/15 to-space-black/35 pointer-events-none"
	></div>

	<!-- Parallax upper trajectory arc -->
	<svg
		class="absolute inset-0 w-full h-full parallax-layer pointer-events-none"
		{@attach parallax(-0.03)}
		viewBox="0 0 1280 256"
		preserveAspectRatio="none"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
	>
		<path
			d="M-40 164C340 52 940 52 1320 164"
			stroke="#0A0A0B"
			stroke-opacity="0.16"
			stroke-width="1"
			stroke-dasharray="4 6"
		></path>
		<path
			d="M120 198C440 108 840 108 1160 198"
			stroke="#E8641E"
			stroke-opacity="0.45"
			stroke-width="1"
		></path>
		<line
			x1="640"
			y1="0"
			x2="640"
			y2="128"
			stroke="#0A0A0B"
			stroke-opacity="0.2"
			stroke-width="1"
			stroke-dasharray="3 4"
		></line>
	</svg>

	<!-- Main obsidian planetary horizon dome with orange atmospheric rim -->
	<svg
		class="absolute inset-x-0 bottom-0 w-full h-full parallax-layer pointer-events-none"
		{@attach parallax(0.04)}
		viewBox="0 0 1280 256"
		preserveAspectRatio="none"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
	>
		<path d="M-40 208C340 94 940 94 1320 208V264H-40V208Z" fill="#0A0A0B"></path>
		<path d="M-40 208C340 94 940 94 1320 208" stroke="#E8641E" stroke-width="1.5"></path>
		<path
			d="M40 220C380 122 900 122 1240 220"
			stroke="#F2F0EB"
			stroke-opacity="0.14"
			stroke-width="1"
		></path>

		<!-- Center telemetry crossing node -->
		<circle cx="640" cy="122" r="4" fill="#E8641E"></circle>
		<circle cx="640" cy="122" r="10" stroke="#E8641E" stroke-opacity="0.45" stroke-width="1"
		></circle>

		<!-- Emerging stars inside the obsidian horizon -->
		<circle cx="240" cy="212" r="1" fill="#F2F0EB" fill-opacity="0.55"></circle>
		<circle cx="390" cy="186" r="1.2" fill="#F2F0EB" fill-opacity="0.65"></circle>
		<circle cx="510" cy="168" r="0.9" fill="#F2F0EB" fill-opacity="0.45"></circle>
		<circle cx="770" cy="166" r="1" fill="#F2F0EB" fill-opacity="0.55"></circle>
		<circle cx="910" cy="188" r="1.2" fill="#F2F0EB" fill-opacity="0.7"></circle>
		<circle cx="1060" cy="214" r="0.9" fill="#F2F0EB" fill-opacity="0.5"></circle>
	</svg>

	<!-- Editorial atmospheric boundary marker -->
	<div
		class="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 h-full flex items-end justify-between pb-6"
	>
		<span class="text-[11px] font-semibold tracking-widest uppercase text-warm-white/70">
			Batas Atmosfer
		</span>
		<span class="text-[11px] font-semibold tracking-widest uppercase text-warm-white/70">
			Memasuki Orbit
		</span>
	</div>
</div>
