import type { GeelyCardConfig, HomeAssistant } from './types';

export type DistanceUnit = 'km' | 'mi';
export type SpeedUnit = 'km/h' | 'mph';
export type TemperatureUnit = '°C' | '°F';
export type PressureUnit = 'bar' | 'psi' | 'kPa';
export type AltitudeUnit = 'm' | 'ft';
export type VolumeUnit = 'L' | 'gal';

export interface ResolvedUnits {
	distance: DistanceUnit;
	speed: SpeedUnit;
	temperature: TemperatureUnit;
	pressure: PressureUnit;
	altitude: AltitudeUnit;
	volume: VolumeUnit;
}

export function resolveUnits(
	config: Pick<
		GeelyCardConfig,
		'unit_system' | 'distance_unit' | 'temperature_unit' | 'pressure_unit'
	>,
	hass?: HomeAssistant
): ResolvedUnits {
	const haUnits = hass?.config?.unit_system;
	const haImperial = haUnits?.length === 'mi';
	const haTempF = haUnits?.temperature === '°F';

	let baseImperial = haImperial;
	if (config.unit_system === 'metric') baseImperial = false;
	else if (config.unit_system === 'imperial') baseImperial = true;

	let distance: DistanceUnit = baseImperial ? 'mi' : 'km';
	if (config.distance_unit === 'km' || config.distance_unit === 'mi') {
		distance = config.distance_unit;
	}

	let temperature: TemperatureUnit =
		config.unit_system === 'metric'
			? '°C'
			: config.unit_system === 'imperial'
				? '°F'
				: haTempF
					? '°F'
					: '°C';
	if (config.temperature_unit === 'C') temperature = '°C';
	else if (config.temperature_unit === 'F') temperature = '°F';

	let pressure: PressureUnit = baseImperial ? 'psi' : 'bar';
	if (
		config.pressure_unit === 'bar' ||
		config.pressure_unit === 'psi' ||
		config.pressure_unit === 'kPa'
	) {
		pressure = config.pressure_unit;
	}

	const isMi = distance === 'mi';
	return {
		distance,
		speed: isMi ? 'mph' : 'km/h',
		temperature,
		pressure,
		altitude: isMi ? 'ft' : 'm',
		volume: isMi ? 'gal' : 'L'
	};
}

const KM_TO_MI = 0.621371;
const BAR_TO_PSI = 14.5037738;
const M_TO_FT = 3.28084;
const L_TO_GAL = 0.264172;

export function convertDistance(
	value: number | undefined,
	target: DistanceUnit,
	sourceUnit?: string
): number | undefined {
	if (value === undefined) return undefined;
	const src = sourceUnit?.toLowerCase() ?? 'km';
	const inKm = src === 'mi' ? value / KM_TO_MI : value;
	return target === 'mi' ? inKm * KM_TO_MI : inKm;
}

export function convertSpeed(
	value: number | undefined,
	target: SpeedUnit,
	sourceUnit?: string
): number | undefined {
	if (value === undefined) return undefined;
	const src = sourceUnit?.toLowerCase() ?? 'km/h';
	const inKmh = src === 'mph' ? value / KM_TO_MI : value;
	return target === 'mph' ? inKmh * KM_TO_MI : inKmh;
}

export function convertTemperature(
	value: number | undefined,
	target: TemperatureUnit,
	sourceUnit?: string
): number | undefined {
	if (value === undefined) return undefined;
	const src = sourceUnit ?? '°C';
	const inC = src.includes('F') ? ((value - 32) * 5) / 9 : value;
	return target === '°F' ? (inC * 9) / 5 + 32 : inC;
}

export function convertPressure(
	value: number | undefined,
	target: PressureUnit,
	sourceUnit?: string
): number | undefined {
	if (value === undefined) return undefined;
	const src = sourceUnit?.toLowerCase() ?? 'bar';
	let inBar = value;
	if (src === 'psi') inBar = value / BAR_TO_PSI;
	else if (src === 'kpa') inBar = value / 100;

	if (target === 'psi') return inBar * BAR_TO_PSI;
	if (target === 'kPa') return inBar * 100;
	return inBar;
}

export function convertAltitude(
	value: number | undefined,
	target: AltitudeUnit,
	sourceUnit?: string
): number | undefined {
	if (value === undefined) return undefined;
	const src = sourceUnit?.toLowerCase() ?? 'm';
	const inM = src === 'ft' ? value / M_TO_FT : value;
	return target === 'ft' ? inM * M_TO_FT : inM;
}

export function convertVolume(
	value: number | undefined,
	target: VolumeUnit,
	sourceUnit?: string
): number | undefined {
	if (value === undefined) return undefined;
	const src = sourceUnit?.toLowerCase() ?? 'l';
	const inL = src === 'gal' ? value / L_TO_GAL : value;
	return target === 'gal' ? inL * L_TO_GAL : inL;
}

export function pressureDigits(unit: PressureUnit): number {
	if (unit === 'kPa') return 0;
	if (unit === 'psi') return 1;
	return 2;
}
