// Starray EM-i side renders
import starrayWhiteSide from './assets/starray-white-side.webp';
import starraySilverSide from './assets/starray-silver-side.webp';
import starrayGreySide from './assets/starray-grey-side.webp';
import starrayBlackSide from './assets/starray-black-side.webp';
import starrayBlueSide from './assets/starray-blue-side.webp';
import starrayGreenSide from './assets/starray-green-side.webp';

// EX5 side renders
import ex5WhiteSide from './assets/ex5-white-side.webp';
import ex5SilverSide from './assets/ex5-silver-side.webp';
import ex5GreySide from './assets/ex5-grey-side.webp';
import ex5BlackSide from './assets/ex5-black-side.webp';
import ex5TurquoiseSide from './assets/ex5-turquoise-side.webp';
import ex5GreenSide from './assets/ex5-green-side.webp';

// Monjaro EM-i side renders
import monjaroWhiteSide from './assets/monjaro-white-side.webp';
import monjaroGreySide from './assets/monjaro-grey-side.webp';
import monjaroBlackSide from './assets/monjaro-black-side.webp';
import monjaroBlueSide from './assets/monjaro-blue-side.webp';
import monjaroGoldSide from './assets/monjaro-gold-side.webp';

// EX2 side renders
import ex2WhiteSide from './assets/ex2-white-side.webp';
import ex2SilverSide from './assets/ex2-silver-side.webp';
import ex2GreySide from './assets/ex2-grey-side.webp';
import ex2GreenSide from './assets/ex2-green-side.webp';
import ex2BeigeSide from './assets/ex2-beige-side.webp';
import ex2PinkSide from './assets/ex2-pink-side.webp';

// Emgrand L EM-i side renders
import emgrandWhiteSide from './assets/emgrand-white-side.webp';
import emgrandSilverSide from './assets/emgrand-silver-side.webp';
import emgrandGreySide from './assets/emgrand-grey-side.webp';
import emgrandBlackSide from './assets/emgrand-black-side.webp';
import emgrandBlueSide from './assets/emgrand-blue-side.webp';

// Matching top-down renders
import topWhite from './assets/starray-white-topdown.webp';
import topSilver from './assets/starray-silver-topdown.webp';
import topGrey from './assets/starray-grey-topdown.webp';
import topBlack from './assets/starray-black-topdown.webp';
import topBlue from './assets/starray-blue-topdown.webp';
import topGreen from './assets/starray-green-topdown.webp';
import topTurquoise from './assets/starray-turquoise-topdown.webp';
import topGold from './assets/starray-gold-topdown.webp';
import topBeige from './assets/starray-beige-topdown.webp';
import topPink from './assets/starray-pink-topdown.webp';

export type CarModelId = 'starray_em_i' | 'ex5' | 'monjaro_em_i' | 'ex2' | 'emgrand_l_em_i';

export type CarColorId =
	| 'white'
	| 'silver'
	| 'grey'
	| 'black'
	| 'blue'
	| 'green'
	| 'turquoise'
	| 'gold'
	| 'beige'
	| 'pink';

export interface CarColorOption {
	id: CarColorId;
	label: {
		en: string;
		hr: string;
	};
	swatch: string;
	sideImage: string;
	topImage: string;
	svgGradient: [string, string, string];
}

export interface CarModelDefinition {
	id: CarModelId;
	name: string;
	colors: readonly CarColorOption[];
}

export const DEFAULT_CAR_MODEL: CarModelId = 'starray_em_i';
export const DEFAULT_CAR_COLOR: CarColorId = 'white';

