import { describe, expect, it } from 'vitest';
import { activePrefs, choose, parseSetup, seeConfig } from './setupPrefs';
import type { GeelyCardConfig } from './types';

const conf = (c: Partial<GeelyCardConfig> = {}): GeelyCardConfig => ({ type: 'x', ...c });

describe('saved setup and card config', () => {
	const wizard = choose(undefined, conf(), { layout_style: 'classic2', color: 'blue' });

	it('keeps the setup while the config is as it was', () => {
		expect(seeConfig(wizard, conf())).toBe(wizard);
		expect(activePrefs(wizard, conf())).toEqual({ layout_style: 'classic2', color: 'blue' });
	});

	it('lets a later config change win, for that setting only', () => {
		const edited = conf({ layout_style: 'studio' });
		expect(activePrefs(seeConfig(wizard, edited), edited)).toEqual({ color: 'blue' });
	});

	it('does not bring the setup back when the config returns to its old value', () => {
		const after = seeConfig(seeConfig(wizard, conf({ layout_style: 'studio' })), conf());
		expect(activePrefs(after, conf())).toEqual({ color: 'blue' });
	});

	it('lets a later choice on the card win again, and leaves the rest', () => {
		const edited = conf({ layout_style: 'studio', color: 'white' });
		const after = choose(seeConfig(wizard, edited), edited, { color: 'green' });
		expect(activePrefs(after, edited)).toEqual({ color: 'green' });
	});

	it('keeps a compact and a full card apart', () => {
		const compact = conf({ mode: 'compact', theme: 'light' });
		const both = seeConfig(choose(undefined, conf(), { theme: 'dark' }), compact);
		expect(activePrefs(both, compact)).toEqual({ theme: 'dark' });
		const edited = { ...compact, theme: 'auto' as const };
		const after = seeConfig(both, edited);
		expect(activePrefs(after, edited)).toEqual({});
		expect(activePrefs(after, conf())).toEqual({ theme: 'dark' });
	});

	it('takes over a setup saved before configs were noted', () => {
		const old = parseSetup('{"done":true,"prefs":{"layout_style":"classic2"}}')!;
		const seen = seeConfig(old, conf({ layout_style: 'classic1' }));
		expect(activePrefs(seen, conf({ layout_style: 'classic1' }))).toEqual({ layout_style: 'classic2' });
		const edited = conf({ layout_style: 'studio' });
		expect(activePrefs(seeConfig(seen, edited), edited)).toEqual({});
		expect(parseSetup(null)).toBeUndefined();
		expect(parseSetup('{broken')?.prefs).toEqual({});
	});
});
