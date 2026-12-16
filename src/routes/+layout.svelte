<script>
	import { onNavigate } from '$app/navigation'
	import Header from '#lib/Header.svelte'
	import { SKY_SCRIPT } from '#lib/sky.js'
	import './global.css'

	let { children } = $props()

	// Fondu entre les pages, dans les navigateurs qui le permettent
	onNavigate((navigation) => {
		if (navigation.shallow || !document.startViewTransition) return
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve()
				await navigation.complete
			})
		})
	})
</script>

<svelte:head>
	<!-- La couleur du fond est posée avant le premier affichage, pour éviter un changement visible -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html SKY_SCRIPT}
</svelte:head>

<Header />

<main>
	{@render children()}
</main>

<style>
	main {
		max-width: 170rem;
		margin: 0 auto;
		padding: 0 2rem 4rem;
	}
</style>
