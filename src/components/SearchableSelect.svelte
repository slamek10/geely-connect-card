<script lang="ts">
	import { tick } from 'svelte';

	export interface SelectOption {
		value: string;
		label: string;
		sublabel?: string;
	}

	let {
		options,
		value = '',
		placeholder = 'Select...',
		searchPlaceholder = 'Search...',
		onChange
	}: {
		options: SelectOption[];
		value: string;
		placeholder?: string;
		searchPlaceholder?: string;
		onChange: (value: string) => void;
	} = $props();

	let open = $state(false);
	let openUp = $state(false);
	let query = $state('');
	let activeIndex = $state(0);

	let rootEl = $state<HTMLDivElement | null>(null);
	let triggerEl = $state<HTMLButtonElement | null>(null);
	let searchEl = $state<HTMLInputElement | null>(null);
	let listEl = $state<HTMLDivElement | null>(null);

	let selectedOption = $derived(options.find((o) => o.value === value));

	let hasSublabels = $derived(options.some((o) => Boolean(o.sublabel)));
	let maxListHeightPx = $derived((hasSublabels ? 42 : 32) * 10);

	let filtered = $derived.by(() => {
		const q = query.trim().toLowerCase();
		if (!q) return options;
		return options.filter(
			(o) =>
				o.label.toLowerCase().includes(q) ||
				o.value.toLowerCase().includes(q) ||
				(o.sublabel ? o.sublabel.toLowerCase().includes(q) : false)
		);
	});

	$effect(() => {
		if (!open) return;
		const onPointerDown = (e: PointerEvent) => {
			if (rootEl && !e.composedPath().includes(rootEl)) {
				open = false;
			}
		};
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				open = false;
				triggerEl?.focus();
			}
		};
		window.addEventListener('pointerdown', onPointerDown, true);
		window.addEventListener('keydown', onKeyDown, true);
		return () => {
			window.removeEventListener('pointerdown', onPointerDown, true);
			window.removeEventListener('keydown', onKeyDown, true);
		};
	});

	async function toggle() {
		if (open) {
			open = false;
			return;
		}
		if (triggerEl) {
			const rect = triggerEl.getBoundingClientRect();
			const spaceBelow = window.innerHeight - rect.bottom;
			const spaceAbove = rect.top;
			const needed = Math.min(maxListHeightPx, options.length * (hasSublabels ? 42 : 32)) + 56;
			openUp = spaceBelow < needed && spaceAbove > spaceBelow;
		}
		query = '';
		const currentIdx = options.findIndex((o) => o.value === value);
		activeIndex = currentIdx >= 0 ? currentIdx : 0;
		open = true;
		await tick();
		searchEl?.focus();
		scrollActiveIntoView();
	}

	function select(opt: SelectOption) {
		open = false;
		query = '';
		if (opt.value !== value) {
			onChange(opt.value);
		}
		triggerEl?.focus();
	}

	function scrollActiveIntoView() {
		const el = listEl?.querySelector<HTMLElement>(`[data-idx="${activeIndex}"]`);
		el?.scrollIntoView({ block: 'nearest' });
	}

	function handleSearchKey(e: KeyboardEvent) {
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			if (filtered.length > 0) {
				activeIndex = (activeIndex + 1) % filtered.length;
				scrollActiveIntoView();
			}
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			if (filtered.length > 0) {
				activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
				scrollActiveIntoView();
			}
		} else if (e.key === 'Enter') {
			e.preventDefault();
			const target = filtered[activeIndex] ?? filtered[0];
			if (target) select(target);
		}
	}
</script>

