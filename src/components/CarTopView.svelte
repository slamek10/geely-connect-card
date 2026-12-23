<script lang="ts">
	/**
	 * The car straight from above, front up, driver's side left, with open
	 * doors, tailgate, hood, and sunroof highlighted over it.
	 */
	import { fade } from 'svelte/transition';
	import defaultTopImg from '../assets/starray-topdown.webp';
	import { colorMatrixValues, resolveCarColor, type CarColorId } from '../carColors';
	import type { OpenPart } from '../carModel';

	let {
		open = [],
		alt = '',
		src,
		color
	}: {
		open?: OpenPart[];
		alt?: string;
		src?: string;
		color?: CarColorId;
	} = $props();

	let picture = $derived(src || defaultTopImg);
	let paint = $derived(resolveCarColor(color));
	let useFilter = $derived(!src && Boolean(paint.filter));
	let filterId = $derived(`geely-top-paint-${paint.id}`);

	const LENGTH = 208;
	const at = (percent: number) => (percent / 100) * LENGTH;

	const DOORS: Record<'fl' | 'fr' | 'rl' | 'rr', { side: -1 | 1; from: number; to: number }> = {
		fl: { side: -1, from: at(36), to: at(55) },
		fr: { side: 1, from: at(36), to: at(55) },
		rl: { side: -1, from: at(55), to: at(73) },
		rr: { side: 1, from: at(55), to: at(73) }
	};

	const SWING = (50 * Math.PI) / 180;
	const doorLine = (door: (typeof DOORS)['fl']) => {
		const x = door.side < 0 ? 2 : 98;
		const length = (door.to - door.from) * 0.95;
		return {
			x1: x,
			y1: door.from,
			x2: x + door.side * length * Math.sin(SWING),
			y2: door.from + length * Math.cos(SWING)
		};
	};

	let shown = $derived(new Set(open));

	const reduced =
		typeof window !== 'undefined' &&
		window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
	const t = { duration: reduced ? 0 : 150 };
</script>

<div class="car">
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
	<img src={picture} {alt} style:filter={useFilter ? `url(#${filterId})` : undefined} />
	<svg class="overlay" viewBox="-40 -10 180 248" aria-hidden="true">
		{#if shown.has('hood')}
			<rect transition:fade={t} class="tint" x="11" y={at(2)} width="78" height={at(22)} rx="18" />
		{/if}
		{#if shown.has('sunroof')}
			<rect
				transition:fade={t}
				class="roof"
				x="28"
				y={at(46)}
				width="44"
				height={at(32.5)}
				rx="4"
			/>
		{/if}
		{#each Object.entries(DOORS) as [key, door] (key)}
			{#if shown.has(key as OpenPart)}
				{@const line = doorLine(door)}
				<g transition:fade={t}>
					<rect
						class="tint"
						x={door.side < 0 ? 0 : 92}
						y={door.from}
						width="8"
						height={door.to - door.from}
						rx="3"
					/>
					<line class="door" {...line} />
				</g>
			{/if}
		{/each}
		{#if shown.has('trunk')}
			<g transition:fade={t}>
				<rect class="tint" x="10" y={at(93)} width="80" height={at(7)} rx="4" />
				<path class="gate" d="M18 {LENGTH + 1} H82 L88 {LENGTH + 22} H12 Z" />
			</g>
		{/if}
	</svg>
</div>

<style>
	.car {
		position: relative;
		aspect-ratio: 100 / 208;
		height: 100%;
	}

	img {
		display: block;
		width: 100%;
		height: 100%;
	}

	.paint-defs {
		position: absolute;
		width: 0;
		height: 0;
		pointer-events: none;
	}

	svg.overlay {
		position: absolute;
		left: -40%;
		top: calc(-10 / 208 * 100%);
		width: 180%;
		height: calc(248 / 208 * 100%);
		overflow: visible;
		pointer-events: none;
	}

	.tint {
		fill: #ff6b5f;
		opacity: 0.55;
	}

	.door {
		stroke: #ff6b5f;
		stroke-width: 4;
		stroke-linecap: round;
	}

	.gate {
		fill: #ff6b5f;
		opacity: 0.9;
		stroke: #ff6b5f;
		stroke-width: 3;
		stroke-linejoin: round;
	}

	.roof {
		fill: rgba(242, 184, 75, 0.12);
		stroke: #f2b84b;
		stroke-width: 2.5;
	}
</style>
