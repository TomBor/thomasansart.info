export const SITE_URL = 'https://thomasansart.info'
export const SITE_NAME = 'Thomas Ansart'
export const SITE_DESCRIPTION =
	"Cartographie et datavisualisation à l'Atelier de cartographie de Sciences Po et à titre indépendant"

export const PROFILES = [
	{ name: 'GitHub', url: 'https://github.com/TomBor' },
	{ name: 'Observable', url: 'https://observablehq.com/@tombor' },
	{ name: 'LinkedIn', url: 'https://www.linkedin.com/in/thomas-ansart-82558b16b/' },
	{ name: 'Bluesky', url: 'https://bsky.app/profile/thomasansart.bsky.social' },
	{ name: 'X (Twitter)', url: 'https://x.com/ThomasAnsart' }
]

/** Auteur du site, pour les données structurées lues par les moteurs de recherche */
export const PERSON = {
	'@type': 'Person',
	'@id': `${SITE_URL}/#person`,
	name: SITE_NAME,
	url: `${SITE_URL}/`,
	sameAs: PROFILES.map(({ url }) => url),
	knowsAbout: ['Cartographie', 'Datavisualisation'],
	worksFor: {
		'@type': 'Organization',
		name: 'Atelier de cartographie de Sciences Po',
		url: 'https://www.sciencespo.fr/cartographie/'
	}
}

/**
 * Balise de données structurées (https://schema.org)
 *
 * @param {Record<string, unknown>} data
 */
export function jsonLd(data) {
	const json = JSON.stringify({ '@context': 'https://schema.org', ...data })
	return `<script type="application/ld+json">${json.replace(/</g, '\\u003c')}</script>`
}