const STARRAY_COLORS: readonly CarColorOption[] = [
	{
		id: 'white',
		label: { en: 'Alpine White', hr: 'Alpine White (Bijela)' },
		swatch: 'linear-gradient(135deg, #ffffff 0%, #dde3e8 100%)',
		sideImage: starrayWhiteSide,
		topImage: topWhite,
		svgGradient: ['#ffffff', '#eceff2', '#c4ccd3']
	},
	{
		id: 'silver',
		label: { en: 'Cloudveil Silver', hr: 'Cloudveil Silver (Srebrna)' },
		swatch: 'linear-gradient(135deg, #d7dfe7 0%, #98a4b0 100%)',
		sideImage: starraySilverSide,
		topImage: topSilver,
		svgGradient: ['#dfe5ec', '#bcc5cf', '#8c97a3']
	},
	{
		id: 'grey',
		label: { en: 'Volcanic Grey', hr: 'Volcanic Grey (Siva)' },
		swatch: 'linear-gradient(135deg, #77828d 0%, #434b54 100%)',
		sideImage: starrayGreySide,
		topImage: topGrey,
		svgGradient: ['#8a939c', '#5c646d', '#3a4148']
	},
	{
		id: 'black',
		label: { en: 'Polar Black', hr: 'Polar Black (Crna)' },
		swatch: 'linear-gradient(135deg, #3c424a 0%, #111519 100%)',
		sideImage: starrayBlackSide,
		topImage: topBlack,
		svgGradient: ['#4a5159', '#252a30', '#121518']
	},
	{
		id: 'blue',
		label: { en: 'Glacier Blue', hr: 'Glacier Blue (Plava)' },
		swatch: 'linear-gradient(135deg, #a7cde4 0%, #5b89a8 100%)',
		sideImage: starrayBlueSide,
		topImage: topBlue,
		svgGradient: ['#b8d7eb', '#7ea8c4', '#4d7691']
	},
	{
		id: 'green',
		label: { en: 'Jungle Green', hr: 'Jungle Green (Zelena)' },
		swatch: 'linear-gradient(135deg, #4b8a78 0%, #20493e 100%)',
		sideImage: starrayGreenSide,
		topImage: topGreen,
		svgGradient: ['#589483', '#316355', '#1d3f35']
	}
];

const EX5_COLORS: readonly CarColorOption[] = [
	{
		id: 'white',
		label: { en: 'Snowy White', hr: 'Snowy White (Bijela)' },
		swatch: 'linear-gradient(135deg, #ffffff 0%, #dde3e8 100%)',
		sideImage: ex5WhiteSide,
		topImage: topWhite,
		svgGradient: ['#ffffff', '#eceff2', '#c4ccd3']
	},
	{
		id: 'silver',
		label: { en: 'Moonlight Silver', hr: 'Moonlight Silver (Srebrna)' },
		swatch: 'linear-gradient(135deg, #d7dfe7 0%, #98a4b0 100%)',
		sideImage: ex5SilverSide,
		topImage: topSilver,
		svgGradient: ['#dfe5ec', '#bcc5cf', '#8c97a3']
	},
	{
		id: 'grey',
		label: { en: 'Ash Grey', hr: 'Ash Grey (Siva)' },
		swatch: 'linear-gradient(135deg, #77828d 0%, #434b54 100%)',
		sideImage: ex5GreySide,
		topImage: topGrey,
		svgGradient: ['#8a939c', '#5c646d', '#3a4148']
	},
	{
		id: 'black',
		label: { en: 'Carbon Black', hr: 'Carbon Black (Crna)' },
		swatch: 'linear-gradient(135deg, #3c424a 0%, #111519 100%)',
		sideImage: ex5BlackSide,
		topImage: topBlack,
		svgGradient: ['#4a5159', '#252a30', '#121518']
	},
	{
		id: 'turquoise',
		label: { en: 'Turquoise Green', hr: 'Turquoise Green (Tirkizna)' },
		swatch: 'linear-gradient(135deg, #8ec4ca 0%, #487d84 100%)',
		sideImage: ex5TurquoiseSide,
		topImage: topTurquoise,
		svgGradient: ['#99cbd1', '#5c949b', '#3a686e']
	},
	{
		id: 'green',
		label: { en: 'Jungle Green', hr: 'Jungle Green (Zelena)' },
		swatch: 'linear-gradient(135deg, #4b8a78 0%, #20493e 100%)',
		sideImage: ex5GreenSide,
		topImage: topGreen,
		svgGradient: ['#589483', '#316355', '#1d3f35']
	}
];

