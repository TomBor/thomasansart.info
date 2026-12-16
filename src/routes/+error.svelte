<script>
	import { page } from '$app/state'
	import { SITE_NAME } from '#lib/site.js'
</script>

<svelte:head>
	<title>Page introuvable - {SITE_NAME}</title>
</svelte:head>

<h1>{page.status === 404 ? 'Page introuvable' : 'Une erreur est survenue'}</h1>
<p><a href="/">Voir tous les projets</a></p>
