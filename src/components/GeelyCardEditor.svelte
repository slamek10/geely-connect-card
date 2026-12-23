<script lang="ts">
	import type { GeelyCardConfig, HomeAssistant } from '../types';
	import { carDevices, carDeviceName, type CarRegistryEntry } from '../carModel';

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

	function update(patch: Partial<GeelyCardConfig>) {
		const next: GeelyCardConfig = { ...config, ...patch };
		for (const key of ['device_id', 'entity_prefix', 'name', 'image', 'top_image', 'language'] as const) {
			if (next[key] === '') delete next[key];
		}
		onConfigChange(next);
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
		<span>Custom Name</span>
		<input
			type="text"
			placeholder="Geely Starray EM-i"
			value={config.name ?? ''}
			oninput={(e) => update({ name: (e.currentTarget as HTMLInputElement).value })}
		/>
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
		<span>Language</span>
		<select
			value={config.language ?? ''}
			onchange={(e) =>
				update({
					language: ((e.currentTarget as HTMLSelectElement).value || undefined) as
						| 'en'
						| 'hr'
						| undefined
				})}
		>
			<option value="">Home Assistant default</option>
			<option value="en">English (en)</option>
			<option value="hr">Hrvatski (hr)</option>
		</select>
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
		gap: 0.3rem;
		font-size: 0.85rem;
	}

	.field span {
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
