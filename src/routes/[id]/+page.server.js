import { error } from '@sveltejs/kit'
import { marked } from 'marked'
import projects from '#lib/server/projects.js'

const texts = /** @type {Record<string, () => Promise<string>>} */ (
	import.meta.glob('../../md/*.md', { query: '?raw', import: 'default' })
)

const images = /** @type {Record<string, () => Promise<import('../../app.d.ts').Picture>>} */ (
	import.meta.glob('../../img/projects/*.{jpg,png,avif}', { query: '?galerie', import: 'default' })
)

export const entries = () => projects.map(({ id }) => ({ id }))

export async function load({ params }) {
	const index = projects.findIndex(({ id }) => id === params.id)
	if (index === -1) error(404, 'Page introuvable')

	const { id, title, years, tags, thumbnail, gallery } = projects[index]
	const html = nonBreaking(await marked.parse(await texts[`../../md/${id}.md`]()))

	return {
		id,
		title,
		years,
		tags,
		html,
		description: summarize(html),
		cover: thumbnail.img,
		gallery: await Promise.all(gallery.map((file) => images[`../../img/projects/${file}`]())),
		newer: link(projects[index - 1]),
		older: link(projects[index + 1])
	}
}

/**
 * Espaces insécables de la typographie française : « mot », mot :
 *
 * @param {string} text
 */
function nonBreaking(text) {
	return text.replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0')
}

/** @param {{ id: string, title: string } | undefined} project */
function link(project) {
	return project && { id: project.id, title: project.title }
}

/**
 * Premières phrases du texte, pour les moteurs de recherche et les aperçus de liens
 *
 * @param {string} html
 */
function summarize(html) {
	const text = html
		.replace(/<[^>]+>/g, '')
		.replace(/&#39;/g, "'")
		.replace(/&quot;/g, '"')
		.replace(/&amp;/g, '&')
		.replace(/\s+/g, ' ')
		.trim()
	return text.length <= 160 ? text : text.slice(0, 160).replace(/\s\S*$/, '') + '…'
}
