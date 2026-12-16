import adapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'
import { imagetools } from 'vite-imagetools'

/**
 * Déclinaisons générées à la compilation pour chaque image importée.
 * `image.jpg?vignette` : vignette recadrée de la page d'accueil.
 * `image.jpg?galerie` : image entière, pour les galeries des projets.
 *
 * @param {URL} url
 */
function defaultDirectives(url) {
	const common = { format: 'avif;jpg', as: 'picture', withoutEnlargement: 'true' }
	if (url.searchParams.has('vignette')) {
		return new URLSearchParams({ ...common, w: '400;800', aspect: '8:5', fit: 'cover' })
	}
	if (url.searchParams.has('galerie')) {
		return new URLSearchParams({ ...common, w: '400;800;1600' })
	}
	return new URLSearchParams()
}

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter(),
			paths: { origin: 'https://thomasansart.info' }
		}),
		imagetools({ defaultDirectives })
	]
})
