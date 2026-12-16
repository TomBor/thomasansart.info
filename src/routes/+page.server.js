import projects from '#lib/server/projects.js'

export function load() {
	return {
		projects: projects.map(({ id, title, years, tags, thumbnail }) => ({
			id,
			title,
			years,
			tags,
			thumbnail
		}))
	}
}
