import afco from '#img/projects/afco-234.jpg?vignette'
import algerie from '#img/projects/paris-algerie-1.jpg?vignette'
import anthro from '#img/projects/anthro-2025-couv.avif?vignette'
import bagnes from '#img/projects/bagnes.jpg?vignette'
import br163 from '#img/projects/br163-4.jpg?vignette'
import ceri from '#img/projects/ceriscope-2.jpg?vignette'
import ddcMer from '#img/projects/ddc-mer-vignette.jpg?vignette'
import ddcMonde from '#img/projects/ddc-monde-vignette.jpg?vignette'
import drole from '#img/projects/drole-planete-5.jpg?vignette'
import eolif from '#img/projects/eolif-1.jpg?vignette'
import grandAtlas from '#img/projects/grand-atlas-vignette.jpg?vignette'
import fondscartes from '#img/projects/fondscartes-1.png?vignette'
import graticule from '#img/projects/graticule-1.png?vignette'
import khartis from '#img/projects/khartis-1.png?vignette'
import khartis3 from '#img/projects/khartis-v3-1.png?vignette'
import labelPlacer from '#img/projects/label-placer-1.avif?vignette'
import louvre from '#img/projects/louvre-med-1.jpg?vignette'
import lucas from '#img/projects/lucas-cranach.jpg?vignette'
import migrants from '#img/projects/missing-migrants.jpg?vignette'
import mnhi from '#img/projects/mnhi-1.jpg?vignette'
import mondalim from '#img/projects/mondalim-1.jpg?vignette'
import mondialisation from '#img/projects/atlas-couv.png?vignette'
import mooc from '#img/projects/mooc-em-1.jpg?vignette'
import motif from '#img/projects/motif-js-1.avif?vignette'
import numerique from '#img/projects/numerique-couv.avif?vignette'
import okPalette from '#img/projects/ok-palette-1.avif?vignette'
import projSuggest from '#img/projects/proj-suggest-1.avif?vignette'
import qi from '#img/projects/QI-10.jpg?vignette'
import rmn from '#img/projects/rmn-1.jpg?vignette'
import senat from '#img/projects/senat-4.jpg?vignette'
import sziget from '#img/projects/sziget-4.jpg?vignette'
import tombes from '#img/projects/tombes-du-ciel-couv.avif?vignette'
import topohelper from '#img/projects/topohelper-1.png?vignette'
import urban from '#img/projects/atlas-urbains-couv.jpg?vignette'

/**
 * Pour ajouter un projet :
 * 1. déposer ses images dans `src/img/projects` ;
 * 2. écrire sa présentation dans `src/md/<id>.md` ;
 * 3. importer sa vignette ci-dessus et l'ajouter à la liste ci-dessous.
 *
 * - `id` : adresse de la page (https://thomasansart.info/<id>)
 * - `date` : sert uniquement au tri, du plus récent au plus ancien
 * - `years` : année ou période affichée
 * - `tags` : parmi Atlas, Édition, Exposition, Web, Outil, Code
 *
 * @type {(import('../../app.d.ts').ProjectCard & { date: string, gallery: string[] })[]}
 */