<div class="ss-root" class:open bind:this={rootEl}>
	<button
		type="button"
		class="ss-trigger"
		bind:this={triggerEl}
		aria-haspopup="listbox"
		aria-expanded={open}
		onclick={toggle}
	>
		<span class="ss-value" title={selectedOption?.label ?? placeholder}>
			{selectedOption?.label ?? placeholder}
		</span>
		<span class="ss-chevron" aria-hidden="true">▾</span>
	</button>

	{#if open}
		<div class="ss-menu" class:up={openUp} role="listbox">
			<div class="ss-search-wrap">
				<input
					type="text"
					class="ss-search"
					bind:this={searchEl}
					placeholder={searchPlaceholder}
					value={query}
					oninput={(e) => {
						query = (e.currentTarget as HTMLInputElement).value;
						activeIndex = 0;
					}}
					onkeydown={handleSearchKey}
				/>
				{#if query}
					<button
						type="button"
						class="ss-clear"
						aria-label="Clear search"
						onclick={() => {
							query = '';
							activeIndex = 0;
							searchEl?.focus();
						}}
					>
						×
					</button>
				{/if}
			</div>

			<div
				class="ss-list"
				bind:this={listEl}
				style:max-height={`${maxListHeightPx}px`}
			>
				{#if filtered.length === 0}
					<div class="ss-empty">No matches</div>
				{:else}
					{#each filtered as opt, idx (opt.value + '::' + idx)}
						<button
							type="button"
							role="option"
							data-idx={idx}
							aria-selected={opt.value === value}
							class="ss-option"
							class:selected={opt.value === value}
							class:active={idx === activeIndex}
							class:two-line={Boolean(opt.sublabel)}
							onmouseenter={() => (activeIndex = idx)}
							onclick={() => select(opt)}
						>
							<span class="ss-opt-text">
								<span class="ss-opt-label">{opt.label}</span>
								{#if opt.sublabel}
									<span class="ss-opt-sub">{opt.sublabel}</span>
								{/if}
							</span>
							{#if opt.value === value}
								<span class="ss-check" aria-hidden="true">✓</span>
							{/if}
						</button>
					{/each}
				{/if}
			</div>
		</div>
	{/if}
</div>

<style>
	.ss-root {
		position: relative;
		width: 100%;
		min-width: 0;
		box-sizing: border-box;
	}

	.ss-root.open {
		z-index: 50;
	}

	.ss-trigger {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.4rem;
		width: 100%;
		min-width: 0;
		padding: 0.42rem 0.55rem;
		border-radius: 6px;
		border: 1px solid var(--divider-color, rgba(128, 128, 128, 0.35));
		background: var(--card-background-color, transparent);
		color: inherit;
		font: inherit;
		text-align: left;
		cursor: pointer;
		box-sizing: border-box;
	}

	.ss-trigger:hover,
	.ss-root.open .ss-trigger {
		border-color: var(--primary-color, #4cc9ff);
	}

	.ss-value {
		flex: 1 1 auto;
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.ss-chevron {
		flex: 0 0 auto;
		opacity: 0.65;
		font-size: 0.85em;
		transition: transform 140ms ease;
	}

	.ss-root.open .ss-chevron {
		transform: rotate(180deg);
	}

	.ss-menu {
		position: absolute;
		top: calc(100% + 4px);
		left: 0;
		right: 0;
		z-index: 100;
		display: flex;
		flex-direction: column;
		border-radius: 8px;
		border: 1px solid var(--divider-color, rgba(128, 128, 128, 0.4));
		background: var(--card-background-color, #1e1e22);
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
		overflow: hidden;
		box-sizing: border-box;
	}

	.ss-menu.up {
		top: auto;
		bottom: calc(100% + 4px);
	}

	.ss-search-wrap {
		position: relative;
		display: flex;
		align-items: center;
		padding: 0.38rem;
		border-bottom: 1px solid var(--divider-color, rgba(128, 128, 128, 0.28));
		background: var(--secondary-background-color, rgba(128, 128, 128, 0.08));
	}

	.ss-search {
		width: 100%;
		min-width: 0;
		padding: 0.32rem 1.6rem 0.32rem 0.5rem;
		border-radius: 5px;
		border: 1px solid var(--divider-color, rgba(128, 128, 128, 0.35));
		background: var(--card-background-color, transparent);
		color: inherit;
		font: inherit;
		font-size: 0.82rem;
		outline: none;
		box-sizing: border-box;
	}

	.ss-search:focus {
		border-color: var(--primary-color, #4cc9ff);
	}

	.ss-clear {
		position: absolute;
		right: 0.65rem;
		border: 0;
		background: transparent;
		color: inherit;
		opacity: 0.65;
		cursor: pointer;
		font-size: 1rem;
		line-height: 1;
		padding: 0.1rem 0.25rem;
	}

	.ss-clear:hover {
		opacity: 1;
	}

	.ss-list {
		overflow-y: auto;
		overscroll-behavior: contain;
		scrollbar-width: thin;
	}

	.ss-option {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		width: 100%;
		height: 32px;
		padding: 0 0.6rem;
		border: 0;
		background: transparent;
		color: inherit;
		font: inherit;
		font-size: 0.82rem;
		text-align: left;
		cursor: pointer;
		box-sizing: border-box;
	}

	.ss-option.two-line {
		height: 42px;
	}

	.ss-option.active {
		background: rgba(128, 128, 128, 0.16);
	}

	.ss-option.selected {
		background: rgba(76, 201, 255, 0.16);
		font-weight: 600;
	}

	.ss-opt-text {
		display: flex;
		flex-direction: column;
		min-width: 0;
		flex: 1 1 auto;
		line-height: 1.2;
	}

	.ss-opt-label {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.ss-opt-sub {
		font-size: 0.72rem;
		opacity: 0.6;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.ss-check {
		flex: 0 0 auto;
		color: var(--primary-color, #4cc9ff);
		font-weight: 700;
	}

	.ss-empty {
		padding: 0.7rem 0.6rem;
		font-size: 0.8rem;
		opacity: 0.6;
		text-align: center;
	}
</style>
