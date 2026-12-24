/**
 * The setup saved in this browser, next to the dashboard's own card config.
 * Whichever changed last wins, per setting: saving here notes what the config
 * said, and a setting the config has since changed is no longer taken from here.
 */
import type { GeelyCardConfig } from './types';

export const PREF_KEYS = [
	'layout_style',
	'model',
	'color',
	'theme',
	'language',
	'unit_system',
	'pressure_unit',
	'tariff_mode',
	'hidden_panels',
	'show_header',
	'show_chips',
	'show_footer'
] as const satisfies (keyof GeelyCardConfig)[];

type PrefKey = (typeof PREF_KEYS)[number];
export type SetupPrefs = Partial<Pick<GeelyCardConfig, PrefKey>>;

/** What one card's config said when last seen, and the settings it took back */
interface SeenCard {
	config: SetupPrefs;
	dropped: PrefKey[];
}

export interface SavedSetup {
	done: true;
	prefs: SetupPrefs;
	/** By card mode, as a car often has a compact and a full card sharing this setup */
	cards?: Partial<Record<'full' | 'compact', SeenCard>>;
	/** `setup_id` of the added cards whose setup was finished or closed here */
	added?: string[];
}

const same = (a: unknown, b: unknown) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
const modeOf = (config: GeelyCardConfig) => (config.mode === 'compact' ? 'compact' : 'full');

function pick(source: SetupPrefs, keep: (key: PrefKey) => boolean): SetupPrefs {
	return Object.fromEntries(
		PREF_KEYS.filter((key) => source[key] !== undefined && keep(key)).map((key) => [key, source[key]])
	);
}

export function parseSetup(raw: string | null): SavedSetup | undefined {
	if (!raw) return undefined;
	try {
		const saved = JSON.parse(raw);
		if (saved && typeof saved === 'object')
			return { done: true, prefs: saved.prefs ?? {}, cards: saved.cards, added: saved.added };
	} catch {
		/* unreadable: as if nothing was chosen */
	}
	return { done: true, prefs: {} };
}

/** Marks a card as newly added to a dashboard. Not randomUUID: that needs https */
export const newSetupId = () =>
	Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

/** Whether to open the setup by itself: once per card added, or once per car for older configs */
export function needsSetup(saved: SavedSetup | undefined, config: GeelyCardConfig): boolean {
	if (config.skip_setup || config.mode === 'compact') return false;
	if (config.setup_id) return !saved?.added?.includes(config.setup_id);
	return !saved && !config.layout_style;
}

/** Notes what `config` changed since last seen. A card not seen before changed nothing. */
export function seeConfig(saved: SavedSetup, config: GeelyCardConfig): SavedSetup {
	const mode = modeOf(config);
	const seen = saved.cards?.[mode];
	const changed = seen ? PREF_KEYS.filter((key) => !same(config[key], seen.config[key])) : [];
	if (seen && !changed.length) return saved;
	return {
		...saved,
		cards: {
			...saved.cards,
			[mode]: {
				config: pick(config, () => true),
				dropped: [...new Set([...(seen?.dropped ?? []), ...changed])]
			}
		}
	};
}

/** The saved settings that still apply to this card */
export function activePrefs(saved: SavedSetup, config: GeelyCardConfig): SetupPrefs {
	const dropped = saved.cards?.[modeOf(config)]?.dropped ?? [];
	return pick(saved.prefs, (key) => !dropped.includes(key));
}

/** Saves a choice made on the card: it wins again on every card, until a config changes it */
export function choose(
	saved: SavedSetup | undefined,
	config: GeelyCardConfig,
	prefs: SetupPrefs
): SavedSetup {
	const next = seeConfig(saved ?? { done: true, prefs: {} }, config);
	const cards = { ...next.cards };
	for (const mode of ['full', 'compact'] as const) {
		const card = cards[mode];
		if (card) cards[mode] = { ...card, dropped: card.dropped.filter((key) => !(key in prefs)) };
	}
	const added = (next.added ?? []).filter((id) => id !== config.setup_id);
	if (config.setup_id) added.push(config.setup_id);
	return { done: true, prefs: { ...next.prefs, ...prefs }, cards, added: added.slice(-50) };
}