const projects = [
	{
		id: 'fondscartes',
		date: '2026-12-30',
		years: '2026',
		title: 'FondsCartes.com',
		tags: ['Outil', 'Web', 'Code'],
		thumbnail: fondscartes,
		gallery: series('fondscartes', 4, 'png')
	},
	{
		id: 'khartis-3',
		date: '2026-11-25',
		years: '2026',
		title: 'Khartis 3',
		tags: ['Outil', 'Web', 'Code'],
		thumbnail: khartis3,
		gallery: series('khartis-v3', 3, 'png')
	},
	{
		id: 'label-placer',
		date: '2026-10-30',
		years: '2026',
		title: 'label-placer',
		tags: ['Outil', 'Code'],
		thumbnail: labelPlacer,
		gallery: ['label-placer-1.avif', 'label-placer-2.png', 'label-placer-3.png']
	},
	{
		id: 'grand-atlas',
		date: '2026-08-26',
		years: '2025–2026',
		title: 'Grand Atlas 2026 et 2027',
		tags: ['Atlas', 'Édition'],
		thumbnail: grandAtlas,
		gallery: [
			'grand-atlas-2027-couv.jpg',
			'grand-atlas-2027-1.jpg',
			'grand-atlas-2026-couv.jpg',
			...series('grand-atlas-2026', 2, 'jpg')
		]
	},
	{
		id: 'proj-suggest',
		date: '2026-07-08',
		years: '2026',
		title: 'proj-suggest',
		tags: ['Outil', 'Code'],
		thumbnail: projSuggest,
		gallery: ['proj-suggest-1.avif', 'proj-suggest-2.png', 'proj-suggest-3.png']
	},
	{
		id: 'ok-palette',
		date: '2026-03-04',
		years: '2026',
		title: 'ok-palette',
		tags: ['Outil', 'Code'],
		thumbnail: okPalette,
		gallery: [
			'ok-palette-1.avif',
			'ok-palette-2.png',
			'ok-palette-3.png',
			'ok-palette-4.png',
			'ok-palette-5.png'
		]
	},
	{
		id: 'motif-js',
		date: '2026-03-02',
		years: '2026',
		title: 'motif.js',
		tags: ['Outil', 'Code'],
		thumbnail: motif,
		gallery: ['motif-js-1.avif', 'motif-js-2.png', 'motif-js-3.png']
	},
	{
		id: 'dessous-des-cartes-mer',
		date: '2025-09-11',
		years: '2024–2025',
		title: 'Le Dessous des cartes : La puissance et la mer',
		tags: ['Atlas', 'Édition'],
		thumbnail: ddcMer,
		gallery: series('ddc-mer', 2, 'jpg')
	},
	{
		id: 'anthro',
		date: '2025-09-02',
		years: '2019–2025',
		title: "Atlas de l'Anthropocène",
		tags: ['Atlas', 'Édition'],
		thumbnail: anthro,
		gallery: ['anthro-2025-couv.avif', ...series('anthro', 5, 'jpg')]
	},
	{
		id: 'atlas-numerique',
		date: '2023-10-27',
		years: '2023',
		title: 'Atlas du numérique',
		tags: ['Atlas', 'Édition'],
		thumbnail: numerique,
		gallery: ['numerique-couv.avif', ...series('numerique', 2, 'avif')]
	},
	{
		id: 'topohelper',
		date: '2022-10-20',
		years: '2022',
		title: 'TopoJSON Helper',
		tags: ['Outil', 'Code'],
		thumbnail: topohelper,
		gallery: series('topohelper', 5, 'png')
	},
	{
		id: 'dessous-des-cartes-monde',
		date: '2022-10-06',
		years: '2021–2022',
		title: 'Le Dessous des cartes : Le monde mis à nu',
		tags: ['Atlas', 'Édition'],
		thumbnail: ddcMonde,
		gallery: ['ddc-monde-1.png', 'ddc-monde-2.jpg']
	},
	{
		id: 'graticule',
		date: '2022-05-01',
		years: '2022',
		title: 'Graticule',
		tags: ['Outil', 'Web', 'Code'],
		thumbnail: graticule,
		gallery: series('graticule', 4, 'png')
	},
	{
		id: 'tombes-du-ciel',
		date: '2021-04-08',
		years: '2021',
		title: '« Tombés du ciel »',
		tags: ['Édition'],
		thumbnail: tombes,
		gallery: ['tombes-du-ciel-couv.avif', ...series('tombes-du-ciel', 6, 'avif')]
	},
	{
		id: 'eolif',
		date: '2020-12-15',
		years: '2020',
		title: 'Éolif',
		tags: ['Web', 'Code'],
		thumbnail: eolif,
		gallery: series('eolif', 2, 'jpg')
	},
	{
		id: 'urban',
		date: '2020-10-30',
		years: '2020',
		title: 'Atlas des mondes urbains',
		tags: ['Atlas', 'Édition'],
		thumbnail: urban,
		gallery: series('atlas-urbains', 6, 'jpg')
	},
	{
		id: 'br163',
		date: '2019-12-23',
		years: '2019',
		title: 'Le long de la route BR-163',
		tags: ['Web'],
		thumbnail: br163,
		gallery: series('br163', 6, 'jpg')
	},
	{
		id: 'drole',
		date: '2019-11-06',
		years: '2019',
		title: 'Drôle de planète',
		tags: ['Atlas', 'Édition'],
		thumbnail: drole,
		gallery: series('drole-planete', 5, 'jpg')
	},
	{
		id: 'sziget',
		date: '2017-08-01',
		years: '2017',
		title: 'Sziget festival x MNHI',
		tags: ['Exposition'],
		thumbnail: sziget,
		gallery: series('sziget', 4, 'jpg')
	},
	{
		id: 'mondalim',
		date: '2017-06-01',
		years: '2017',
		title: 'MOND’Alim 2030, Panorama prospectif de la mondialisation des systèmes alimentaires',
		tags: ['Édition'],
		thumbnail: mondalim,
		gallery: series('mondalim', 5, 'jpg')
	},
	{
		id: 'qi',
		date: '2017-05-01',
		years: '2011–2017',
		title: 'Questions internationales',
		tags: ['Édition'],
		thumbnail: qi,
		gallery: series('QI', 14, 'jpg')
	},
	{
		id: 'migrants',
		date: '2017-01-03',
		years: '2017',
		title: 'Migrants morts et disparus en Méditerranée',
		tags: ['Web', 'Code'],
		thumbnail: migrants,
		gallery: ['missing-migrants.jpg']
	},
	{
		id: 'khartis',
		date: '2016-10-01',
		years: '2016–2025',
		title: 'Khartis, versions 1 et 2',
		tags: ['Outil', 'Web'],
		thumbnail: khartis,
		gallery: series('khartis', 6, 'png')
	},
	{
		id: 'mooc',
		date: '2015-01-01',
		years: '2015',
		title: 'MOOC Espace Mondial',
		tags: ['Web'],
		thumbnail: mooc,
		gallery: series('mooc-em', 4, 'jpg')
	},
	{
		id: 'senat',
		date: '2013-10-29',
		years: '2013',
		title: "Sénat - « L'Afrique est notre avenir »",
		tags: ['Édition'],
		thumbnail: senat,
		gallery: series('senat', 4, 'jpg')
	},
	{
		id: 'louvre',
		date: '2013-07-01',
		years: '2013',
		title: '« La Méditerranée dans les collections du Louvre »',
		tags: ['Exposition'],
		thumbnail: louvre,
		gallery: series('louvre-med', 6, 'jpg')
	},
	{
		id: 'mnhi',
		date: '2013-06-01',
		years: '2013',
		title: "Prologue du musée national de l'histoire de l'immigration",
		tags: ['Exposition'],
		thumbnail: mnhi,
		gallery: series('mnhi', 4, 'jpg')
	},
	{
		id: 'mondialisation',
		date: '2013-01-01',
		years: '2013',
		title: 'Atlas de la mondialisation 2013',
		tags: ['Atlas', 'Édition'],
		thumbnail: mondialisation,
		gallery: series('atlas', 8, 'jpg')
	},
	{
		id: 'algerie',
		date: '2012-01-01',
		years: '2012',
		title: "« Paris en guerre d'Algérie »",
		tags: ['Exposition'],
		thumbnail: algerie,
		gallery: series('paris-algerie', 7, 'jpg')
	},
	{
		id: 'ceri',
		date: '2011-12-01',
		years: 'depuis 2011',
		title: 'La collection Ceriscopes',
		tags: ['Web'],
		thumbnail: ceri,
		gallery: series('ceriscope', 6, 'jpg')
	},
	{
		id: 'rmn',
		date: '2011-11-01',
		years: 'depuis 2011',
		title: 'Les collections en ligne de la RMN',
		tags: ['Exposition', 'Web'],
		thumbnail: rmn,
		gallery: series('rmn', 4, 'jpg')
	},
	{
		id: 'afco',
		date: '2011-10-01',
		years: '2010–2011',
		title: 'Afrique contemporaine',
		tags: ['Édition'],
		thumbnail: afco,
		gallery: ['afco-234.jpg', 'afco-235.jpg', 'afco-239.jpg']
	},
	{
		id: 'lucas-cranach',
		date: '2011-02-01',
		years: '2011',
		title: '« Lucas Cranach et son temps »',
		tags: ['Exposition'],
		thumbnail: lucas,
		gallery: ['lucas-cranach.jpg']
	},
	{
		id: 'bagnes',
		date: '2011-01-01',
		years: '2011',
		title: '« Les bagnes coloniaux »',
		tags: ['Exposition'],
		thumbnail: bagnes,
		gallery: ['bagnes.jpg']
	}
]

export default projects.sort((a, b) => b.date.localeCompare(a.date))

/**
 * Noms de fichiers numérotés : `series('rmn', 2, 'jpg')` → `['rmn-1.jpg', 'rmn-2.jpg']`
 *
 * @param {string} name
 * @param {number} count
 * @param {string} extension
 */
function series(name, count, extension) {
	return Array.from({ length: count }, (_, i) => `${name}-${i + 1}.${extension}`)
}
