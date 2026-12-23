<script lang="ts">
	/**
	 * Lightweight dark map preview using CARTO Dark Matter raster tiles centered
	 * on the vehicle's GPS coordinates — zero external mapping SDK required.
	 */
	let { lat, lon, zoom = 14 }: { lat: number; lon: number; zoom?: number } = $props();

	const TILE_SIZE = 256;

	let tileGrid = $derived.by(() => {
		const n = 2 ** zoom;
		const xFloat = ((lon + 180) / 360) * n;
		const latRad = (lat * Math.PI) / 180;
		const yFloat =
			((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n;

		const cx = Math.floor(xFloat);
		const cy = Math.floor(yFloat);
		const offsetX = (xFloat - cx) * TILE_SIZE;
		const offsetY = (yFloat - cy) * TILE_SIZE;

		const tiles: { key: string; url: string; left: number; top: number }[] = [];
		for (let dx = -1; dx <= 1; dx++) {
			for (let dy = -1; dy <= 1; dy++) {
				const tx = (((cx + dx) % n) + n) % n;
				const ty = cy + dy;
				if (ty < 0 || ty >= n) continue;
				const sub = ['a', 'b', 'c', 'd'][Math.abs(tx + ty) % 4];
				tiles.push({
					key: `${zoom}-${tx}-${ty}`,
					url: `https://${sub}.basemaps.cartocdn.com/dark_all/${zoom}/${tx}/${ty}@2x.png`,
					left: dx * TILE_SIZE - offsetX,
					top: dy * TILE_SIZE - offsetY
				});
			}
		}
		return tiles;
	});
</script>

<div class="mini-map" aria-hidden="true">
	<div class="tiles">
		{#each tileGrid as tile (tile.key)}
			<img
				src={tile.url}
				alt=""
				loading="lazy"
				style="transform: translate({tile.left}px, {tile.top}px)"
			/>
		{/each}
	</div>
	<div class="pin">
		<span class="pulse"></span>
		<span class="dot"></span>
	</div>
</div>

<style>
	.mini-map {
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
		background: linear-gradient(150deg, #1b313a 0%, #11222b 100%);
	}

	.tiles {
		position: absolute;
		left: 50%;
		top: 50%;
		width: 0;
		height: 0;
	}

	.tiles img {
		position: absolute;
		left: 0;
		top: 0;
		width: 256px;
		height: 256px;
		max-width: none;
		user-select: none;
		pointer-events: none;
		opacity: 0.92;
	}

	.pin {
		position: absolute;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -50%);
		z-index: 1;
		display: grid;
		place-items: center;
	}

	.dot {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		background: #4cc9ff;
		border: 2px solid #ffffff;
		box-shadow: 0 0 12px rgba(76, 201, 255, 0.85);
	}

	.pulse {
		position: absolute;
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background: rgba(76, 201, 255, 0.28);
		border: 1px solid rgba(76, 201, 255, 0.55);
	}
</style>
