<script>
	import { colorAt, solarSteps } from '#lib/sky.js'
	import icon from '#img/noun-sunset.svg'
	import { slide } from 'svelte/transition'

	let now = $state(Date.now())
	/** @type {number | null} heure choisie avec le curseur ; `null` : l'heure réelle */
	let chosen = $state(null)
	let isOpen = $state(false)

	/** @type {HTMLInputElement | undefined} */
	let slider = $state()

	const time = $derived(chosen ?? now)
	const steps = $derived(solarSteps(now))
	const localeTime = $derived(
		new Date(time).toLocaleTimeString('fr', { hour: '2-digit', minute: '2-digit' })
	)
	const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone

	const min = $derived(steps[0])
	const max = $derived(steps[4])
	const gradient = $derived(dayGradient(min, max))

	$effect(() => {
		document.documentElement.style.setProperty('--bg-html', colorAt(time))
	})

	// Le fond suit le soleil tant que la page reste ouverte
	$effect(() => {
		const timer = setInterval(() => (now = Date.now()), 60_000)
		return () => clearInterval(timer)
	})

	/**
	 * Couleurs de la journée, un repère toutes les 20 minutes environ. Le centre de la poignée
	 * s'arrête à une demi-poignée des bords : le dégradé est décalé d'autant, pour que la couleur
	 * sous la poignée soit bien celle du fond.
	 *
	 * @param {number} start
	 * @param {number} end
	 */
	function dayGradient(start, end) {
		const count = 72
		const colors = Array.from({ length: count + 1 }, (_, i) => {
			const share = i / count
			const position = `calc(var(--thumb) / 2 + (100% - var(--thumb)) * ${share.toFixed(4)})`
			return `${colorAt(start + share * (end - start))} ${position}`
		})
		return `linear-gradient(to right, ${colors.join(', ')})`
	}

	function reset() {
		chosen = null
		// Le bouton disparaît : le focus revient sur le curseur
		slider?.focus()
	}
</script>

<div>
	<button
		type="button"
		onclick={() => (isOpen = !isOpen)}
		aria-expanded={isOpen}
		aria-label="Changer la couleur du fond selon l'heure du jour"
		title="Changer la couleur du fond selon l'heure du jour"
	>
		<img src={icon} alt="" width="36" height="36" />
	</button>
</div>

{#if isOpen}
	<div class="picker" transition:slide>
		<p>{localeTime} ({timeZone})</p>
		<div class="controls">
			<input
				bind:this={slider}
				type="range"
				aria-label="Heure du jour"
				aria-valuetext={localeTime}
				{min}
				{max}
				step="60000"
				bind:value={() => time, (value) => (chosen = value)}
				style:--gradient={gradient}
			/>
			<button
				type="button"
				class="reset"
				class:unused={chosen === null}
				onclick={reset}
				aria-label="Revenir à l'heure actuelle"
				title="Revenir à l'heure actuelle"
			>
				<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
					<path d="M4 4v6h6M4.5 10a8 8 0 1 1-.4 4" />
				</svg>
			</button>
		</div>
	</div>
{/if}

<style>
	div {
		text-align: center;
	}
	.picker {
		background-color: rgb(255 255 255 / 60%);
		padding: 1rem;
	}
	.picker p {
		margin-top: 0;
		margin-bottom: 0.5rem;
		font-family: var(--mono);
	}
	button {
		background: none;
		border: none;
		border-radius: 1em;
		cursor: pointer;
	}
	button:hover {
		background-color: rgb(255 255 255 / 40%);
	}

	/* La colonne de gauche, vide, garde le curseur centré */
	.controls {
		display: grid;
		grid-template-columns: 4.4rem minmax(0, 1fr) 4.4rem;
		align-items: center;
		gap: 0.6rem;
		max-width: 60rem;
		margin: 0 auto;
	}
	.reset {
		display: grid;
		place-items: center;
		width: 4.4rem;
		height: 4.4rem;
		padding: 0;
		color: inherit;
	}
	/* Sa place reste réservée : rien ne bouge quand il apparaît */
	.unused {
		visibility: hidden;
	}
	.reset path {
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	input[type='range'] {
		--thumb: 1.8rem;
		grid-column: 2;
		appearance: none;
		width: 100%;
		height: 4.4rem;
		margin: 0;
		background: none;
		border-radius: 0.6rem;
		cursor: pointer;
	}
	/* Les deux moteurs refusent une règle commune : leurs sélecteurs restent séparés */
	input::-webkit-slider-runnable-track {
		box-sizing: border-box;
		height: 2.8rem;
		background: var(--gradient);
		border-radius: 0.6rem;
		box-shadow: inset 0 0 0 1px rgb(0 0 0 / 30%);
	}
	input::-moz-range-track {
		box-sizing: border-box;
		height: 2.8rem;
		background: var(--gradient);
		border-radius: 0.6rem;
		box-shadow: inset 0 0 0 1px rgb(0 0 0 / 30%);
	}
	input::-webkit-slider-thumb {
		appearance: none;
		box-sizing: border-box;
		width: var(--thumb);
		height: 3.8rem;
		margin-top: -0.5rem;
		background: var(--bg-html);
		border: 3px solid white;
		border-radius: 0.6rem;
		box-shadow: 0 0 0 1.5px #222;
	}
	input::-moz-range-thumb {
		box-sizing: border-box;
		width: var(--thumb);
		height: 3.8rem;
		background: var(--bg-html);
		border: 3px solid white;
		border-radius: 0.6rem;
		box-shadow: 0 0 0 1.5px #222;
	}
</style>
