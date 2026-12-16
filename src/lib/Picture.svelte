<script>
	/**
	 * Image déclinée par vite-imagetools. Les attributs supplémentaires vont sur `<img>`.
	 *
	 * @type {{ picture: import('../app.d.ts').Picture, alt: string, sizes: string } & import('svelte/elements').HTMLImgAttributes}
	 */
	let { picture, alt, sizes, ...rest } = $props()
</script>

<picture>
	{#each Object.entries(picture.sources) as [format, srcset] (format)}
		<source {srcset} {sizes} type="image/{format === 'jpg' ? 'jpeg' : format}" />
	{/each}
	<img src={picture.img.src} width={picture.img.w} height={picture.img.h} {alt} {...rest} />
</picture>

<style>
	picture {
		display: contents;
	}
	/* https://css-tricks.com/barebones-css-for-fluid-images/ */
	img {
		display: block;
		height: auto;
		width: 100%;
	}
</style>
