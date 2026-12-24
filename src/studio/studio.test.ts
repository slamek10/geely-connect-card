import { describe, expect, it } from 'vitest';
import { CAR_MODELS } from '../carColors';
import { CARD_LAYOUTS, resolveLayout } from '../layouts';
import { PAINTS, bodyOf, climateRoom, studioPaint } from './look';
import { studioTranslator } from './strings';

describe('studio layout', () => {
	it('is the third layout, and the old names still resolve', () => {
		expect(CARD_LAYOUTS.map((l) => l.id)).toEqual(['classic1', 'classic2', 'studio']);
		expect(resolveLayout('studio').id).toBe('studio');
		expect(resolveLayout('modern').id).toBe('classic2');
		expect(resolveLayout(undefined).id).toBe('classic1');
	});

	it('has a room and a render for every paint of every model', () => {
		for (const model of CAR_MODELS) {
			expect(bodyOf(model.id).wheels).toBeDefined();
			for (const color of model.colors) {
				expect(PAINTS[color.id].day).toHaveLength(3);
				expect(studioPaint(model.id, color.id).side).toBeTruthy();
			}
		}
	});

	it('lights the climate view from cold to hot, and stops at the ends', () => {
		expect(climateRoom(16, false)[0]).toBe('#5fa3d6');
		expect(climateRoom(22, false)[0]).toBe('#c9a67c');
		expect(climateRoom(28, false)[0]).toBe('#ea7440');
		expect(climateRoom(35, false)).toEqual(climateRoom(28, false));
	});

	it('fills in the words of each language', () => {
		expect(studioTranslator('hr')('until', 90, '14:05')).toBe('Do 90 % u 14:05');
		expect(studioTranslator('en')('on_fuel', '853 km')).toBe('853 km on fuel');
	});
});
