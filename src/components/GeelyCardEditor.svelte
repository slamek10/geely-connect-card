<script lang="ts">
	import type { GeelyCardConfig, HomeAssistant } from '../types';
	import { carDevices, carDeviceName, type CarRegistryEntry } from '../carModel';
	import {
		CAR_MODELS,
		DEFAULT_CAR_COLOR,
		detectCarModel,
		resolveCarModel,
		type CarColorId,
		type CarModelId
	} from '../carColors';

	let {
		hass,
		config,
		onConfigChange
	}: {
		hass: HomeAssistant | undefined;
		config: GeelyCardConfig;
		onConfigChange: (next: GeelyCardConfig) => void;
	} = $props();

	let availableDevices = $derived.by(() => {
		const map = carDevices(hass?.entities as Record<string, CarRegistryEntry> | undefined);
		return Object.keys(map).map((id) => ({
			id,
			label: carDeviceName(hass?.devices?.[id]) || id
		}));
	});

	let activeModelDef = $derived.by(() => {
		if (config.model) return resolveCarModel(config.model);
		const devId = config.device_id || availableDevices[0]?.id;
		const dev = devId ? hass?.devices?.[devId] : undefined;
		return resolveCarModel(detectCarModel(dev?.model || dev?.name || config.name));
	});

	let selectedColor = $derived<CarColorId>(
		activeModelDef.colors.some((c) => c.id === config.color)
			? (config.color as CarColorId)
			: DEFAULT_CAR_COLOR
	);

	function update(patch: Partial<GeelyCardConfig>) {
		const next: GeelyCardConfig = { ...config, ...patch };
		for (const key of [
			'device_id',
			'entity_prefix',
			'name',
			'model',
			'mode',
			'tap_path',
			'unit_system',
			'pressure_unit',
			'image',
			'top_image',
			'language',
			'color'
		] as const) {
			if ((next[key] as string | undefined) === '') delete next[key];
		}
		onConfigChange(next);
	}

	function selectModel(value: string) {
		const model = (value || undefined) as CarModelId | undefined;
		const nextDef = resolveCarModel(model);
		const keepColor = nextDef.colors.some((c) => c.id === config.color)
			? config.color
			: nextDef.colors[0].id;
		update({ model, color: keepColor });
	}
</script>

