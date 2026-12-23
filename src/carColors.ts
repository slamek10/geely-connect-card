import whiteSideImg from './assets/starray-white-side.png';
import silverSideImg from './assets/starray-silver-side.png';
import greySideImg from './assets/starray-grey-side.png';
import blackSideImg from './assets/starray-black-side.png';
import blueSideImg from './assets/starray-blue-side.png';
import greenSideImg from './assets/starray-green-side.png';

import whiteTopImg from './assets/starray-white-topdown.png';
import silverTopImg from './assets/starray-silver-topdown.png';
import greyTopImg from './assets/starray-grey-topdown.png';
import blackTopImg from './assets/starray-black-topdown.png';
import blueTopImg from './assets/starray-blue-topdown.png';
import greenTopImg from './assets/starray-green-topdown.png';

export type CarColorId = 'white' | 'silver' | 'grey' | 'black' | 'blue' | 'green';

export interface CarColorOption {
	id: CarColorId;
	label: {
		en: string;
		hr: string;
	};
	/** Metallic swatch preview gradient */
	swatch: string;
	/** Official Geely Starray EM-i side-view studio render */
	sideImage: string;
	/** Matching top-down vehicle render */
	topImage: string;
	/** Fallback SVG body gradient colors [top, mid, bottom] */
	svgGradient: [string, string, string];
}

export const DEFAULT_CAR_COLOR: CarColorId = 'white';

/**
 * Official Geely Starray EM-i exterior paint palette with side and top-down renders.
 */
export const CAR_COLORS: readonly CarColorOption[] = [
	{
		id: 'white',
		label: { en: 'Alpine White', hr: 'Alpine White (Bijela)' },
		swatch: 'linear-gradient(135deg, #ffffff 0%, #dde3e8 100%)',
		sideImage: whiteSideImg,
		topImage: whiteTopImg,
		svgGradient: ['#ffffff', '#eceff2', '#c4ccd3']
	},
	{
		id: 'silver',
		label: { en: 'Cloudveil Silver', hr: 'Cloudveil Silver (Srebrna)' },
		swatch: 'linear-gradient(135deg, #d7dfe7 0%, #98a4b0 100%)',
		sideImage: silverSideImg,
		topImage: silverTopImg,
		svgGradient: ['#dfe5ec', '#bcc5cf', '#8c97a3']
	},
	{
		id: 'grey',
		label: { en: 'Volcanic Grey', hr: 'Volcanic Grey (Siva)' },
		swatch: 'linear-gradient(135deg, #77828d 0%, #434b54 100%)',
		sideImage: greySideImg,
		topImage: greyTopImg,
		svgGradient: ['#8a939c', '#5c646d', '#3a4148']
	},
	{
		id: 'black',
		label: { en: 'Polar Black', hr: 'Polar Black (Crna)' },
		swatch: 'linear-gradient(135deg, #3c424a 0%, #111519 100%)',
		sideImage: blackSideImg,
		topImage: blackTopImg,
		svgGradient: ['#4a5159', '#252a30', '#121518']
	},
	{
		id: 'blue',
		label: { en: 'Glacier Blue', hr: 'Glacier Blue (Plava)' },
		swatch: 'linear-gradient(135deg, #a7cde4 0%, #5b89a8 100%)',
		sideImage: blueSideImg,
		topImage: blueTopImg,
		svgGradient: ['#b8d7eb', '#7ea8c4', '#4d7691']
	},
	{
		id: 'green',
		label: { en: 'Jungle Green', hr: 'Jungle Green (Zelena)' },
		swatch: 'linear-gradient(135deg, #4b8a78 0%, #20493e 100%)',
		sideImage: greenSideImg,
		topImage: greenTopImg,
		svgGradient: ['#589483', '#316355', '#1d3f35']
	}
] as const;

export function resolveCarColor(color?: string): CarColorOption {
	const normalized = color?.toLowerCase().trim();
	return CAR_COLORS.find((c) => c.id === normalized) ?? CAR_COLORS[0];
}
