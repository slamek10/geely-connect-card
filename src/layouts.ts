/**
 * Pluggable dashboard layout registry for Geely Connect Card.
 *
 * To add a new custom layout:
 * 1. Add a new entry to `CARD_LAYOUTS` below with a unique `id` and `cssClass`.
 * 2. Add the corresponding `.geely-card-shell.<cssClass>` styles in
 *    `src/components/GeelyCard.svelte`, or a component of its own as `StudioView.svelte` is.
 * 3. It will automatically appear in both the Visual Card Editor and the Setup Wizard,
 *    which shows a live miniature of each layout with the user's own car.
 */

export type CardLayoutId = 'classic1' | 'classic2' | 'studio';

export interface CardLayoutDef {
	id: CardLayoutId;
	/** Display name shown in the editor and Setup Wizard */
	name: string;
	/** Short description shown in the Setup Wizard */
	tagline: string;
	/** Optional highlight pill */
	badge?: string;
	/** CSS class applied to `.geely-card-shell` (empty string for default Classic 1) */
	cssClass: string;
}

export const DEFAULT_LAYOUT_ID: CardLayoutId = 'classic1';

export const CARD_LAYOUTS: readonly CardLayoutDef[] = [
	{
		id: 'classic1',
		name: 'Classic v1.0 (Original Bento)',
		tagline: 'Original compact 2-column vehicle dock + 3×2 Bento grid',
		badge: 'v1.0',
		cssClass: ''
	},
	{
		id: 'classic2',
		name: 'Classic v2.0 (Sleek Glass)',
		tagline: 'Full-width studio hero, frosted glass panels, 24h battery sparkline & thermal glow',
		badge: 'v2.0',
		cssClass: 'style-modern'
	},
	{
		id: 'studio',
		name: 'Studio v3.0 (Full Modern)',
		tagline: 'The car in a room lit in its own paint, one giant number and seven full-screen views',
		badge: 'v3.0',
		cssClass: 'style-studio'
	}
] as const;

/** Normalize legacy/alias layout IDs ('classic' -> 'classic1', 'modern' -> 'classic2'). */
export function resolveLayout(raw?: string): CardLayoutDef {
	if (raw === 'classic2' || raw === 'modern') {
		return CARD_LAYOUTS.find((l) => l.id === 'classic2')!;
	}
	return CARD_LAYOUTS.find((l) => l.id === raw) ?? CARD_LAYOUTS[0];
}
