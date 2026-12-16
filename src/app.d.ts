// https://svelte.dev/docs/kit/types#app
declare global {
	namespace App {}
}

/** Image déclinée en plusieurs formats et tailles par vite-imagetools (`as=picture`) */
export interface Picture {
	sources: Record<string, string>
	img: { src: string; w: number; h: number }
}

export interface ProjectCard {
	id: string
	title: string
	/** Année ou période affichée */
	years: string
	tags: string[]
	thumbnail: Picture
}
