<script>
	import { page } from '$app/state'
	import BgPicker from '#lib/BgPicker.svelte'
	import { SITE_NAME } from '#lib/site.js'

	// Le nom du site est le titre principal de l'accueil ; ailleurs, c'est celui du projet
	const isHome = $derived(page.route.id === '/')
</script>

<header>
	<svelte:element this={isHome ? 'h1' : 'p'} class="name">
		<a href="/">{SITE_NAME}</a>
	</svelte:element>

	<BgPicker />
</header>

<style>
	.name {
		font-size: 3.6rem;
		font-weight: bold;
		line-height: 1.2;
		text-align: center;
		margin: 2.4rem 0 0.5rem;
	}
	a,
	a:visited {
		color: inherit;
		text-decoration: none;
	}
</style>
