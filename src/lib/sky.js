import { getTimes } from 'suncalc'

// Position de référence pour le lever et le coucher du soleil
const LATITUDE = 49.58
const LONGITUDE = 1.74

/**
 * Couleur du ciel selon la hauteur du soleil, mélangée par le navigateur entre deux repères.
 *
 * La fonction doit rester autonome (ni import, ni variable extérieure) : son code est recopié
 * dans l'en-tête des pages, pour que la couleur soit posée avant le premier affichage.
 *
 * @param {number} time - moment, en millisecondes
 * @param {number} latitude
 * @param {number} longitude
 * @returns {string} couleur CSS
 */
export function skyColor(time, latitude, longitude) {
	/** @type {[number, string][]} hauteur du soleil en degrés, couleur */
	const stops = [
		[-18, '#a4b7d5'], // nuit
		[-8, '#c3bedb'], // crépuscule nautique
		[-2, '#ebc6cb'], // crépuscule civil
		[4, '#f6d3b8'], // soleil rasant
		[15, '#f9e5c8'],
		[40, '#fff3d1'] // plein jour
	]

	// Position du soleil, au dixième de degré environ : https://aa.usno.navy.mil/faq/sun_approx
	const { sin, cos, asin, atan2, PI } = Math
	const rad = PI / 180
	const days = time / 86_400_000 - 10_957.5
	const anomaly = rad * (357.529 + 0.98560028 * days)
	const longitudeSun =
		rad * (280.459 + 0.98564736 * days + 1.915 * sin(anomaly) + 0.02 * sin(2 * anomaly))
	const obliquity = rad * 23.439
	const declination = asin(sin(obliquity) * sin(longitudeSun))
	const ascension = atan2(cos(obliquity) * sin(longitudeSun), cos(longitudeSun))
	const hourAngle = rad * (280.4606 + 360.9856474 * days + longitude) - ascension
	const height =
		asin(
			sin(rad * latitude) * sin(declination) +
				cos(rad * latitude) * cos(declination) * cos(hourAngle)
		) / rad

	const next = stops.findIndex(([limit]) => height < limit)
	if (next === 0) return stops[0][1]
	if (next === -1) return stops[stops.length - 1][1]

	const [low, from] = stops[next - 1]
	const [high, to] = stops[next]
	const share = (((height - low) / (high - low)) * 100).toFixed(1)
	return `color-mix(in oklab, ${from}, ${to} ${share}%)`
}

/** @param {number} time */
export const colorAt = (time) => skyColor(time, LATITUDE, LONGITUDE)

/** Script à placer dans l'en-tête des pages */
export const SKY_SCRIPT = `<script>document.documentElement.style.setProperty('--bg-html',(${skyColor})(Date.now(),${LATITUDE},${LONGITUDE}))</script>`

/**
 * Repères de la journée solaire en cours : nadir, lever du soleil, midi solaire,
 * coucher du soleil et nadir suivant.
 *
 * @param {number} time
 */
export function solarSteps(time) {
	let date = new Date(time)
	if (time < Number(getTimes(date, LATITUDE, LONGITUDE).nadir)) date = addDays(date, -1)

	const { nadir, sunrise, solarNoon, sunset } = getTimes(date, LATITUDE, LONGITUDE)
	const { nadir: nextNadir } = getTimes(addDays(date, 1), LATITUDE, LONGITUDE)
	return [nadir, sunrise, solarNoon, sunset, nextNadir].map(Number)
}

/**
 * @param {Date} date
 * @param {number} days
 */
function addDays(date, days) {
	const result = new Date(date)
	result.setDate(result.getDate() + days)
	return result
}
