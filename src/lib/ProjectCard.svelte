<script>
	import Picture from '#lib/Picture.svelte'

	/** @type {{ project: import('../app.d.ts').ProjectCard, priority?: boolean }} */
	let { project, priority = false } = $props()
</script>

<a href="/{project.id}">
	<span class="text">
		<strong>{project.title}</strong>
		<span class="meta">{project.years} · {project.tags.join(', ')}</span>
	</span>
	<span class="image">
		<Picture
			picture={project.thumbnail}
			alt=""
			sizes="(min-width: 800px) 400px, 100vw"
			loading={priority ? 'eager' : 'lazy'}
			fetchpriority={priority ? 'high' : undefined}
		/>
	</span>
</a>

<style>
	a {
		display: grid;
		/* Le texte et l'image s'alignent d'une carte à l'autre sur une même ligne */
		grid-row: span 2;
		grid-template-rows: subgrid;
		gap: 0.8rem;
		color: inherit;
		text-decoration: none;
	}
	.text {
		align-self: end;
		font-size: 1.8rem;
		line-height: 1.35;
	}
	.meta {
		display: block;
		font-family: var(--mono);
		font-size: 1.3rem;
		margin-top: 0.2rem;
	}
	.image {
		display: block;
		filter: drop-shadow(0 4px 4px rgb(0 0 0 / 10%));
		transition:
			translate 0.2s,
			filter 0.2s;
	}
	a:hover strong {
		text-decoration: underline;
		text-underline-offset: 0.2em;
	}
	a:hover .image {
		translate: 0 -3px;
		filter: drop-shadow(0 8px 10px rgb(0 0 0 / 20%));
	}
	@media (prefers-reduced-motion: reduce) {
		.image {
			transition: none;
		}
		a:hover .image {
			translate: none;
		}
	}
</style>
