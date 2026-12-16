<script>
	import Gallery from '#lib/Gallery.svelte'
	import { jsonLd, PERSON, SITE_NAME, SITE_URL } from '#lib/site.js'

	let { data } = $props()

	const url = $derived(`${SITE_URL}/${data.id}`)
	const cover = $derived(new URL(data.cover.src, SITE_URL).href)
</script>

<svelte:head>
	<title>{data.title} - {SITE_NAME}</title>
	<meta name="description" content={data.description} />
	<meta property="og:type" content="article" />
	<meta property="og:title" content="{data.title} - {SITE_NAME}" />
	<meta property="og:description" content={data.description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={cover} />
	<meta property="og:image:width" content={String(data.cover.w)} />
	<meta property="og:image:height" content={String(data.cover.h)} />
	<meta name="twitter:card" content="summary_large_image" />
	<link href={url} rel="canonical" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html jsonLd({
		'@type': 'CreativeWork',
		name: data.title,
		description: data.description,
		url,
		image: cover,
		keywords: data.tags,
		inLanguage: 'fr',
		contributor: PERSON
	})}
</svelte:head>

<article>
	<h1>{data.title}</h1>
	<p class="meta">{data.years} · {data.tags.join(', ')}</p>

	<!-- Textes du dossier src/md, rédigés par l'auteur du site -->
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	<div class="text">{@html data.html}</div>

	{#key data.id}
		<Gallery images={data.gallery} title={data.title} />
	{/key}
</article>

<nav aria-label="Autres projets">
	{#if data.newer}
		<a href="/{data.newer.id}" rel="prev">← {data.newer.title}</a>
	{/if}
	<a href="/">Tous les projets</a>
	{#if data.older}
		<a href="/{data.older.id}" rel="next">{data.older.title} →</a>
	{/if}
</nav>

<style>
	h1 {
		max-width: 700px;
		margin-bottom: 0;
	}
	.meta {
		font-family: var(--mono);
		font-size: 1.6rem;
		margin-top: 0.5rem;
	}
	.text {
		max-width: 700px;
		overflow-wrap: break-word;
	}
	nav {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 1rem 3rem;
		padding-top: 2rem;
		border-top: 1px solid rgb(0 0 0 / 20%);
		font-size: 1.6rem;
	}
</style>
