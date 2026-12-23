<script lang="ts">
	/**
	 * The car, side on: custom URL from card config, else the bundled white
	 * Starray EM-i render; falls back to an SVG SUV silhouette if the image fails.
	 */
	import defaultSideImg from '../assets/starray-side.webp';
	import { colorMatrixValues, resolveCarColor, type CarColorId } from '../carColors';
	import HaIcon from './HaIcon.svelte';

	let {
		src,
		color,
		charging = false,
		alt
	}: { src?: string; color?: CarColorId; charging?: boolean; alt: string } = $props();

	let picture = $derived(src || defaultSideImg);
	let paint = $derived(resolveCarColor(color));
	let useFilter = $derived(!src && Boolean(paint.filter));
	let filterId = $derived(`geely-side-paint-${paint.id}`);
	let failed = $state(false);
	$effect(() => {
		void picture;
		failed = false;
	});

	const SPOKES = [0, 36, 72, 108, 144];
</script>

{#if !failed}
	<div class="photo">
		{#if useFilter && paint.filter}
			<svg class="paint-defs" aria-hidden="true">
				<defs>
					<filter id={filterId} color-interpolation-filters="sRGB">
						<feColorMatrix type="matrix" values={colorMatrixValues(paint.filter.rgb)} />
						<feComponentTransfer>
							<feFuncR
								type="gamma"
								amplitude={paint.filter.amplitude}
								exponent={paint.filter.exponent}
								offset={paint.filter.offset ?? 0}
							/>
							<feFuncG
								type="gamma"
								amplitude={paint.filter.amplitude}
								exponent={paint.filter.exponent}
								offset={paint.filter.offset ?? 0}
							/>
							<feFuncB
								type="gamma"
								amplitude={paint.filter.amplitude}
								exponent={paint.filter.exponent}
								offset={paint.filter.offset ?? 0}
							/>
						</feComponentTransfer>
					</filter>
				</defs>
			</svg>
		{/if}
		<img
			src={picture}
			{alt}
			style:filter={useFilter
				? `url(#${filterId}) drop-shadow(0 14px 18px rgba(0, 0, 0, 0.35))`
				: undefined}
			onerror={() => (failed = true)}
		/>
		{#if charging}
			<span class="plug" title={alt}><HaIcon icon="mdi:ev-plug-type2" size="0.95rem" /></span>
		{/if}
	</div>
{:else}
	<svg viewBox="0 0 640 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={alt}>
		<defs>
			<linearGradient id="car-img-body" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stop-color={paint.svgGradient[0]} />
				<stop offset=".6" stop-color={paint.svgGradient[1]} />
				<stop offset="1" stop-color={paint.svgGradient[2]} />
			</linearGradient>
			<linearGradient id="car-img-glass" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0" stop-color="#2a3f49" />
				<stop offset="1" stop-color="#0c151a" />
			</linearGradient>
			<radialGradient id="car-img-shadow" cx=".5" cy=".5" r=".5">
				<stop offset="0" stop-color="rgba(0,0,0,.55)" />
				<stop offset="1" stop-color="rgba(0,0,0,0)" />
			</radialGradient>
			<radialGradient id="car-img-rim" cx=".5" cy=".5" r=".5">
				<stop offset="0" stop-color="#d7dde1" />
				<stop offset=".65" stop-color="#7d878f" />
				<stop offset="1" stop-color="#3a4349" />
			</radialGradient>
		</defs>
		<ellipse cx="324" cy="236" rx="292" ry="14" fill="url(#car-img-shadow)" />
		<path
			d="M58 206 L50 200 C44 182 44 158 50 140 L58 112 C66 86 84 64 104 56 L150 48 L410 44 C440 46 470 70 498 100 L524 112 C566 118 598 126 608 140 C616 152 616 178 612 196 L606 206 L548 206 A52 52 0 0 0 444 206 L204 206 A52 52 0 0 0 100 206 Z"
			fill="url(#car-img-body)"
			stroke="#b3bcc4"
			stroke-width="1.5"
		/>
		<path d="M140 46 L412 42 L414 36 L142 40 Z" fill="#23282c" />
		<path d="M100 104 C108 82 118 66 132 60 L178 56 L178 104 Z" fill="url(#car-img-glass)" />
		<path d="M186 56 L300 52 L300 104 L186 104 Z" fill="url(#car-img-glass)" />
		<path d="M310 52 L404 50 C430 54 456 76 480 104 L310 104 Z" fill="url(#car-img-glass)" />
		<path
			d="M178 56 L186 56 L186 104 L178 104 Z M300 52 L310 52 L310 104 L300 104 Z"
			fill="#11181c"
		/>
		<path d="M96 108 L486 108" stroke="#2a3035" stroke-width="3" />
		<path
			d="M305 112 L305 192 M450 110 C456 140 456 170 452 192 M184 112 C178 140 178 170 184 192"
			stroke="#b8c1c8"
			stroke-width="1.3"
			fill="none"
		/>
		<rect x="250" y="124" width="30" height="4" rx="2" fill="#a9b2b9" />
		<rect x="390" y="122" width="30" height="4" rx="2" fill="#a9b2b9" />
		<path
			d="M96 206 A56 56 0 0 1 208 206 M440 206 A56 56 0 0 1 552 206"
			stroke="#23282c"
			stroke-width="9"
			fill="none"
		/>
		<path d="M210 200 L438 200" stroke="#23282c" stroke-width="12" stroke-linecap="round" />
		<path
			d="M556 200 L606 200 M52 200 L94 200"
			stroke="#23282c"
			stroke-width="10"
			stroke-linecap="round"
		/>
		<path d="M576 124 L612 140" stroke="#eaf7ff" stroke-width="5" stroke-linecap="round" />
		<path d="M46 132 L74 124" stroke="#ff4b5a" stroke-width="5" stroke-linecap="round" />
		<path d="M470 100 L492 98 L494 110 L476 112 Z" fill="#23282c" />
		<rect
			class="port"
			class:charging
			x="120"
			y="118"
			width="22"
			height="14"
			rx="3"
			fill="#0e2733"
			stroke-width="2"
		/>
		{#each [152, 496] as cx (cx)}
			<circle {cx} cy="206" r="44" fill="#14181b" />
			<circle {cx} cy="206" r="31" fill="url(#car-img-rim)" />
			<g stroke="#3e474d" stroke-width="5">
				{#each SPOKES as angle (angle)}
					<line x1={cx} y1="177" x2={cx} y2="235" transform="rotate({angle} {cx} 206)" />
				{/each}
			</g>
			<circle {cx} cy="206" r="8" fill="#252b30" />
		{/each}
	</svg>
{/if}

<style>
	svg {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: contain;
	}

	.paint-defs {
		position: absolute;
		width: 0;
		height: 0;
		pointer-events: none;
	}

	.photo {
		position: relative;
		height: 100%;
		margin: 0 -7.5%;
	}

	.photo img {
		display: block;
		width: 100%;
		height: 100%;
		max-height: 15rem;
		object-fit: contain;
		filter: drop-shadow(0 14px 18px rgba(0, 0, 0, 0.35));
	}

	.plug {
		position: absolute;
		right: 12%;
		top: 8%;
		display: grid;
		place-items: center;
		width: 1.7rem;
		height: 1.7rem;
		border-radius: 50%;
		background: rgba(14, 39, 51, 0.85);
		border: 1.5px solid #5fc8ff;
		color: #5fc8ff;
		box-shadow: 0 0 10px #5fc8ff;
		animation: pulse 2.4s ease-in-out infinite;
	}

	@keyframes pulse {
		50% {
			box-shadow: 0 0 3px #5fc8ff;
		}
	}

	.port {
		stroke: #59656d;
	}

	.port.charging {
		stroke: #5fc8ff;
		filter: drop-shadow(0 0 6px #5fc8ff);
		animation: glow 2.4s ease-in-out infinite;
	}

	@keyframes glow {
		50% {
			filter: drop-shadow(0 0 2px #5fc8ff);
		}
	}
</style>
