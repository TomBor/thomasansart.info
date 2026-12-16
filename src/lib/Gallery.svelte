<script>
	import Picture from '#lib/Picture.svelte'

	/** @type {{ images: import('../app.d.ts').Picture[], title: string }} */
	let { images, title } = $props()

	/** @type {HTMLDialogElement | undefined} */
	let dialog = $state()
	/** @type {number | null} */
	let current = $state(null)

	/** @param {number} index */
	const label = (index) => `${title}, visuel ${index + 1} sur ${images.length}`

	/** @param {number} index */
	function open(index) {
		current = index
		dialog?.showModal()
	}

	/** @param {number} step */
	function move(step) {
		if (current === null) return
		current = (current + step + images.length) % images.length
	}

	/** @param {KeyboardEvent} event */
	function onkeydown(event) {
		if (event.key === 'ArrowLeft') move(-1)
		if (event.key === 'ArrowRight') move(1)
	}
</script>

<ul class="gallery">
	{#each images as image, i (image.img.src)}
		<li style:--ratio={image.img.w / image.img.h} style:--width="{image.img.w}px">
			<button type="button" onclick={() => open(i)} aria-label="Agrandir : {label(i)}">
				<Picture
					picture={image}
					alt={label(i)}
					sizes="(min-width: 700px) {Math.round((image.img.w / image.img.h) * 320)}px, 100vw"
					loading={i < 2 ? 'eager' : 'lazy'}
				/>
			</button>
		</li>
	{/each}
</ul>

<dialog
	bind:this={dialog}
	closedby="any"
	aria-label="Visuel agrandi"
	{onkeydown}
	onclose={() => (current = null)}
>
	{#if current !== null}
		<button type="button" class="full" onclick={() => dialog?.close()} aria-label="Fermer">
			{#key current}
				<Picture picture={images[current]} alt={label(current)} sizes="100vw" />
			{/key}
		</button>
		<div class="controls">
			{#if images.length > 1}
				<button type="button" onclick={() => move(-1)} aria-label="Visuel précédent">←</button>
				<span aria-live="polite">{current + 1} / {images.length}</span>
				<button type="button" onclick={() => move(1)} aria-label="Visuel suivant">→</button>
			{/if}
			<button type="button" onclick={() => dialog?.close()}>Fermer</button>
		</div>
	{/if}
</dialog>

<style>
	/* Lignes justifiées : chaque image occupe une largeur proportionnelle à son format */
	.gallery {
		display: flex;
		flex-wrap: wrap;
		gap: 1.5rem;
		list-style: none;
		margin: 3rem 0;
		padding: 0;
	}
	li {
		flex: var(--ratio) 1 calc(var(--ratio) * 22rem);
		max-width: min(calc(var(--ratio) * 36rem), var(--width));
	}
	li button,
	.full {
		display: block;
		width: 100%;
		padding: 0;
		border: none;
		background: none;
	}
	li button {
		cursor: zoom-in;
		filter: drop-shadow(0 4px 4px rgb(0 0 0 / 10%));
	}
	dialog {
		box-sizing: border-box;
		max-width: 100vw;
		max-height: 100dvh;
		padding: 1rem;
		border: none;
		background: none;
	}
	dialog:modal {
		overscroll-behavior: contain;
	}
	/* À l'ouverture, le focus est sur la visionneuse elle-même : pas de contour autour de tout l'écran */
	dialog:focus-visible {
		outline: none;
	}
	dialog::backdrop {
		overflow: hidden;
		overscroll-behavior: contain;
		background-color: rgb(255 255 255 / 70%);
		backdrop-filter: grayscale(0.5) blur(3px);
	}
	.full {
		cursor: zoom-out;
	}
	.full :global(img) {
		width: auto;
		max-width: 100%;
		max-height: calc(100dvh - 8rem);
		margin-inline: auto;
	}
	.controls {
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 1rem;
		margin-top: 1rem;
		font-family: var(--mono);
		font-size: 1.5rem;
	}
	.controls button {
		font: inherit;
		color: inherit;
		min-width: 4.4rem;
		min-height: 4.4rem;
		padding: 0 1.2rem;
		background: white;
		border: 1px solid rgb(0 0 0 / 25%);
		border-radius: 0.6rem;
		cursor: pointer;
	}
</style>