<div class="editor">
	<label class="field">
		<span>Vehicle (auto-detected if empty)</span>
		<select
			value={config.device_id ?? ''}
			onchange={(e) => update({ device_id: (e.currentTarget as HTMLSelectElement).value })}
		>
			<option value="">Auto-detect first Geely Connect vehicle</option>
			{#each availableDevices as dev (dev.id)}
				<option value={dev.id}>{dev.label}</option>
			{/each}
		</select>
	</label>

	<label class="field">
		<span>Vehicle Model</span>
		<select
			value={config.model ?? ''}
			onchange={(e) => selectModel((e.currentTarget as HTMLSelectElement).value)}
		>
			<option value="">Auto-detect ({activeModelDef.name})</option>
			{#each CAR_MODELS as m (m.id)}
				<option value={m.id}>{m.name}</option>
			{/each}
		</select>
	</label>

	<div class="field">
		<span>Vehicle Color ({activeModelDef.name})</span>
		<div class="color-grid" role="radiogroup" aria-label="Vehicle Color">
			{#each activeModelDef.colors as opt (opt.id)}
				<button
					type="button"
					class="color-chip"
					class:selected={selectedColor === opt.id}
					role="radio"
					aria-checked={selectedColor === opt.id}
					onclick={() => update({ color: opt.id })}
				>
					<span class="swatch" style:background={opt.swatch}></span>
					<span class="cname">{opt.label.en}</span>
				</button>
			{/each}
		</div>
	</div>

	<label class="field">
		<span>Custom Name</span>
		<input
			type="text"
			placeholder={activeModelDef.name}
			value={config.name ?? ''}
			oninput={(e) => update({ name: (e.currentTarget as HTMLInputElement).value })}
		/>
	</label>

	<label class="field">
		<span>Display Mode</span>
		<select
			value={config.mode ?? 'full'}
			onchange={(e) =>
				update({
					mode: (e.currentTarget as HTMLSelectElement).value as 'full' | 'compact'
				})}
		>
			<option value="full">Full Dashboard (default)</option>
			<option value="compact">Compact Mini Card (opens full popup on tap)</option>
		</select>
	</label>

	{#if config.mode === 'compact'}
		<label class="field">
			<span>Tap Navigation Path (optional — leave empty for built-in popup)</span>
			<input
				type="text"
				placeholder="/lovelace/car"
				value={config.tap_path ?? ''}
				oninput={(e) => update({ tap_path: (e.currentTarget as HTMLInputElement).value })}
			/>
		</label>
	{/if}

	<div class="row-2">
		<label class="field">
			<span>Unit System</span>
			<select
				value={config.unit_system ?? 'auto'}
				onchange={(e) =>
					update({
						unit_system: (e.currentTarget as HTMLSelectElement).value as
							| 'auto'
							| 'metric'
							| 'imperial'
					})}
			>
				<option value="auto">Auto (Home Assistant)</option>
				<option value="metric">Metric (km, °C, bar)</option>
				<option value="imperial">Imperial (mi, °F, psi)</option>
			</select>
		</label>

		<label class="field">
			<span>Tire Pressure Unit</span>
			<select
				value={config.pressure_unit ?? 'auto'}
				onchange={(e) =>
					update({
						pressure_unit: (e.currentTarget as HTMLSelectElement).value as
							| 'auto'
							| 'bar'
							| 'psi'
							| 'kPa'
					})}
			>
				<option value="auto">Auto</option>
				<option value="bar">bar</option>
				<option value="psi">psi</option>
				<option value="kPa">kPa</option>
			</select>
		</label>
	</div>

	<label class="field">
		<span>Language</span>
		<select
			value={config.language ?? 'en'}
			onchange={(e) =>
				update({
					language: (e.currentTarget as HTMLSelectElement).value as 'en' | 'hr' | 'auto'
				})}
		>
			<option value="en">English (default)</option>
			<option value="hr">Hrvatski (hr)</option>
			<option value="auto">Auto (Home Assistant language)</option>
		</select>
	</label>

	<label class="field">
		<span>Entity Prefix Fallback (optional)</span>
		<input
			type="text"
			placeholder="garaza_geely_starray_em_i"
			value={config.entity_prefix ?? ''}
			oninput={(e) => update({ entity_prefix: (e.currentTarget as HTMLInputElement).value })}
		/>
	</label>

	<label class="field">
		<span>Custom Side Image URL (optional)</span>
		<input
			type="text"
			placeholder="/local/my-geely-side.webp"
			value={config.image ?? ''}
			oninput={(e) => update({ image: (e.currentTarget as HTMLInputElement).value })}
		/>
	</label>

	<label class="field">
		<span>Custom Top-Down Image URL (optional)</span>
		<input
			type="text"
			placeholder="/local/my-geely-top.webp"
			value={config.top_image ?? ''}
			oninput={(e) => update({ top_image: (e.currentTarget as HTMLInputElement).value })}
		/>
	</label>

	<div class="toggles">
		<label class="check">
			<input
				type="checkbox"
				checked={config.show_header !== false}
				onchange={(e) => update({ show_header: (e.currentTarget as HTMLInputElement).checked })}
			/>
			<span>Show header</span>
		</label>
		<label class="check">
			<input
				type="checkbox"
				checked={config.show_chips !== false}
				onchange={(e) => update({ show_chips: (e.currentTarget as HTMLInputElement).checked })}
			/>
			<span>Show status chips</span>
		</label>
		<label class="check">
			<input
				type="checkbox"
				checked={config.show_footer !== false}
				onchange={(e) => update({ show_footer: (e.currentTarget as HTMLInputElement).checked })}
			/>
			<span>Show footer</span>
		</label>
	</div>
</div>

<style>
	.editor {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		padding: 0.5rem 0;
		font-family: var(--primary-font-family, system-ui, -apple-system, sans-serif);
		color: var(--primary-text-color, inherit);
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		font-size: 0.85rem;
	}

	.field > span {
		font-weight: 500;
		opacity: 0.85;
	}

	.field input,
	.field select {
		padding: 0.45rem 0.6rem;
		border-radius: 6px;
		border: 1px solid var(--divider-color, rgba(128, 128, 128, 0.35));
		background: var(--card-background-color, transparent);
		color: inherit;
		font: inherit;
	}

	.color-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.45rem;
	}

	.color-chip {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.42rem 0.55rem;
		border-radius: 8px;
		border: 1px solid var(--divider-color, rgba(128, 128, 128, 0.35));
		background: transparent;
		color: inherit;
		font: inherit;
		font-size: 0.8rem;
		text-align: left;
		cursor: pointer;
		transition:
			border-color 140ms ease,
			background 140ms ease;
	}

	.color-chip:hover {
		border-color: var(--primary-color, #4cc9ff);
	}

	.color-chip.selected {
		border-color: var(--primary-color, #4cc9ff);
		background: rgba(76, 201, 255, 0.12);
		font-weight: 600;
	}

	.swatch {
		width: 1.15rem;
		height: 1.15rem;
		border-radius: 50%;
		border: 1px solid rgba(128, 128, 128, 0.45);
		flex-shrink: 0;
		box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.35);
	}

	.cname {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.row-2 {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.55rem;
	}

	.toggles {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		padding-top: 0.25rem;
	}

	.check {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.85rem;
		cursor: pointer;
	}
</style>
