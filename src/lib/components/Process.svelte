<script lang="ts">
	import { parallax } from '#lib/attachments/parallax.ts';
</script>

<section
	id="proses"
	class="relative blueprint-grid py-20 border-t border-space-black/15 overflow-hidden"
>
	<div class="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
		<div class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
			<div class="bg-warm-white/85 backdrop-blur-sm rounded-md px-5 py-3 lg:-ml-5">
				<span
					class="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase text-space-black mb-3"
				>
					<span class="w-1.5 h-1.5 rounded-full bg-rocket-orange"></span>
					02 / Transisi Cetak Biru
				</span>
				<h2 class="text-[40px] leading-tight font-bold tracking-tight text-space-black">
					Spesifikasi Peluncuran
				</h2>
			</div>
			<p
				class="text-[14px] leading-relaxed font-light text-space-black/75 max-w-[380px] text-left lg:text-right bg-warm-white/85 backdrop-blur-sm rounded-md px-4 py-3 lg:-mr-4"
			>
				Potongan teknis empat tahap wahana yang memastikan setiap lapisan sistem bekerja selaras
				sebelum lepas landas.
			</p>
		</div>

		<!-- Technical blueprint cutaway grid -->
		<div
			class="relative rounded-md border border-space-black/15 bg-warm-white/90 backdrop-blur-sm p-6 lg:p-10"
		>
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
				<!-- Left annotations: Desain & Backend -->
				<div class="col-span-12 lg:col-span-4 space-y-24 parallax-layer" {@attach parallax(-0.04)}>
					<div class="border-l-2 border-rocket-orange pl-5 py-1">
						<div class="flex items-center gap-2 mb-1.5">
							<span class="text-[11px] font-semibold tracking-widest uppercase text-space-black">
								Tahap 01
							</span>
							<span class="h-px flex-1 bg-space-black/15"></span>
						</div>
						<h3 class="text-[22px] font-semibold tracking-tight text-space-black mb-1.5">Desain</h3>
						<p class="text-[13px] leading-relaxed font-light text-space-black/75">
							Eksplorasi arah visual, sistem tipografi, dan prototipe antarmuka yang fokus pada
							kejelasan alur pengguna.
						</p>
					</div>

					<div class="border-l-2 border-space-black/30 pl-5 py-1">
						<div class="flex items-center gap-2 mb-1.5">
							<span class="text-[11px] font-semibold tracking-widest uppercase text-space-black/70">
								Tahap 03
							</span>
							<span class="h-px flex-1 bg-space-black/15"></span>
						</div>
						<h3 class="text-[22px] font-semibold tracking-tight text-space-black mb-1.5">
							Backend
						</h3>
						<p class="text-[13px] leading-relaxed font-light text-space-black/75">
							Arsitektur API, logika bisnis, autentikasi, serta integrasi layanan eksternal yang
							aman dan teruji.
						</p>
					</div>
				</div>

				<!-- Center: thin-line technical blueprint rocket cutaway -->
				<div
					class="col-span-12 lg:col-span-4 flex justify-center parallax-layer"
					{@attach parallax(0.08)}
				>
					<svg
						class="max-w-full h-auto"
						width="280"
						height="460"
						viewBox="0 0 280 460"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
						aria-label="Cetak biru potongan teknis roket Spesifikasi Peluncuran"
					>
						<!-- Outer technical axis and grid ticks -->
						<line
							x1="140"
							y1="12"
							x2="140"
							y2="448"
							stroke="#0A0A0B"
							stroke-opacity="0.2"
							stroke-width="1"
							stroke-dasharray="4 4"
						></line>
						<line
							x1="20"
							y1="115"
							x2="260"
							y2="115"
							stroke="#0A0A0B"
							stroke-opacity="0.1"
							stroke-width="1"
						></line>
						<line
							x1="20"
							y1="205"
							x2="260"
							y2="205"
							stroke="#0A0A0B"
							stroke-opacity="0.1"
							stroke-width="1"
						></line>
						<line
							x1="20"
							y1="300"
							x2="260"
							y2="300"
							stroke="#0A0A0B"
							stroke-opacity="0.1"
							stroke-width="1"
						></line>
						<line
							x1="20"
							y1="385"
							x2="260"
							y2="385"
							stroke="#0A0A0B"
							stroke-opacity="0.1"
							stroke-width="1"
						></line>

						<!-- Blueprint wireframe hull -->
						<path
							d="M140 28C168 68 182 128 182 204V352L168 372H112L98 352V204C98 128 112 68 140 28Z"
							stroke="#0A0A0B"
							stroke-width="1.2"
						></path>
						<!-- Inner cutaway wall -->
						<path
							d="M140 44C162 78 172 132 172 204V346L162 360H118L108 346V204C108 132 118 78 140 44Z"
							stroke="#0A0A0B"
							stroke-opacity="0.35"
							stroke-width="1"
							stroke-dasharray="2 3"
						></path>

						<!-- Blueprint fins -->
						<path
							d="M98 286L50 354V370L98 348"
							stroke="#E8641E"
							stroke-width="1.2"
							stroke-linejoin="round"
						></path>
						<path
							d="M182 286L230 354V370L182 348"
							stroke="#E8641E"
							stroke-width="1.2"
							stroke-linejoin="round"
						></path>

						<!-- Stage 1 cutaway: Desain (payload / fairing) -->
						<circle cx="140" cy="96" r="14" stroke="#E8641E" stroke-width="1.2"></circle>
						<circle cx="140" cy="96" r="4" fill="#E8641E"></circle>
						<line x1="12" y1="96" x2="126" y2="96" stroke="#E8641E" stroke-width="1"></line>
						<circle cx="12" cy="96" r="2.5" fill="#E8641E"></circle>

						<!-- Stage 2 cutaway: Frontend (avionics & interface module) -->
						<rect x="120" y="144" width="40" height="44" rx="2" stroke="#0A0A0B" stroke-width="1"
						></rect>
						<line
							x1="126"
							y1="156"
							x2="154"
							y2="156"
							stroke="#0A0A0B"
							stroke-opacity="0.5"
							stroke-width="1"
						></line>
						<line x1="126" y1="166" x2="148" y2="166" stroke="#E8641E" stroke-width="1"></line>
						<line
							x1="126"
							y1="176"
							x2="154"
							y2="176"
							stroke="#0A0A0B"
							stroke-opacity="0.5"
							stroke-width="1"
						></line>
						<line x1="160" y1="166" x2="268" y2="166" stroke="#E8641E" stroke-width="1"></line>
						<circle cx="268" cy="166" r="2.5" fill="#E8641E"></circle>

						<!-- Stage 3 cutaway: Backend (core engine & logic chamber) -->
						<rect x="118" y="218" width="44" height="68" rx="2" stroke="#0A0A0B" stroke-width="1"
						></rect>
						<circle cx="140" cy="252" r="12" stroke="#0A0A0B" stroke-opacity="0.6" stroke-width="1"
						></circle>
						<path d="M132 252H148M140 244V260" stroke="#E8641E" stroke-width="1"></path>
						<line
							x1="12"
							y1="252"
							x2="118"
							y2="252"
							stroke="#0A0A0B"
							stroke-opacity="0.6"
							stroke-width="1"
						></line>
						<circle cx="12" cy="252" r="2.5" fill="#0A0A0B"></circle>

						<!-- Stage 4 cutaway: Database (propellant & storage tanks) -->
						<rect x="116" y="308" width="20" height="40" rx="8" stroke="#0A0A0B" stroke-width="1"
						></rect>
						<rect x="144" y="308" width="20" height="40" rx="8" stroke="#0A0A0B" stroke-width="1"
						></rect>
						<line
							x1="164"
							y1="328"
							x2="268"
							y2="328"
							stroke="#0A0A0B"
							stroke-opacity="0.6"
							stroke-width="1"
						></line>
						<circle cx="268" cy="328" r="2.5" fill="#0A0A0B"></circle>

						<!-- Blueprint nozzle and thrust vectors -->
						<path d="M118 372H162L168 390H112L118 372Z" stroke="#0A0A0B" stroke-width="1.2"></path>
						<path
							d="M126 396L120 432M140 396V440M154 396L160 432"
							stroke="#E8641E"
							stroke-width="1"
							stroke-dasharray="3 3"
						></path>
					</svg>
				</div>

				<!-- Right annotations: Frontend & Database -->
				<div class="col-span-12 lg:col-span-4 space-y-24 parallax-layer" {@attach parallax(-0.04)}>
					<div class="border-r-2 border-rocket-orange pr-5 py-1 text-right">
						<div class="flex items-center gap-2 mb-1.5">
							<span class="h-px flex-1 bg-space-black/15"></span>
							<span class="text-[11px] font-semibold tracking-widest uppercase text-space-black">
								Tahap 02
							</span>
						</div>
						<h3 class="text-[22px] font-semibold tracking-tight text-space-black mb-1.5">
							Frontend
						</h3>
						<p class="text-[13px] leading-relaxed font-light text-space-black/75">
							Implementasi antarmuka presisi, tata letak responsif, serta interaksi paralaks yang
							halus dan ringan.
						</p>
					</div>

					<div class="border-r-2 border-space-black/30 pr-5 py-1 text-right">
						<div class="flex items-center gap-2 mb-1.5">
							<span class="h-px flex-1 bg-space-black/15"></span>
							<span class="text-[11px] font-semibold tracking-widest uppercase text-space-black/70">
								Tahap 04
							</span>
						</div>
						<h3 class="text-[22px] font-semibold tracking-tight text-space-black mb-1.5">
							Database
						</h3>
						<p class="text-[13px] leading-relaxed font-light text-space-black/75">
							Pemodelan skema data terstruktur, indeks cepat, dan pencadangan otomatis untuk
							keandalan jangka panjang.
						</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
