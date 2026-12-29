<script lang="ts">
	import { parallax } from '#lib/attachments/parallax.ts';
	import Footer from './Footer.svelte';
</script>

<div class="relative bg-space-black overflow-hidden">
	<!-- Galaxy nebula and layered starfield backdrop -->
	<div class="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
		<!-- Subtle galaxy band and soft nebula glow -->
		<svg
			class="w-full h-full parallax-layer"
			{@attach parallax(-0.05)}
			viewBox="0 0 1280 620"
			preserveAspectRatio="xMidYMid slice"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
		>
			<defs>
				<radialGradient id="galaxyCore" cx="50%" cy="50%" r="50%">
					<stop offset="0%" stop-color="#E8641E" stop-opacity="0.16"></stop>
					<stop offset="45%" stop-color="#F2F0EB" stop-opacity="0.06"></stop>
					<stop offset="100%" stop-color="#0A0A0B" stop-opacity="0"></stop>
				</radialGradient>
				<radialGradient id="galaxyArmWarm" cx="50%" cy="50%" r="50%">
					<stop offset="0%" stop-color="#F2F0EB" stop-opacity="0.11"></stop>
					<stop offset="55%" stop-color="#F2F0EB" stop-opacity="0.03"></stop>
					<stop offset="100%" stop-color="#0A0A0B" stop-opacity="0"></stop>
				</radialGradient>
				<radialGradient id="galaxyDustOrange" cx="50%" cy="50%" r="50%">
					<stop offset="0%" stop-color="#E8641E" stop-opacity="0.12"></stop>
					<stop offset="65%" stop-color="#E8641E" stop-opacity="0.02"></stop>
					<stop offset="100%" stop-color="#0A0A0B" stop-opacity="0"></stop>
				</radialGradient>
			</defs>

			<!-- Sweeping diagonal galaxy nebula -->
			<g transform="rotate(-16 540 280)">
				<ellipse cx="460" cy="270" rx="520" ry="135" fill="url(#galaxyArmWarm)"></ellipse>
				<ellipse cx="320" cy="260" rx="280" ry="95" fill="url(#galaxyCore)"></ellipse>
				<ellipse cx="780" cy="295" rx="340" ry="85" fill="url(#galaxyDustOrange)"></ellipse>
			</g>

			<!-- Subtle galaxy dust arc -->
			<path
				d="M-40 430C220 330 560 190 1320 95"
				stroke="#F2F0EB"
				stroke-opacity="0.05"
				stroke-width="26"
				stroke-linecap="round"
			></path>
			<path
				d="M-20 450C260 350 610 215 1320 125"
				stroke="#E8641E"
				stroke-opacity="0.04"
				stroke-width="10"
				stroke-linecap="round"
			></path>

			<!-- Far starfield layer -->
			<g fill="#F2F0EB">
				<circle cx="72" cy="48" r="1" fill-opacity="0.45"></circle>
				<circle cx="148" cy="112" r="0.8" fill-opacity="0.35"></circle>
				<circle cx="210" cy="64" r="1.2" fill-opacity="0.65"></circle>
				<circle cx="294" cy="148" r="0.9" fill-opacity="0.4"></circle>
				<circle cx="368" cy="42" r="1.1" fill-opacity="0.5"></circle>
				<circle cx="445" cy="96" r="0.8" fill-opacity="0.3"></circle>
				<circle cx="512" cy="54" r="1.3" fill-opacity="0.7"></circle>
				<circle cx="598" cy="128" r="0.9" fill-opacity="0.45"></circle>
				<circle cx="674" cy="68" r="1" fill-opacity="0.55"></circle>
				<circle cx="746" cy="142" r="0.8" fill-opacity="0.35"></circle>
				<circle cx="828" cy="52" r="1.2" fill-opacity="0.65"></circle>
				<circle cx="912" cy="108" r="0.9" fill-opacity="0.4"></circle>
				<circle cx="988" cy="44" r="1.1" fill-opacity="0.6"></circle>
				<circle cx="1074" cy="92" r="0.8" fill-opacity="0.35"></circle>
				<circle cx="1156" cy="62" r="1.2" fill-opacity="0.7"></circle>
				<circle cx="1224" cy="134" r="0.9" fill-opacity="0.45"></circle>

				<circle cx="94" cy="240" r="1.1" fill-opacity="0.55"></circle>
				<circle cx="182" cy="318" r="0.8" fill-opacity="0.35"></circle>
				<circle cx="256" cy="268" r="1.3" fill-opacity="0.65"></circle>
				<circle cx="342" cy="392" r="0.9" fill-opacity="0.4"></circle>
				<circle cx="428" cy="462" r="1.1" fill-opacity="0.5"></circle>
				<circle cx="534" cy="376" r="0.8" fill-opacity="0.35"></circle>
				<circle cx="618" cy="442" r="1.2" fill-opacity="0.6"></circle>
				<circle cx="708" cy="294" r="0.9" fill-opacity="0.45"></circle>
				<circle cx="792" cy="412" r="1" fill-opacity="0.5"></circle>
				<circle cx="876" cy="224" r="1.2" fill-opacity="0.65"></circle>
				<circle cx="964" cy="488" r="0.8" fill-opacity="0.4"></circle>
				<circle cx="1048" cy="364" r="1.1" fill-opacity="0.55"></circle>
				<circle cx="1132" cy="454" r="0.9" fill-opacity="0.45"></circle>
				<circle cx="1218" cy="298" r="1.3" fill-opacity="0.7"></circle>

				<circle cx="64" cy="524" r="0.9" fill-opacity="0.45"></circle>
				<circle cx="218" cy="558" r="1.1" fill-opacity="0.55"></circle>
				<circle cx="384" cy="536" r="0.8" fill-opacity="0.35"></circle>
				<circle cx="576" cy="568" r="1" fill-opacity="0.5"></circle>
				<circle cx="764" cy="542" r="1.2" fill-opacity="0.6"></circle>
				<circle cx="942" cy="574" r="0.9" fill-opacity="0.4"></circle>
				<circle cx="1168" cy="548" r="1.1" fill-opacity="0.55"></circle>
			</g>

			<!-- Accent star sparkles and warm cosmic dust -->
			<g>
				<path
					d="M188 86L190 92L196 94L190 96L188 102L186 96L180 94L186 92L188 86Z"
					fill="#F2F0EB"
					fill-opacity="0.75"
				></path>
				<path
					d="M642 184L643.5 188.5L648 190L643.5 191.5L642 196L640.5 191.5L636 190L640.5 188.5L642 184Z"
					fill="#F2F0EB"
					fill-opacity="0.65"
				></path>
				<path
					d="M1088 128L1090 134L1096 136L1090 138L1088 144L1086 138L1080 136L1086 134L1088 128Z"
					fill="#F2F0EB"
					fill-opacity="0.8"
				></path>
				<path
					d="M112 418L113.5 422.5L118 424L113.5 425.5L112 430L110.5 425.5L106 424L110.5 422.5L112 418Z"
					fill="#E8641E"
					fill-opacity="0.7"
				></path>
				<circle cx="486" cy="216" r="1.5" fill="#E8641E" fill-opacity="0.65"></circle>
				<circle cx="842" cy="176" r="1.4" fill="#E8641E" fill-opacity="0.55"></circle>
				<circle cx="1196" cy="412" r="1.6" fill="#E8641E" fill-opacity="0.6"></circle>
			</g>
		</svg>
	</div>

	<section id="kontak" class="relative text-warm-white pt-16 pb-28">
		<!-- Subtle white wireframe globe with orange orbit path -->
		<div class="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
				<!-- Left: wireframe globe and headline -->
				<div class="col-span-12 lg:col-span-7 relative min-w-0">
					<div
						class="relative flex items-center justify-center py-6 parallax-layer"
						{@attach parallax(0.06)}
					>
						<svg
							class="w-full max-w-[460px] h-auto"
							width="460"
							height="320"
							viewBox="0 0 460 320"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							aria-label="Bola dunia wireframe putih dengan lintasan orbit oranye"
						>
							<!-- Subtle white wireframe globe -->
							<circle
								cx="230"
								cy="160"
								r="122"
								stroke="#F2F0EB"
								stroke-opacity="0.22"
								stroke-width="1"
							></circle>
							<ellipse
								cx="230"
								cy="160"
								rx="82"
								ry="122"
								stroke="#F2F0EB"
								stroke-opacity="0.16"
								stroke-width="1"
							></ellipse>
							<ellipse
								cx="230"
								cy="160"
								rx="38"
								ry="122"
								stroke="#F2F0EB"
								stroke-opacity="0.14"
								stroke-width="1"
							></ellipse>
							<line
								x1="230"
								y1="38"
								x2="230"
								y2="282"
								stroke="#F2F0EB"
								stroke-opacity="0.16"
								stroke-width="1"
							></line>
							<line
								x1="108"
								y1="160"
								x2="352"
								y2="160"
								stroke="#F2F0EB"
								stroke-opacity="0.16"
								stroke-width="1"
							></line>
							<ellipse
								cx="230"
								cy="116"
								rx="114"
								ry="24"
								stroke="#F2F0EB"
								stroke-opacity="0.13"
								stroke-width="1"
							></ellipse>
							<ellipse
								cx="230"
								cy="204"
								rx="114"
								ry="24"
								stroke="#F2F0EB"
								stroke-opacity="0.13"
								stroke-width="1"
							></ellipse>

							<!-- Elegant orange orbit path -->
							<g transform="rotate(-18 230 160)">
								<ellipse
									cx="230"
									cy="160"
									rx="196"
									ry="52"
									stroke="#E8641E"
									stroke-width="1.5"
									stroke-dasharray="6 4"
								></ellipse>
								<circle cx="412" cy="144" r="5" fill="#E8641E"></circle>
								<circle
									cx="412"
									cy="144"
									r="11"
									stroke="#E8641E"
									stroke-opacity="0.35"
									stroke-width="1"
								></circle>
							</g>
						</svg>

						<div class="absolute inset-0 flex flex-col justify-center">
							<span
								class="text-[11px] font-semibold tracking-widest uppercase text-rocket-orange mb-3"
							>
								04 / Kolaborasi Jarak Jauh
							</span>
							<h2
								class="text-[36px] sm:text-[48px] lg:text-[56px] leading-none font-extrabold tracking-tight text-warm-white uppercase max-w-[520px]"
							>
								MENGORBIT DARI MANA SAJA
							</h2>
						</div>
					</div>
				</div>

				<!-- Right: CTA card with WhatsApp button -->
				<div class="col-span-12 lg:col-span-5 min-w-0">
					<div class="rounded-md border border-warm-white/15 bg-space-black/90 p-6 sm:p-10">
						<span
							class="inline-block text-[11px] font-semibold tracking-widest uppercase text-warm-white/70 mb-3"
						>
							Konsultasi Proyek
						</span>
						<h3 class="text-[32px] leading-tight font-bold tracking-tight text-warm-white mb-4">
							Siap lepas landas?
						</h3>
						<p class="text-[15px] leading-relaxed font-light text-warm-white/75 mb-8">
							Ceritakan target produk digital Anda. Kami bantu memetakan spesifikasi teknis, lini
							masa, dan arsitektur terbaik sebelum kode pertama ditulis.
						</p>
						<a
							href="https://wa.me/6281234567890"
							target="_blank"
							rel="noopener noreferrer"
							class="w-full inline-flex items-center justify-center gap-3 px-6 py-4 rounded bg-rocket-orange text-space-black text-[14px] font-semibold tracking-wide hover:opacity-90 transition-opacity"
						>
							<span>Diskusi via WhatsApp</span>
							<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
								<path
									d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10"
									stroke="#0A0A0B"
									stroke-width="1.5"
									stroke-linecap="round"
									stroke-linejoin="round"
								></path>
							</svg>
						</a>
					</div>
				</div>
			</div>
		</div>
	</section>

	<Footer />
</div>
