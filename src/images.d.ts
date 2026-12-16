// Imports d'images déclinées par vite-imagetools (voir vite.config.js)
declare module '*?vignette' {
	const picture: import('./app.d.ts').Picture
	export default picture
}
