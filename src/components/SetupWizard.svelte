<script lang="ts">
	import { ALL_PANELS, type GeelyCardConfig, type PanelId } from '../types';
	import { CARD_LAYOUTS, resolveLayout, type CardLayoutId } from '../layouts';
	import {
		CAR_MODELS,
		DEFAULT_CAR_COLOR,
		resolveCarModel,
		type CarColorId,
		type CarModelId
	} from '../carColors';
	import { SUPPORTED_LANGUAGES, type LangCode } from '../i18n';
	import HaIcon from './HaIcon.svelte';

	export type SetupPrefs = Partial<
		Pick<
			GeelyCardConfig,
			| 'layout_style'
			| 'model'
			| 'color'
			| 'theme'
			| 'language'
			| 'unit_system'
			| 'pressure_unit'
			| 'tariff_mode'
			| 'hidden_panels'
			| 'show_header'
			| 'show_chips'
			| 'show_footer'
		>
	>;

	let {
		initial,
		detectedModel,
		light = false,
		onApply,
		onClose
	}: {
		initial: SetupPrefs;
		detectedModel: CarModelId;
		light?: boolean;
		onApply: (prefs: SetupPrefs) => void;
		onClose: () => void;
	} = $props();

	let step = $state<0 | 1 | 2 | 3>(0);
	let copied = $state(false);

	let layoutStyle = $state<CardLayoutId>(resolveLayout(initial.layout_style).id);
	let model = $state<CarModelId>(initial.model ?? detectedModel);
	let color = $state<CarColorId>((initial.color as CarColorId) ?? DEFAULT_CAR_COLOR);
	let theme = $state<'dark' | 'light' | 'auto'>(initial.theme ?? 'dark');
	let language = $state<LangCode | 'auto'>(initial.language ?? 'en');
	let unitSystem = $state<'auto' | 'metric' | 'imperial'>(initial.unit_system ?? 'auto');
	let pressureUnit = $state<'auto' | 'bar' | 'psi' | 'kPa'>(initial.pressure_unit ?? 'auto');
	let tariffMode = $state<'single' | 'dual'>(initial.tariff_mode ?? 'single');
	let hiddenPanels = $state<Set<PanelId>>(new Set(initial.hidden_panels ?? []));
	let showHeader = $state<boolean>(initial.show_header !== false);
	let showChips = $state<boolean>(initial.show_chips !== false);
	let showFooter = $state<boolean>(initial.show_footer !== false);

	let activeModelDef = $derived(resolveCarModel(model));

	function pickModel(nextModel: CarModelId) {
		model = nextModel;
		const def = resolveCarModel(nextModel);
		if (!def.colors.some((c) => c.id === color)) {
			color = def.colors[0].id;
		}
	}

	function togglePanel(panel: PanelId) {
		const next = new Set(hiddenPanels);
		if (next.has(panel)) next.delete(panel);
		else next.add(panel);
		hiddenPanels = next;
	}

	const PANEL_META: Record<PanelId, { label: string; icon: string }> = {
		climate: { label: 'Climate & Cabin', icon: 'mdi:air-conditioner' },
		body: { label: 'Doors & Tires', icon: 'mdi:car-door' },
		charging: { label: 'Charging & Battery', icon: 'mdi:ev-station' },
		driving: { label: 'Driving & Efficiency', icon: 'mdi:chart-donut' },
		location: { label: 'Location & Map', icon: 'mdi:map-marker' },
		service: { label: 'Diagnostics & Service', icon: 'mdi:wrench-outline' }
	};

	const STEPS = [
		{ title: 'Layout', icon: 'mdi:view-dashboard-outline' },
		{ title: 'Vehicle', icon: 'mdi:car-electric-outline' },
		{ title: 'Units', icon: 'mdi:gauge' },
		{ title: 'Panels', icon: 'mdi:tune-variant' }
	];

	function buildPrefs(): SetupPrefs {
		return {
			layout_style: layoutStyle,
			model,
			color,
			theme,
			language,
			unit_system: unitSystem,
			pressure_unit: pressureUnit,
			tariff_mode: tariffMode,
			hidden_panels: [...hiddenPanels],
			show_header: showHeader,
			show_chips: showChips,
			show_footer: showFooter
		};
	}

	function copyYaml() {
		const p = buildPrefs();
		const lines = [
			'type: custom:geely-connect-card',
			`layout_style: ${p.layout_style}`,
			`model: ${p.model}`,
			`color: ${p.color}`,
			`theme: ${p.theme}`,
			`language: ${p.language}`,
			`unit_system: ${p.unit_system}`,
			`pressure_unit: ${p.pressure_unit}`
		];
		if (p.tariff_mode === 'dual') lines.push('tariff_mode: dual');
		if (p.hidden_panels && p.hidden_panels.length > 0) {
			lines.push('hidden_panels:');
			for (const hp of p.hidden_panels) lines.push(`  - ${hp}`);
		}
		if (!p.show_header) lines.push('show_header: false');
		if (!p.show_chips) lines.push('show_chips: false');
		if (!p.show_footer) lines.push('show_footer: false');
		navigator.clipboard?.writeText(lines.join('\n')).then(() => {
			copied = true;
			setTimeout(() => (copied = false), 2200);
		});
	}

	function finish() {
		onApply(buildPrefs());
	}
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="wiz-backdrop"
	class:light
	onclick={(e) => {
		if (e.target === e.currentTarget) onClose();
	}}
