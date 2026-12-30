<script lang="ts">
	import Header from '#lib/components/Header.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Services from '#lib/components/Services.svelte';
	import Process from '#lib/components/Process.svelte';
	import Showcase from '#lib/components/Showcase.svelte';
	import ProjectModal from '#lib/components/ProjectModal.svelte';
	import CursorExhaust from '#lib/components/CursorExhaust.svelte';
	import ShootingStars from '#lib/components/ShootingStars.svelte';
	import HorizonTransition from '#lib/components/HorizonTransition.svelte';
	import Contact from '#lib/components/Contact.svelte';
</script>

<svelte:head>
	<title>Build in Rocket — Editorial Parallax</title>
	<meta
		name="description"
		content="Build in Rocket adalah studio pengembangan web independen yang merancang company profile, web app, sistem informasi, dan e-commerce presisi, cepat, dan siap berkembang."
	/>
</svelte:head>

<div class="font-body antialiased selection:bg-rocket-orange selection:text-space-black">
	<CursorExhaust />
	<ShootingStars />
	<Header />
	<main>
		<Hero />
		<Services />
		<Process />
		<Showcase />
		<ProjectModal />
		<HorizonTransition />
		<Contact />
	</main>
</div>