const MONJARO_COLORS: readonly CarColorOption[] = [
	{
		id: 'white',
		label: { en: 'Cloud White', hr: 'Cloud White (Bijela)' },
		swatch: 'linear-gradient(135deg, #ffffff 0%, #dde3e8 100%)',
		sideImage: monjaroWhiteSide,
		topImage: topWhite,
		svgGradient: ['#ffffff', '#eceff2', '#c4ccd3']
	},
	{
		id: 'grey',
		label: { en: 'Lunar Grey', hr: 'Lunar Grey (Siva)' },
		swatch: 'linear-gradient(135deg, #77828d 0%, #434b54 100%)',
		sideImage: monjaroGreySide,
		topImage: topGrey,
		svgGradient: ['#8a939c', '#5c646d', '#3a4148']
	},
	{
		id: 'black',
		label: { en: 'Night Black', hr: 'Night Black (Crna)' },
		swatch: 'linear-gradient(135deg, #3c424a 0%, #111519 100%)',
		sideImage: monjaroBlackSide,
		topImage: topBlack,
		svgGradient: ['#4a5159', '#252a30', '#121518']
	},
	{
		id: 'blue',
		label: { en: 'Sky Blue', hr: 'Sky Blue (Plava)' },
		swatch: 'linear-gradient(135deg, #9db9d2 0%, #536f8a 100%)',
		sideImage: monjaroBlueSide,
		topImage: topBlue,
		svgGradient: ['#a8c3da', '#6b8aa6', '#46617a']
	},
	{
		id: 'gold',
		label: { en: 'Sunlight Gold', hr: 'Sunlight Gold (Zlatna)' },
		swatch: 'linear-gradient(135deg, #dfd0b0 0%, #a58f65 100%)',
		sideImage: monjaroGoldSide,
		topImage: topGold,
		svgGradient: ['#e5d8bc', '#bfa97e', '#8e7a52']
	}
];

const EX2_COLORS: readonly CarColorOption[] = [
	{
		id: 'white',
		label: { en: 'Moon White', hr: 'Moon White (Bijela)' },
		swatch: 'linear-gradient(135deg, #ffffff 0%, #dde3e8 100%)',
		sideImage: ex2WhiteSide,
		topImage: topWhite,
		svgGradient: ['#ffffff', '#eceff2', '#c4ccd3']
	},
	{
		id: 'silver',
		label: { en: 'Star Silver', hr: 'Star Silver (Srebrna)' },
		swatch: 'linear-gradient(135deg, #d7dfe7 0%, #98a4b0 100%)',
		sideImage: ex2SilverSide,
		topImage: topSilver,
		svgGradient: ['#dfe5ec', '#bcc5cf', '#8c97a3']
	},
	{
		id: 'grey',
		label: { en: 'Comet Grey', hr: 'Comet Grey (Siva)' },
		swatch: 'linear-gradient(135deg, #77828d 0%, #434b54 100%)',
		sideImage: ex2GreySide,
		topImage: topGrey,
		svgGradient: ['#8a939c', '#5c646d', '#3a4148']
	},
	{
		id: 'green',
		label: { en: 'Aurora Green', hr: 'Aurora Green (Zelena)' },
		swatch: 'linear-gradient(135deg, #c6d8be 0%, #86a37c 100%)',
		sideImage: ex2GreenSide,
		topImage: topGreen,
		svgGradient: ['#cee0c7', '#9bb592', '#6f8b66']
	},
	{
		id: 'beige',
		label: { en: 'Nebula Beige', hr: 'Nebula Beige (Bež)' },
		swatch: 'linear-gradient(135deg, #e7dfd0 0%, #b7ab95 100%)',
		sideImage: ex2BeigeSide,
		topImage: topBeige,
		svgGradient: ['#ece5d8', '#c8beaa', '#9a907d']
	},
	{
		id: 'pink',
		label: { en: 'Nova Pink', hr: 'Nova Pink (Roza)' },
		swatch: 'linear-gradient(135deg, #f0cfd8 0%, #c492a0 100%)',
		sideImage: ex2PinkSide,
		topImage: topPink,
		svgGradient: ['#f3d6de', '#d2a1af', '#a47482']
	}
];