>
	<div class="wiz-modal" role="dialog" aria-modal="true" aria-label="Geely Dashboard Setup">
		<!-- Header -->
		<div class="wiz-head">
			<div class="wiz-brand">
				<div class="wiz-logo">
					<HaIcon icon="mdi:car-electric-outline" size="1.25rem" />
				</div>
				<div>
					<h2>Dashboard Setup</h2>
					<p>Customize layout, vehicle look, units &amp; visible panels</p>
				</div>
			</div>
			<button type="button" class="wiz-close" onclick={onClose} aria-label="Skip setup">
				<HaIcon icon="mdi:close" size="1.1rem" />
			</button>
		</div>

		<!-- Stepper -->
		<div class="wiz-steps">
			{#each STEPS as s, i (s.title)}
				<button
					type="button"
					class="step-pill"
					class:active={step === i}
					class:done={step > i}
					onclick={() => (step = i as 0 | 1 | 2 | 3)}
				>
					<span class="step-num">{step > i ? '✓' : i + 1}</span>
					<span>{s.title}</span>
				</button>
			{/each}
		</div>

		<!-- Body -->
		<div class="wiz-body">
			{#if step === 0}
				<div class="step-desc">Choose the dashboard layout you want to use (you can switch anytime):</div>
				<div class="layout-grid">
					{#each CARD_LAYOUTS as lay (lay.id)}
						<button
							type="button"
							class="layout-card"
							class:selected={layoutStyle === lay.id}
							onclick={() => (layoutStyle = lay.id)}
						>
							<div class="wireframe {lay.preview}">
								{#if lay.preview === 'bento-side'}
									<div class="wf-left">
										<div class="wf-car"></div>
										<div class="wf-bar"></div>
										<div class="wf-btns"><i></i><i></i><i></i><i></i></div>
									</div>
									<div class="wf-grid-6">
										<i></i><i></i><i></i><i></i><i></i><i></i>
									</div>
								{:else}
									<div class="wf-hero-top">
										<div class="wf-hero-txt"><i></i><i class="sm"></i></div>
										<div class="wf-hero-car"></div>
									</div>
									<div class="wf-grid-3">
										<i></i><i></i><i></i>
									</div>
								{/if}
							</div>
							<div class="lay-meta">
								<div class="lay-title">
									<span>{lay.name}</span>
									{#if lay.badge}
										<span class="lay-badge">{lay.badge}</span>
									{/if}
								</div>
								<div class="lay-tag">{lay.tagline}</div>
							</div>
						</button>
					{/each}
				</div>
			{:else if step === 1}
				<div class="grp">
					<div class="grp-lbl">Vehicle Model</div>
					<div class="pill-wrap">
						{#each CAR_MODELS as m (m.id)}
							<button
								type="button"
								class="opt-pill"
								class:selected={model === m.id}
								onclick={() => pickModel(m.id)}
							>
								{m.name}
							</button>
						{/each}
					</div>
				</div>

				<div class="grp">
					<div class="grp-lbl">Exterior Paint ({activeModelDef.name})</div>
					<div class="swatch-grid">
						{#each activeModelDef.colors as c (c.id)}
							<button
								type="button"
								class="swatch-btn"
								class:selected={color === c.id}
								onclick={() => (color = c.id)}
							>
								<span class="dot" style:background={c.swatch}></span>
								<span>{c.label.en}</span>
							</button>
						{/each}
					</div>
				</div>

				<div class="grp-2">
					<div class="grp">
						<div class="grp-lbl">Theme</div>
						<div class="pill-wrap">
							{#each [
								{ id: 'dark', label: 'Dark' },
								{ id: 'light', label: 'Light' },
								{ id: 'auto', label: 'Auto' }
							] as th (th.id)}
								<button
									type="button"
									class="opt-pill"
									class:selected={theme === th.id}
									onclick={() => (theme = th.id as 'dark' | 'light' | 'auto')}
								>
									{th.label}
								</button>
							{/each}
						</div>
					</div>

					<div class="grp">
						<div class="grp-lbl">Language</div>
						<div class="pill-wrap">
							{#each SUPPORTED_LANGUAGES as l (l.code)}
								<button
									type="button"
									class="opt-pill"
									class:selected={language === l.code}
									onclick={() => (language = l.code)}
								>
									{l.code.toUpperCase()}
								</button>
							{/each}
							<button
								type="button"
								class="opt-pill"
								class:selected={language === 'auto'}
								onclick={() => (language = 'auto')}
							>
								Auto
							</button>
						</div>
					</div>
				</div>
			{:else if step === 2}
				<div class="grp">
					<div class="grp-lbl">Distance &amp; Temperature Units</div>
					<div class="pill-wrap">
						{#each [
							{ id: 'auto', label: 'Auto (Home Assistant)' },
							{ id: 'metric', label: 'Metric (km, °C, L)' },
							{ id: 'imperial', label: 'Imperial (mi, °F, gal)' }
						] as u (u.id)}
							<button
								type="button"
								class="opt-pill"
								class:selected={unitSystem === u.id}
								onclick={() => (unitSystem = u.id as 'auto' | 'metric' | 'imperial')}
							>
								{u.label}
							</button>
						{/each}
					</div>
				</div>

				<div class="grp">
					<div class="grp-lbl">Tire Pressure Unit</div>
					<div class="pill-wrap">
						{#each [
							{ id: 'auto', label: 'Auto' },
							{ id: 'bar', label: 'bar' },
							{ id: 'psi', label: 'psi' },
							{ id: 'kPa', label: 'kPa' }
						] as p (p.id)}
							<button
								type="button"
								class="opt-pill"
								class:selected={pressureUnit === p.id}
								onclick={() => (pressureUnit = p.id as 'auto' | 'bar' | 'psi' | 'kPa')}
							>
								{p.label}
							</button>
						{/each}
					</div>
				</div>

				<div class="grp">
					<div class="grp-lbl">Electricity Meter Tariff</div>
					<div class="pill-wrap">
						<button
							type="button"
							class="opt-pill"
							class:selected={tariffMode === 'single'}
							onclick={() => (tariffMode = 'single')}
						>
							Single tariff (1-tarifno)
						</button>
						<button
							type="button"
							class="opt-pill"
							class:selected={tariffMode === 'dual'}
							onclick={() => (tariffMode = 'dual')}
						>
							Dual tariff — High VT / Low NT (2-tarifno)
						</button>
					</div>
				</div>
			{:else}
				<div class="grp">
					<div class="grp-lbl">Visible Dashboard Panels</div>
					<div class="panel-grid">
						{#each ALL_PANELS as pid (pid)}
							{@const on = !hiddenPanels.has(pid)}
							<button
								type="button"
								class="panel-toggle"
								class:selected={on}
								onclick={() => togglePanel(pid)}
							>
								<HaIcon icon={PANEL_META[pid].icon} size="1rem" />
								<span>{PANEL_META[pid].label}</span>
								<span class="chk">{on ? '✓' : ''}</span>
							</button>
						{/each}
					</div>
				</div>

				<div class="grp">
					<div class="grp-lbl">Card Sections</div>
					<div class="pill-wrap">
						<button
							type="button"
							class="opt-pill"
							class:selected={showHeader}
							onclick={() => (showHeader = !showHeader)}
						>
							{showHeader ? '✓ ' : ''}Header
						</button>
						<button
							type="button"
							class="opt-pill"
							class:selected={showChips}
							onclick={() => (showChips = !showChips)}
						>
							{showChips ? '✓ ' : ''}Status Chips
						</button>
						<button
							type="button"
							class="opt-pill"
							class:selected={showFooter}
							onclick={() => (showFooter = !showFooter)}
						>
							{showFooter ? '✓ ' : ''}Footer
						</button>
					</div>
				</div>
			{/if}
		</div>

		<!-- Footer -->
		<div class="wiz-foot">
			{#if step > 0}
				<button type="button" class="btn-sec" onclick={() => (step = (step - 1) as 0 | 1 | 2 | 3)}>
					← Back
				</button>
			{:else}
				<button type="button" class="btn-sec" onclick={onClose}>Skip</button>
			{/if}

			<div class="foot-right">
				{#if step === 3}
					<button type="button" class="btn-sec" onclick={copyYaml}>
						{copied ? '✓ YAML Copied' : 'Copy YAML'}
					</button>
					<button type="button" class="btn-pri" onclick={finish}>Save &amp; Launch ✓</button>
				{:else}
					<button type="button" class="btn-pri" onclick={() => (step = (step + 1) as 0 | 1 | 2 | 3)}>
						Next →
					</button>
				{/if}
			</div>
		</div>
	</div>
</div>

<style>
	.wiz-backdrop {
		position: fixed;
		inset: 0;
		z-index: 9999;
		display: grid;
		place-items: center;
		padding: 1rem;
		background: rgba(4, 8, 14, 0.72);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
	}

	.wiz-modal {
		width: min(640px, 100%);
		max-height: 90vh;
		display: flex;
		flex-direction: column;
		border-radius: 1.35rem;
		border: 1px solid rgba(255, 255, 255, 0.12);
		background: linear-gradient(160deg, #111926 0%, #0a0f18 100%);
		color: #f1f5f9;
		box-shadow: 0 28px 70px rgba(0, 0, 0, 0.65);
		overflow: hidden;
	}

	.wiz-backdrop.light .wiz-modal {
		background: linear-gradient(160deg, #ffffff 0%, #f1f5f9 100%);
		color: #0f172a;
		border-color: rgba(15, 23, 42, 0.12);
	}

	.wiz-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 1rem 1.2rem 0.75rem;
		border-bottom: 1px solid rgba(148, 163, 184, 0.15);
	}

	.wiz-brand {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.wiz-logo {
		width: 2.3rem;
		height: 2.3rem;
		border-radius: 0.75rem;
		display: grid;
		place-items: center;
		background: rgba(56, 189, 248, 0.16);
		color: #38bdf8;
		border: 1px solid rgba(56, 189, 248, 0.32);
	}

	.wiz-brand h2 {
		margin: 0;
		font-size: 1.05rem;
		font-weight: 700;
	}

	.wiz-brand p {
		margin: 0.1rem 0 0;
		font-size: 0.74rem;
		opacity: 0.65;
	}

	.wiz-close {
		width: 2rem;
		height: 2rem;
		border-radius: 99px;
		border: 1px solid rgba(148, 163, 184, 0.22);
		background: transparent;
		color: inherit;
		display: grid;
		place-items: center;
		cursor: pointer;
	}

	.wiz-steps {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.4rem;
		padding: 0.7rem 1.2rem;
		border-bottom: 1px solid rgba(148, 163, 184, 0.12);
	}

	.step-pill {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.38rem;
		padding: 0.36rem 0.5rem;
		border-radius: 0.6rem;
		border: 1px solid transparent;
		background: rgba(148, 163, 184, 0.08);
		color: inherit;
		opacity: 0.65;
		font: inherit;
		font-size: 0.74rem;
		font-weight: 600;
		cursor: pointer;
	}

	.step-pill.active {
		opacity: 1;
		background: rgba(56, 189, 248, 0.16);
		border-color: rgba(56, 189, 248, 0.45);
		color: #38bdf8;
	}

	.step-pill.done {
		opacity: 0.9;
		color: #34d399;
	}

	.step-num {
		width: 1.15rem;
		height: 1.15rem;
		border-radius: 99px;
		display: grid;
		place-items: center;
		font-size: 0.68rem;
		background: rgba(148, 163, 184, 0.18);
	}

	.wiz-body {
		padding: 1rem 1.2rem;
		overflow-y: auto;
		display: flex;
		flex-direction: column;
		gap: 0.95rem;
	}

	.step-desc {
		font-size: 0.8rem;
		opacity: 0.75;
	}

	.layout-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}

	@media (max-width: 540px) {
		.layout-grid {
			grid-template-columns: 1fr;
		}
	}

	.layout-card {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
		padding: 0.75rem;
		border-radius: 1rem;
		border: 1.5px solid rgba(148, 163, 184, 0.22);
		background: rgba(148, 163, 184, 0.06);
		color: inherit;
		text-align: left;
		cursor: pointer;
		transition: all 160ms ease;
	}

	.layout-card:hover {
		border-color: rgba(56, 189, 248, 0.5);
	}

	.layout-card.selected {
		border-color: #38bdf8;
		background: rgba(56, 189, 248, 0.12);
		box-shadow: 0 8px 24px rgba(56, 189, 248, 0.16);
	}

	.wireframe {
		height: 5.8rem;
		border-radius: 0.65rem;
		padding: 0.45rem;
		background: rgba(7, 11, 18, 0.55);
		border: 1px solid rgba(255, 255, 255, 0.08);
		display: flex;
		gap: 0.38rem;
	}

	.wireframe.studio-glass {
		flex-direction: column;
	}

	.wf-left {
		width: 36%;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.wf-car {
		flex: 1;
		border-radius: 0.35rem;
		background: linear-gradient(135deg, rgba(56, 189, 248, 0.28), rgba(148, 163, 184, 0.12));
	}

	.wf-bar {
		height: 0.45rem;
		border-radius: 99px;
		background: rgba(56, 189, 248, 0.45);
	}

	.wf-btns {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 0.18rem;
	}

	.wf-btns i,
	.wf-grid-6 i,
	.wf-grid-3 i {
		display: block;
		border-radius: 0.28rem;
		background: rgba(148, 163, 184, 0.2);
	}

	.wf-btns i {
		height: 0.55rem;
	}

	.wf-grid-6 {
		flex: 1;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		grid-template-rows: repeat(2, 1fr);
		gap: 0.28rem;
	}

	.wf-hero-top {
		height: 52%;
		display: grid;
		grid-template-columns: 42% 1fr;
		gap: 0.35rem;
		padding: 0.3rem;
		border-radius: 0.45rem;
		background: linear-gradient(135deg, rgba(56, 189, 248, 0.18), rgba(99, 102, 241, 0.14));
	}

	.wf-hero-txt {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 0.25rem;
	}

	.wf-hero-txt i {
		display: block;
		height: 0.6rem;
		width: 78%;
		border-radius: 99px;
		background: rgba(255, 255, 255, 0.38);
	}

	.wf-hero-txt i.sm {
		height: 0.35rem;
		width: 100%;
		background: rgba(56, 189, 248, 0.55);
	}

	.wf-hero-car {
		border-radius: 0.35rem;
		background: radial-gradient(ellipse at 50% 75%, rgba(56, 189, 248, 0.45), transparent 72%);
	}

	.wf-grid-3 {
		flex: 1;
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.3rem;
	}

	.lay-title {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-weight: 700;
		font-size: 0.88rem;
	}

	.lay-badge {
		font-size: 0.65rem;
		padding: 0.1rem 0.45rem;
		border-radius: 99px;
		background: rgba(56, 189, 248, 0.18);
		color: #38bdf8;
	}

	.lay-tag {
		font-size: 0.72rem;
		opacity: 0.68;
		margin-top: 0.2rem;
		line-height: 1.35;
	}

	.grp {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.grp-2 {
		display: grid;
		grid-template-columns: 1fr 1.4fr;
		gap: 0.8rem;
	}

	@media (max-width: 540px) {
		.grp-2 {
			grid-template-columns: 1fr;
		}
	}

	.grp-lbl {
		font-size: 0.72rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		opacity: 0.65;
	}

	.pill-wrap {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
	}

	.opt-pill {
		padding: 0.42rem 0.72rem;
		border-radius: 0.65rem;
		border: 1px solid rgba(148, 163, 184, 0.25);
		background: rgba(148, 163, 184, 0.08);
		color: inherit;
		font: inherit;
		font-size: 0.78rem;
		font-weight: 550;
		cursor: pointer;
	}

	.opt-pill.selected {
		border-color: #38bdf8;
		background: rgba(56, 189, 248, 0.18);
		color: #38bdf8;
		font-weight: 650;
	}

	.swatch-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.45rem;
	}

	.swatch-btn {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.42rem 0.55rem;
		border-radius: 0.65rem;
		border: 1px solid rgba(148, 163, 184, 0.25);
		background: rgba(148, 163, 184, 0.07);
		color: inherit;
		font: inherit;
		font-size: 0.76rem;
		cursor: pointer;
	}

	.swatch-btn.selected {
		border-color: #38bdf8;
		background: rgba(56, 189, 248, 0.15);
		font-weight: 650;
	}

	.dot {
		width: 1rem;
		height: 1rem;
		border-radius: 50%;
		border: 1px solid rgba(148, 163, 184, 0.5);
		flex-shrink: 0;
	}

	.panel-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.45rem;
	}

	.panel-toggle {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.55rem 0.7rem;
		border-radius: 0.75rem;
		border: 1px solid rgba(148, 163, 184, 0.24);
		background: rgba(148, 163, 184, 0.06);
		color: inherit;
		font: inherit;
		font-size: 0.78rem;
		cursor: pointer;
	}

	.panel-toggle.selected {
		border-color: #38bdf8;
		background: rgba(56, 189, 248, 0.14);
		font-weight: 600;
	}

	.panel-toggle .chk {
		margin-left: auto;
		color: #38bdf8;
		font-weight: 700;
	}

	.wiz-foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.85rem 1.2rem;
		border-top: 1px solid rgba(148, 163, 184, 0.15);
	}

	.foot-right {
		display: flex;
		gap: 0.5rem;
	}

	.btn-sec {
		padding: 0.48rem 0.9rem;
		border-radius: 0.7rem;
		border: 1px solid rgba(148, 163, 184, 0.28);
		background: transparent;
		color: inherit;
		font: inherit;
		font-size: 0.8rem;
		font-weight: 600;
		cursor: pointer;
	}

	.btn-pri {
		padding: 0.48rem 1.05rem;
		border-radius: 0.7rem;
		border: 0;
		background: linear-gradient(135deg, #0284c7, #38bdf8);
		color: #fff;
		font: inherit;
		font-size: 0.8rem;
		font-weight: 700;
		cursor: pointer;
	}
</style>
