export type CarColorId = 'white' | 'silver' | 'grey' | 'black' | 'blue' | 'green';

export interface CarColorFilter {
	/** RGB channel multipliers applied via feColorMatrix */
	rgb: [number, number, number];
	/** Gamma amplitude for metallic brightness */
	amplitude: number;
	/** Gamma exponent for metallic depth & specular contrast */
	exponent: number;
	/** Slight offset to prevent crushing highlights */
	offset?: number;
}

export interface CarColorOption {
	id: CarColorId;
	label: {
		en: string;
		hr: string;
	};
	/** Metallic swatch preview gradient */
	swatch: string;
	/** Fallback SVG body gradient colors [top, mid, bottom] */
	svgGradient: [string, string, string];
	/** Optional SVG filter applied to the bundled white Starray EM-i renders */
	filter?: CarColorFilter;
}

export const DEFAULT_CAR_COLOR: CarColorId = 'white';

/**
 * Official Geely Starray EM-i exterior paint palette.
 */
export const CAR_COLORS: readonly CarColorOption[] = [
	{
		id: 'white',
		label: { en: 'Alpine White', hr: 'Alpine White (Bijela)' },
		swatch: 'linear-gradient(135deg, #ffffff 0%, #dde3e8 100%)',
		svgGradient: ['#ffffff', '#eceff2', '#c4ccd3']
	},
	{
		id: 'silver',
		label: { en: 'Cloudveil Silver', hr: 'Cloudveil Silver (Srebrna)' },
		swatch: 'linear-gradient(135deg, #d7dfe7 0%, #98a4b0 100%)',
		svgGradient: ['#dfe5ec', '#bcc5cf', '#8c97a3'],
		filter: {
			rgb: [0.95, 0.98, 1.04],
			amplitude: 0.88,
			exponent: 1.22
		}
	},
	{
		id: 'grey',
		label: { en: 'Volcanic Grey', hr: 'Volcanic Grey (Siva)' },
		swatch: 'linear-gradient(135deg, #77828d 0%, #434b54 100%)',
		svgGradient: ['#8a939c', '#5c646d', '#3a4148'],
		filter: {
			rgb: [0.94, 0.97, 1.03],
			amplitude: 0.58,
			exponent: 1.65
		}
	},
	{
		id: 'black',
		label: { en: 'Polar Black', hr: 'Polar Black (Crna)' },
		swatch: 'linear-gradient(135deg, #3c424a 0%, #111519 100%)',
		svgGradient: ['#4a5159', '#252a30', '#121518'],
		filter: {
			rgb: [0.96, 0.98, 1.04],
			amplitude: 0.34,
			exponent: 2.55,
			offset: 0.01
		}
	},
	{
		id: 'blue',
		label: { en: 'Glacier Blue', hr: 'Glacier Blue (Plava)' },
		swatch: 'linear-gradient(135deg, #a7cde4 0%, #5b89a8 100%)',
		svgGradient: ['#b8d7eb', '#7ea8c4', '#4d7691'],
		filter: {
			rgb: [0.68, 0.87, 1.04],
			amplitude: 0.92,
			exponent: 1.18
		}
	},
	{
		id: 'green',
		label: { en: 'Jungle Green', hr: 'Jungle Green (Zelena)' },
		swatch: 'linear-gradient(135deg, #4b8a78 0%, #20493e 100%)',
		svgGradient: ['#589483', '#316355', '#1d3f35'],
		filter: {
			rgb: [0.48, 0.84, 0.72],
			amplitude: 0.72,
			exponent: 1.5
		}
	}
] as const;

export function resolveCarColor(color?: string): CarColorOption {
	const normalized = color?.toLowerCase().trim();
	return CAR_COLORS.find((c) => c.id === normalized) ?? CAR_COLORS[0];
}

export function colorMatrixValues([r, g, b]: [number, number, number]): string {
	return `${r} 0 0 0 0  0 ${g} 0 0 0  0 0 ${b} 0 0  0 0 0 1 0`;
}