const EMGRAND_COLORS: readonly CarColorOption[] = [
	{
		id: 'white',
		label: { en: 'Alpine White', hr: 'Alpine White (Bijela)' },
		swatch: 'linear-gradient(135deg, #ffffff 0%, #dde3e8 100%)',
		sideImage: emgrandWhiteSide,
		topImage: topWhite,
		svgGradient: ['#ffffff', '#eceff2', '#c4ccd3']
	},
	{
		id: 'silver',
		label: { en: 'Cloudveil Silver', hr: 'Cloudveil Silver (Srebrna)' },
		swatch: 'linear-gradient(135deg, #d7dfe7 0%, #98a4b0 100%)',
		sideImage: emgrandSilverSide,
		topImage: topSilver,
		svgGradient: ['#dfe5ec', '#bcc5cf', '#8c97a3']
	},
	{
		id: 'grey',
		label: { en: 'Volcanic Grey', hr: 'Volcanic Grey (Siva)' },
		swatch: 'linear-gradient(135deg, #77828d 0%, #434b54 100%)',
		sideImage: emgrandGreySide,
		topImage: topGrey,
		svgGradient: ['#8a939c', '#5c646d', '#3a4148']
	},
	{
		id: 'black',
		label: { en: 'Polar Black', hr: 'Polar Black (Crna)' },
		swatch: 'linear-gradient(135deg, #3c424a 0%, #111519 100%)',
		sideImage: emgrandBlackSide,
		topImage: topBlack,
		svgGradient: ['#4a5159', '#252a30', '#121518']
	},
	{
		id: 'blue',
		label: { en: 'Glacier Blue', hr: 'Glacier Blue (Plava)' },
		swatch: 'linear-gradient(135deg, #a7cde4 0%, #5b89a8 100%)',
		sideImage: emgrandBlueSide,
		topImage: topBlue,
		svgGradient: ['#b8d7eb', '#7ea8c4', '#4d7691']
	}
];

export const CAR_MODELS: readonly CarModelDefinition[] = [
	{ id: 'starray_em_i', name: 'Geely Starray EM-i', colors: STARRAY_COLORS },
	{ id: 'ex5', name: 'Geely EX5 (Galaxy E5)', colors: EX5_COLORS },
	{ id: 'monjaro_em_i', name: 'Geely Monjaro EM-i', colors: MONJARO_COLORS },
	{ id: 'ex2', name: 'Geely EX2', colors: EX2_COLORS },
	{ id: 'emgrand_l_em_i', name: 'Geely Emgrand L EM-i', colors: EMGRAND_COLORS }
] as const;

/** Default model's color list (backward compatibility) */
export const CAR_COLORS = STARRAY_COLORS;

/** Auto-detect Geely model from Home Assistant device model or name */
export function detectCarModel(hint?: string | null): CarModelId {
	if (!hint) return DEFAULT_CAR_MODEL;
	const text = hint.toLowerCase();
	if (/\bex5\b|galaxy\s*e5|\be5\b/.test(text)) return 'ex5';
	if (/monjaro|xingyue/.test(text)) return 'monjaro_em_i';
	if (/\bex2\b|xingyuan|geome/.test(text)) return 'ex2';
	if (/emgrand/.test(text)) return 'emgrand_l_em_i';
	if (/starray/.test(text)) return 'starray_em_i';
	return DEFAULT_CAR_MODEL;
}

export function resolveCarModel(model?: string): CarModelDefinition {
	const normalized = model?.toLowerCase().trim();
	return CAR_MODELS.find((m) => m.id === normalized) ?? CAR_MODELS[0];
}

export function resolveCarColor(color?: string, model?: string): CarColorOption {
	const def = resolveCarModel(model);
	const normalized = color?.toLowerCase().trim();
	return def.colors.find((c) => c.id === normalized) ?? def.colors[0];
}
