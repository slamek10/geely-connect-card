<script lang="ts">
	import { ALL_PANELS, type GeelyCardConfig, type HomeAssistant, type PanelId } from '../types';
	import { carDevices, carDeviceName, type CarRegistryEntry } from '../carModel';
	import { CAR_ACTIONS, type CarAction } from '../carActions';
	import { SUPPORTED_LANGUAGES, type LangCode } from '../i18n';
	import {
		CAR_MODELS,
		DEFAULT_CAR_COLOR,
		detectCarModel,
		resolveCarModel,
		type CarColorId,
		type CarModelId
	} from '../carColors';
	import SearchableSelect, { type SelectOption } from './SearchableSelect.svelte';
	import { CARD_LAYOUTS, resolveLayout, type CardLayoutId } from '../layouts';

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

	const PANEL_LABELS: Record<PanelId, string> = {
		climate: 'Climate & Cabin',
		body: 'Doors & Tires',
		charging: 'Charging',
		driving: 'Driving',
		location: 'Location',
		service: 'Diagnostics'
	};

	const ACTION_LABELS: Record<CarAction, string> = {
		lock: 'Lock',
		climate: 'Climate',
		defrost: 'Defrost',
		seat: 'Seat',
		ventilate: 'Ventilate',
		trunk: 'Trunk',
		frunk: 'Frunk',
		find: 'Find',
		charging: 'Charging'
	};

	function update(patch: Partial<GeelyCardConfig>) {
		const next: GeelyCardConfig = { ...config, ...patch };
		for (const key of [
			'device_id',
			'entity_prefix',
			'name',
			'model',
			'mode',
			'layout_style',
			'tap_path',
			'theme',
			'unit_system',
			'pressure_unit',
			'weather_entity',
			'address_entity',
			'charger_energy_entity',
			'charger_energy_entity_low',
			'tariff_mode',
			'low_tariff_start',
			'low_tariff_end',
			'currency',
			'image',
			'top_image',
			'language',
			'color'
		] as const) {
			if ((next[key] as string | undefined) === '') delete next[key];
		}
		if (next.electricity_price !== undefined && !Number.isFinite(next.electricity_price)) {
			delete next.electricity_price;
		}
		if (
			next.electricity_price_low !== undefined &&
			!Number.isFinite(next.electricity_price_low)
		) {
			delete next.electricity_price_low;
		}
		if (next.tariff_mode === 'single') {
			delete next.tariff_mode;
		}
		if (next.hidden_panels && next.hidden_panels.length === 0) delete next.hidden_panels;
		if (next.quick_actions && next.quick_actions.length === 0) delete next.quick_actions;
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

	function togglePanel(panel: PanelId, visible: boolean) {
		const hidden = new Set<PanelId>(config.hidden_panels ?? []);
		if (visible) hidden.delete(panel);
		else hidden.add(panel);
		update({ hidden_panels: [...hidden] });
	}

	function toggleAction(action: CarAction, enabled: boolean) {
		const current = new Set<CarAction>(
			config.quick_actions && config.quick_actions.length > 0 ? config.quick_actions : CAR_ACTIONS
		);
		if (enabled) current.add(action);
		else current.delete(action);
		const ordered = CAR_ACTIONS.filter((a) => current.has(a));
		update({
			quick_actions: ordered.length === CAR_ACTIONS.length ? undefined : ordered
		});
	}

	let activeActions = $derived(
		new Set<CarAction>(
			config.quick_actions && config.quick_actions.length > 0 ? config.quick_actions : CAR_ACTIONS
		)
	);
	let hiddenPanels = $derived(new Set<PanelId>(config.hidden_panels ?? []));

	function formatEntityOption(entityId: string): SelectOption {
		const st = hass?.states?.[entityId];
		const fn = typeof st?.attributes?.friendly_name === 'string' ? st.attributes.friendly_name : '';
		return {
			value: entityId,
			label: fn || entityId,
			sublabel: fn && fn !== entityId ? entityId : undefined
		};
	}

	let vehicleOptions = $derived<SelectOption[]>([
		{ value: '', label: 'Auto-detect first Geely Connect vehicle' },
		...availableDevices.map((d) => ({ value: d.id, label: d.label }))
	]);

	let modelOptions = $derived<SelectOption[]>([
		{ value: '', label: `Auto-detect (${activeModelDef.name})` },
		...CAR_MODELS.map((m) => ({ value: m.id, label: m.name }))
	]);

	const modeOptions: SelectOption[] = [
		{ value: 'full', label: 'Full Dashboard' },
		{ value: 'compact', label: 'Compact Mini (+ popup)' }
	];

	const layoutStyleOptions: SelectOption[] = CARD_LAYOUTS.map((l) => ({
		value: l.id,
		label: l.name
	}));

	const themeOptions: SelectOption[] = [
		{ value: 'dark', label: 'Dark (default)' },
		{ value: 'light', label: 'Light' },
		{ value: 'auto', label: 'Auto (Home Assistant)' }
	];

	const unitSystemOptions: SelectOption[] = [
		{ value: 'auto', label: 'Auto (Home Assistant)' },
		{ value: 'metric', label: 'Metric (km, °C, bar)' },
		{ value: 'imperial', label: 'Imperial (mi, °F, psi)' }
	];

	const pressureUnitOptions: SelectOption[] = [
		{ value: 'auto', label: 'Auto' },
		{ value: 'bar', label: 'bar' },
		{ value: 'psi', label: 'psi' },
		{ value: 'kPa', label: 'kPa' }
	];

	const languageOptions: SelectOption[] = [
		...SUPPORTED_LANGUAGES.map((l) => ({ value: l.code, label: l.label })),
		{ value: 'auto', label: 'Auto (Home Assistant language)' }
	];

	const tariffModeOptions: SelectOption[] = [
		{ value: 'single', label: 'Single tariff (1-tarifno)' },
		{ value: 'dual', label: 'Dual tariff — High / Low (2-tarifno VT/NT)' }
	];

	let weatherEntities = $derived.by<SelectOption[]>(() => {
		const ids = Object.keys(hass?.states ?? {})
			.filter((id) => id.startsWith('weather.'))
			.sort();
		if (config.weather_entity && !ids.includes(config.weather_entity)) {
			ids.unshift(config.weather_entity);
		}
		return [{ value: '', label: 'None' }, ...ids.map(formatEntityOption)];
	});

	let addressEntities = $derived.by<SelectOption[]>(() => {
		const allSensors = Object.keys(hass?.states ?? {}).filter((id) => id.startsWith('sensor.'));
		const priorityRe = /address|adresa|geocode|location|lokacij|street|ulica|place|grad|city/i;
		const prioritized = allSensors
			.filter((id) => {
				const fn = String(hass?.states?.[id]?.attributes?.friendly_name ?? '');
				return priorityRe.test(id) || priorityRe.test(fn);
			})
			.sort();
		const rest = allSensors.filter((id) => !prioritized.includes(id)).sort();
		const ids = [...prioritized, ...rest];
		if (config.address_entity && !ids.includes(config.address_entity)) {
			ids.unshift(config.address_entity);
		}
		return [{ value: '', label: 'None' }, ...ids.map(formatEntityOption)];
	});

	let energyEntities = $derived.by<SelectOption[]>(() => {
		const ids = Object.keys(hass?.states ?? {})
			.filter((id) => {
				if (!id.startsWith('sensor.')) return false;
				const attrs = hass?.states?.[id]?.attributes ?? {};
				const dc = String(attrs.device_class ?? '').toLowerCase();
				const unit = String(attrs.unit_of_measurement ?? '').toLowerCase();
				return dc === 'energy' || unit === 'kwh' || unit === 'wh' || unit === 'mwh';
			})
			.sort();
		if (config.charger_energy_entity && !ids.includes(config.charger_energy_entity)) {
			ids.unshift(config.charger_energy_entity);
		}
		if (config.charger_energy_entity_low && !ids.includes(config.charger_energy_entity_low)) {
			ids.unshift(config.charger_energy_entity_low);
		}
		return [{ value: '', label: 'None' }, ...ids.map(formatEntityOption)];
	});
</script>

<div class="editor">
	<div class="field">
		<span>Vehicle (auto-detected if empty)</span>
		<SearchableSelect
			options={vehicleOptions}
			value={config.device_id ?? ''}
			searchPlaceholder="Search vehicles..."
			onChange={(v) => update({ device_id: v })}
		/>
	</div>

	<div class="field">
		<span>Vehicle Model</span>
		<SearchableSelect
			options={modelOptions}
			value={config.model ?? ''}
			searchPlaceholder="Search models..."
			onChange={(v) => selectModel(v)}
		/>
	</div>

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

	<div class="row-2">
		<div class="field">
			<span>Display Mode</span>
			<SearchableSelect
				options={modeOptions}
				value={config.mode ?? 'full'}
				searchPlaceholder="Search modes..."
				onChange={(v) => update({ mode: v as 'full' | 'compact' })}
			/>
		</div>

		<div class="field">
			<span>Card Style</span>
			<SearchableSelect
				options={layoutStyleOptions}
				value={resolveLayout(config.layout_style).id}
				searchPlaceholder="Search styles..."
				onChange={(v) => update({ layout_style: v as CardLayoutId })}
			/>
		</div>
	</div>

	<div class="field">
		<span>Theme</span>
		<SearchableSelect
			options={themeOptions}
			value={config.theme ?? 'dark'}
			searchPlaceholder="Search themes..."
			onChange={(v) => update({ theme: v as 'dark' | 'light' | 'auto' })}
		/>
	</div>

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
		<div class="field">
			<span>Unit System</span>
			<SearchableSelect
				options={unitSystemOptions}
				value={config.unit_system ?? 'auto'}
				searchPlaceholder="Search units..."
				onChange={(v) => update({ unit_system: v as 'auto' | 'metric' | 'imperial' })}
			/>
		</div>

		<div class="field">
			<span>Tire Pressure Unit</span>
			<SearchableSelect
				options={pressureUnitOptions}
				value={config.pressure_unit ?? 'auto'}
				searchPlaceholder="Search pressure..."
				onChange={(v) => update({ pressure_unit: v as 'auto' | 'bar' | 'psi' | 'kPa' })}
			/>
		</div>
	</div>

	<div class="field">
		<span>Language</span>
		<SearchableSelect
			options={languageOptions}
			value={config.language ?? 'en'}
			searchPlaceholder="Search languages..."
			onChange={(v) => update({ language: v as LangCode | 'auto' })}
		/>
	</div>

	<div class="section-lbl">Smart Alerts & Optional Entities</div>

	<div class="field">
		<span>Weather Entity (rain alert)</span>
		<SearchableSelect
			options={weatherEntities}
			value={config.weather_entity ?? ''}
			searchPlaceholder="Search weather entities..."
			onChange={(v) => update({ weather_entity: v })}
		/>
	</div>

	<div class="field">
		<span>Address Entity (optional)</span>
		<SearchableSelect
			options={addressEntities}
			value={config.address_entity ?? ''}
			searchPlaceholder="Search sensor entities..."
			onChange={(v) => update({ address_entity: v })}
		/>
	</div>

	<div class="section-lbl">Charging Cost & Electricity Tariff</div>

	<div class="field">
		<span>Electricity Meter Tariff</span>
		<SearchableSelect
			options={tariffModeOptions}
			value={config.tariff_mode ?? 'single'}
			searchPlaceholder="Search tariff..."
			onChange={(v) => update({ tariff_mode: v as 'single' | 'dual' })}
		/>
	</div>

	<div class="field">
		<span>
			{config.tariff_mode === 'dual'
				? 'Charger Energy Entity — High Tariff / VT (kWh)'
				: 'Charger Energy Entity (kWh)'}
		</span>
		<SearchableSelect
			options={energyEntities}
			value={config.charger_energy_entity ?? ''}
			searchPlaceholder="Search energy sensors..."
			onChange={(v) => update({ charger_energy_entity: v })}
		/>
	</div>

	{#if config.tariff_mode === 'dual'}
		<div class="field">
			<span>Charger Energy Entity — Low Tariff / NT (optional)</span>
			<SearchableSelect
				options={energyEntities}
				value={config.charger_energy_entity_low ?? ''}
				searchPlaceholder="Search energy sensors..."
				onChange={(v) => update({ charger_energy_entity_low: v })}
			/>
		</div>

		<div class="row-3">
			<label class="field">
				<span>High / VT Price</span>
				<input
					type="number"
					step="0.01"
					min="0"
					placeholder="0.16"
					value={config.electricity_price ?? ''}
					oninput={(e) => {
						const raw = (e.currentTarget as HTMLInputElement).value;
						update({ electricity_price: raw === '' ? undefined : Number(raw) });
					}}
				/>
			</label>

			<label class="field">
				<span>Low / NT Price</span>
				<input
					type="number"
					step="0.01"
					min="0"
					placeholder="0.08"
					value={config.electricity_price_low ?? ''}
					oninput={(e) => {
						const raw = (e.currentTarget as HTMLInputElement).value;
						update({ electricity_price_low: raw === '' ? undefined : Number(raw) });
					}}
				/>
			</label>

			<label class="field">
				<span>Currency</span>
				<input
					type="text"
					placeholder="€"
					value={config.currency ?? ''}
					oninput={(e) => update({ currency: (e.currentTarget as HTMLInputElement).value })}
				/>
			</label>
		</div>

		<div class="row-2">
			<label class="field">
				<span>Low Tariff Start (NT)</span>
				<input
					type="time"
					value={config.low_tariff_start ?? '22:00'}
					oninput={(e) => update({ low_tariff_start: (e.currentTarget as HTMLInputElement).value })}
				/>
			</label>

			<label class="field">
				<span>Low Tariff End (NT)</span>
				<input
					type="time"
					value={config.low_tariff_end ?? '08:00'}
					oninput={(e) => update({ low_tariff_end: (e.currentTarget as HTMLInputElement).value })}
				/>
			</label>
		</div>
	{:else}
		<div class="row-2">
			<label class="field">
				<span>Price / kWh</span>
				<input
					type="number"
					step="0.01"
					min="0"
					placeholder="0.15"
					value={config.electricity_price ?? ''}
					oninput={(e) => {
						const raw = (e.currentTarget as HTMLInputElement).value;
						update({ electricity_price: raw === '' ? undefined : Number(raw) });
					}}
				/>
			</label>

			<label class="field">
				<span>Currency</span>
				<input
					type="text"
					placeholder="€"
					value={config.currency ?? ''}
					oninput={(e) => update({ currency: (e.currentTarget as HTMLInputElement).value })}
				/>
			</label>
		</div>
	{/if}

	<div class="section-lbl">Visible Panels</div>
	<div class="toggles">
		{#each ALL_PANELS as panelId (panelId)}
			<label class="check">
				<input
					type="checkbox"
					checked={!hiddenPanels.has(panelId)}
					onchange={(e) => togglePanel(panelId, (e.currentTarget as HTMLInputElement).checked)}
				/>
				<span>{PANEL_LABELS[panelId]}</span>
			</label>
		{/each}
	</div>

	<div class="section-lbl">Quick Actions</div>
	<div class="toggles">
		{#each CAR_ACTIONS as act (act)}
			<label class="check">
				<input
					type="checkbox"
					checked={activeActions.has(act)}
					onchange={(e) => toggleAction(act, (e.currentTarget as HTMLInputElement).checked)}
				/>
				<span>{ACTION_LABELS[act]}</span>
			</label>
		{/each}
	</div>

	<div class="section-lbl">Advanced</div>

	<label class="field">
		<span>Entity Prefix Fallback (optional)</span>
		<input
			type="text"
			placeholder="garaza_geely_starray_em_i"
			value={config.entity_prefix ?? ''}
			oninput={(e) => update({ entity_prefix: (e.currentTarget as HTMLInputElement).value })}
		/>
	</label>

	<div class="row-2">
		<label class="field">
			<span>Custom Side Image URL</span>
			<input
				type="text"
				placeholder="/local/my-geely-side.webp"
				value={config.image ?? ''}
				oninput={(e) => update({ image: (e.currentTarget as HTMLInputElement).value })}
			/>
		</label>

		<label class="field">
			<span>Custom Top-Down Image URL</span>
			<input
				type="text"
				placeholder="/local/my-geely-top.webp"
				value={config.top_image ?? ''}
				oninput={(e) => update({ top_image: (e.currentTarget as HTMLInputElement).value })}
			/>
		</label>
	</div>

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
		gap: 0.72rem;
		padding: 0.5rem 0;
		font-family: var(--primary-font-family, system-ui, -apple-system, sans-serif);
		color: var(--primary-text-color, inherit);
	}

	.section-lbl {
		font-size: 0.72rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		opacity: 0.65;
		padding-top: 0.35rem;
		border-top: 1px solid var(--divider-color, rgba(128, 128, 128, 0.25));
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		font-size: 0.84rem;
		min-width: 0;
	}

	.field > span {
		font-weight: 500;
		opacity: 0.85;
	}

	.field input {
		padding: 0.42rem 0.55rem;
		border-radius: 6px;
		border: 1px solid var(--divider-color, rgba(128, 128, 128, 0.35));
		background: var(--card-background-color, transparent);
		color: inherit;
		font: inherit;
		min-width: 0;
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

	.row-3 {
		display: grid;
		grid-template-columns: 1fr 1fr 0.65fr;
		gap: 0.5rem;
	}

	.toggles {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem 1rem;
	}

	.check {
		display: inline-flex;
		align-items: center;
		gap: 0.38rem;
		font-size: 0.82rem;
		cursor: pointer;
	}
</style>
