/**
 * What the Studio layout needs to know of each paint and body: the room's
 * colours, and where the wheels, headlight and charge port sit in the render.
 */
import {
	resolveCarColor,
	resolveCarModel,
	type CarColorId,
	type CarModelId,
	type CarColorOption
} from '../carColors';
import blackSide from '../assets/studio/starray-black-side.webp';
import blueSide from '../assets/studio/starray-blue-side.webp';
import greenSide from '../assets/studio/starray-green-side.webp';
import greySide from '../assets/studio/starray-grey-side.webp';
import silverSide from '../assets/studio/starray-silver-side.webp';
import whiteSide from '../assets/studio/starray-white-side.webp';

/** wall, glow, floor */
export type Room = readonly [string, string, string];

interface Paint {
	day: Room;
	night: Room;
	/** Colour of the body panels drawn open in the top view */
	panel: string;
	/** Pale rooms by day need a dark number */
	pale?: boolean;
}

export const PAINTS: Record<CarColorId, Paint> = {
	blue: { day: ['#7ba7c4', '#d9eaf3', '#a4c5d9'], night: ['#0f2536', '#41759a', '#17364c'], panel: '#6d90b2' },
	green: { day: ['#74a392', '#d8e9e0', '#9fc2b4'], night: ['#0a211a', '#35755f', '#12382d'], panel: '#2c5c40' },
	white: { day: ['#bcc8d1', '#f6f9fa', '#d5dde2'], night: ['#181e24', '#61707d', '#28313a'], panel: '#c4c4c4', pale: true },
	silver: { day: ['#9eacba', '#eaeff3', '#c1ccd6'], night: ['#141a21', '#526272', '#232c36'], panel: '#b0b8c1', pale: true },
	grey: { day: ['#e0b04a', '#fbe6b0', '#e9c679'], night: ['#2a1e07', '#94701f', '#3f2e0d'], panel: '#5f656c' },
	black: { day: ['#dd4f36', '#ff9d7f', '#cb452e'], night: ['#2b0b07', '#a5301f', '#43130c'], panel: '#2a2e33' },
	turquoise: { day: ['#5fb0b0', '#d3efee', '#90cccb'], night: ['#08292b', '#2b7d80', '#103d40'], panel: '#5d939a' },
	gold: { day: ['#d0b37a', '#f6e9c8', '#dfc999'], night: ['#261d0b', '#80673a', '#3a2e17'], panel: '#b7a47f' },
	beige: { day: ['#c9b79c', '#f5ecdf', '#dccdb6'], night: ['#221c13', '#75664f', '#352d21'], panel: '#bbb39f' },
	pink: { day: ['#d99fb0', '#fae3ea', '#e8bfcb'], night: ['#2a121a', '#8a4a5f', '#421f2b'], panel: '#c7a3ad' }
};

/** Pixels in the 720 wide side render */
export interface Body {
	/** Height of the image */
	h: number;
	/** Where the tyres touch the ground */
	floor: number;
	wheels?: { r: number; front: readonly [number, number]; rear: readonly [number, number] };
	light: readonly [number, number];
	port: readonly [number, number];
}

const BODIES: Record<CarModelId, Body> = {
	starray_em_i: { h: 279, floor: 258, wheels: { r: 40, front: [148.3, 208.3], rear: [562.6, 206] }, light: [66, 117], port: [594, 104] },
	ex5: { h: 281, floor: 268, wheels: { r: 41, front: [142, 216.7], rear: [573.3, 214.7] }, light: [55, 129], port: [594, 112] },
	monjaro_em_i: { h: 276, floor: 264, wheels: { r: 41.3, front: [130, 208.7], rear: [568, 208] }, light: [47, 129], port: [582, 111] },
	ex2: { h: 300, floor: 284, wheels: { r: 40, front: [126.7, 231.3], rear: [593.5, 230.7] }, light: [57, 137], port: [618, 123] },
	emgrand_l_em_i: { h: 240, floor: 229, wheels: { r: 38.7, front: [138, 179.3], rear: [560, 178.7] }, light: [57, 113], port: [575, 91] }
};

export const bodyOf = (model: CarModelId): Body => BODIES[model];

/** A user's own picture: only its proportions are known, so its wheels stay still */
export const customBody = (width: number, height: number): Body => {
	const h = (720 * height) / width;
	return { h, floor: h * 0.94, light: [66, h * 0.42], port: [594, h * 0.38] };
};

const STARRAY_SIDES: Partial<Record<CarColorId, string>> = {
	black: blackSide,
	blue: blueSide,
	green: greenSide,
	grey: greySide,
	silver: silverSide,
	white: whiteSide
};

export interface StudioPaint extends Paint {
	option: CarColorOption;
	side: string;
	top: string;
}

export function studioPaint(model: CarModelId, color?: string): StudioPaint {
	const option = resolveCarColor(color, model);
	return {
		...PAINTS[option.id],
		option,
		side: (model === 'starray_em_i' && STARRAY_SIDES[option.id]) || option.sideImage,
		top: option.topImage
	};
}

export const studioColors = (model: CarModelId) =>
	resolveCarModel(model).colors.map((option) => ({
		id: option.id,
		name: option.label.en,
		dot: option.id === 'white' ? '#f2f4f5' : option.id === 'blue' && model === 'starray_em_i' ? '#6f93ad' : option.svgGradient[1]
	}));

const mix = (a: string, b: string, t: number) =>
	'#' +
	[1, 3, 5]
		.map((i) =>
			Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
				.toString(16)
				.padStart(2, '0')
		)
		.join('');

const CLIMATE: Record<'day' | 'night', readonly [Room, Room, Room]> = {
	day: [
		['#5fa3d6', '#d8eefb', '#8dc0e2'],
		['#c9a67c', '#efd9ba', '#d8bb95'],
		['#ea7440', '#ffd9ad', '#ee9058']
	],
	night: [
		['#08233f', '#2272b0', '#0e3357'],
		['#2b2320', '#8d7462', '#3d312b'],
		['#3a1004', '#c24a17', '#551a08']
	]
};

/** The climate view's room: cold at 16 °C, hot at 28 °C and above */
export function climateRoom(celsius: number, night: boolean): Room {
	const [cold, mid, hot] = CLIMATE[night ? 'night' : 'day'];
	const t = Math.min(1, Math.max(0, (celsius - 16) / 12));
	const at = (i: 0 | 1 | 2) =>
		t < 0.5 ? mix(cold[i], mid[i], t * 2) : mix(mid[i], hot[i], t * 2 - 1);
	return [at(0), at(1), at(2)];
}
