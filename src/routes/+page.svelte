<script>
	import ProjectCard from '#lib/ProjectCard.svelte'
	import { jsonLd, PERSON, PROFILES, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '#lib/site.js'

	let { data } = $props()

	const description = `Portfolio de ${SITE_NAME} : atlas, cartes, datavisualisations et outils libres, réalisés à l'Atelier de cartographie de Sciences Po ou à titre indépendant.`

	const filters = ['Atlas', 'Édition', 'Exposition', 'Web', 'Outil', 'Code']

	/** @type {string | null} */
	let filter = $state(null)

	const shown = $derived(
		data.projects.filter(({ tags }) => filter === null || tags.includes(filter))
	)

	// Conserve le filtre quand on revient à l'accueil avec le bouton « Précédent »
	/** @type {import('./$types').Snapshot<string | null>} */
	export const snapshot = {
		capture: () => filter,
		restore: (value) => (filter = value)
	}
</script>

<svelte:head>
	<title>{SITE_NAME} - {SITE_DESCRIPTION}</title>
	<meta name="description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={SITE_NAME} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content="{SITE_URL}/" />
	<meta property="og:image" content="{SITE_URL}/social.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	{#each PROFILES as { url } (url)}
		<link href={url} rel="me" />
	{/each}
	<link href="{SITE_URL}/" rel="canonical" />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html jsonLd({
		'@graph': [
			{
				'@type': 'WebSite',
				name: SITE_NAME,
				url: `${SITE_URL}/`,
				description,
				inLanguage: 'fr',
				author: { '@id': PERSON['@id'] }
			},
			PERSON
		]
	})}
</svelte:head>

<div class="about">
	<p>
		Cartographie et datavisualisation
		<br />
		<a class="hide-link" href="https://www.sciencespo.fr/cartographie/">
			à l'Atelier de cartographie de&#8239;Sciences&#8239;Po
		</a>
		et&nbsp;à&nbsp;titre&nbsp;indépendant
	</p>
	<p class="contact">
		{#each PROFILES as { name, url } (url)}
			<a href={url}>{name}</a>
		{/each}
	</p>
</div>

<div class="filters" role="group" aria-label="Filtrer les projets">
	{#each [null, ...filters] as value (value)}
		<button type="button" aria-pressed={filter === value} onclick={() => (filter = value)}>
			{value ?? 'Tous'}
		</button>
	{/each}
</div>
<p class="visually-hidden" role="status">{shown.length} projets affichés</p>

<ul class="project-grid">
	{#each shown as project, i (project.id)}
		<li><ProjectCard {project} priority={i < 2} /></li>
	{/each}
</ul>

<style>
	.about {
		font-family: var(--mono);
		text-align: center;
	}
	.about p {
		font-size: 1.9rem;
		margin-top: 0.5rem;
	}
	.hide-link,
	.hide-link:visited {
		color: inherit;
		text-decoration: none;
	}
	.hide-link:hover {
		text-decoration: underline;
	}
	.about .contact {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.5rem 2rem;
		font-size: 1.6rem;
	}
	.filters {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 0.8rem;
		margin: 3rem 0;
	}
	.filters button {
		font-family: var(--mono);
		font-size: 1.4rem;
		color: inherit;
		padding: 0.6rem 1.2rem;
		background: none;
		border: 1px solid rgb(0 0 0 / 35%);
		border-radius: 2em;
		cursor: pointer;
	}
	.filters button:hover {
		background: rgb(255 255 255 / 40%);
	}
	.filters button[aria-pressed='true'] {
		color: white;
		background: #222;
		border-color: #222;
	}
	.project-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(35rem, 100%), 1fr));
		column-gap: 3rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		display: grid;
		grid-row: span 2;
		grid-template-rows: subgrid;
		margin-bottom: 4rem;
	}
	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: -1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
</style>
