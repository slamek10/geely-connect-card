/**
 * The car card's view model, built from the entities of one `geely_connect`
 * device. Pure: states and the entity registry in, plain data out, so other
 * Geely models (with fewer entities) just get fewer rows.
 */
import type { HassEntities } from './types';

export const CAR_PLATFORM = 'geely_connect';

/** What the card needs to know of an entity registry entry */
export interface CarRegistryEntry {
	entity_id: string;
	platform?: string;
	device_id?: string | null;
	translation_key?: string | null;
}

/**
 * The entities the card uses, by key, with the domain each must be in. The
 * key is the registry translation_key or else the end of the entity id
 * (`sensor.<car>_battery`), so it doesn't depend on the car's name.
 */
export const CAR_KEYS = {
	// energy
	battery: 'sensor',
	electric_range: 'sensor',
	fuel_level: 'sensor',
	fuel_level_percent: 'sensor',
	fuel_range: 'sensor',
	combined_range: 'sensor',
	range_at_full_charge: 'sensor',
	// charging
	charger_plug: 'binary_sensor',
	charger_connection: 'sensor',
	charging_power: 'sensor',
	charge_current: 'sensor',
	charge_voltage: 'sensor',
	dc_charge_current: 'sensor',
	dc_charge_voltage: 'sensor',
	pack_power: 'sensor',
	discharge_current: 'sensor',
	discharge_voltage: 'sensor',
	battery_temperature_maintenance: 'binary_sensor',
	time_to_full_charge: 'sensor',
	charge_complete: 'sensor',
	charging: 'switch',
	scheduled_charging: 'switch',
	scheduled_charging_start: 'time',
	scheduled_charging_end: 'time',
	charge_limit: 'number',
	charging_limit: 'number',
	target_soc: 'number',
	charge_limit_soc: 'sensor',
	discharge_limit: 'number',
	v2l_discharge_limit: 'number',
	discharge_limit_soc: 'sensor',
	// climate
	climate: 'climate',
	interior_temperature: 'sensor',
	cabin_humidity: 'sensor',
	exterior_temperature: 'sensor',
	scheduled_trip_weekly: 'binary_sensor',
	scheduled_trip_one_off: 'binary_sensor',
	seat_heat_driver: 'select',
	seat_heat_passenger: 'select',
	seat_vent_driver: 'select',
	seat_vent_passenger: 'select',
	steering_wheel_heat: 'switch',
	defrost: 'switch',
	window_ventilation: 'switch',
	parking_comfort: 'switch',
	g_clean: 'switch',
	// body
	doors: 'lock',
	door_driver: 'binary_sensor',
	door_passenger: 'binary_sensor',
	door_rear_left: 'binary_sensor',
	door_rear_right: 'binary_sensor',
	door_lock_driver: 'binary_sensor',
	door_lock_passenger: 'binary_sensor',
	door_lock_rear_left: 'binary_sensor',
	door_lock_rear_right: 'binary_sensor',
	trunk: 'binary_sensor',
	trunk_lock: 'binary_sensor',
	hood: 'binary_sensor',
	fuel_flap: 'binary_sensor',
	all_windows: 'cover',
	sunroof: 'cover',
	sunshade: 'cover',
	park_brake_engaged: 'binary_sensor',
	park_brake: 'sensor',
	driver_seatbelt: 'binary_sensor',
	// tires: tire_pressure_* and, on cars that only have those, tire_front_left ...
	tire_pressure_fl: 'sensor',
	tire_pressure_fr: 'sensor',
	tire_pressure_rl: 'sensor',
	tire_pressure_rr: 'sensor',
	tire_front_left: 'sensor',
	tire_front_right: 'sensor',
	tire_rear_left: 'sensor',
	tire_rear_right: 'sensor',
	tire_temperature_fl: 'sensor',
	tire_temperature_fr: 'sensor',
	tire_temperature_rl: 'sensor',
	tire_temperature_rr: 'sensor',
	// driving
	average_consumption: 'sensor',
	fuel_consumption: 'sensor',
	trip_consumption: 'sensor',
	trip_fuel_consumption: 'sensor',
	trip_meter: 'sensor',
	trip_meter_2: 'sensor',
	mileage_on_battery: 'sensor',
	mileage_on_fuel: 'sensor',
	total_mileage: 'sensor',
	speed: 'sensor',
	average_speed: 'sensor',
	efficiency: 'sensor',
	last_trip: 'sensor',
	trip_in_progress: 'sensor',
	engine_state: 'sensor',
	engine_speed: 'sensor',
	// service
	days_to_service: 'sensor',
	distance_to_service: 'sensor',
	engine_oil_health: 'sensor',
	'12v_battery': 'sensor',
	'12v_voltage': 'sensor',
	engine_coolant_temperature: 'sensor',
	engine_hours_to_service: 'sensor',
	// location
	location: 'device_tracker',
	altitude: 'sensor',
	// meta
	car_reported_at: 'sensor',
	last_updated: 'sensor',
	connected: 'binary_sensor',
	refresh_data: 'button',
	find_car: 'button',
	unlock_trunk: 'button',
	unlock_frunk: 'button',
	open_frunk: 'button',
	frunk: 'button'
} as const;

export type CarKey = keyof typeof CAR_KEYS;

// a car has one of these, whatever its entity id ends with
const SINGLE_DOMAINS: Partial<Record<string, CarKey>> = {
	climate: 'climate',
	lock: 'doors',
	device_tracker: 'location'
};

const domainOf = (entity_id: string) => entity_id.split('.')[0];
const objectIdOf = (entity_id: string) => entity_id.slice(entity_id.indexOf('.') + 1);

/** The geely_connect devices, by device id, with their entity ids */
export function carDevices(registry: Record<string, CarRegistryEntry> | undefined) {
	const devices: Record<string, string[]> = {};
	for (const entry of Object.values(registry ?? {})) {
		if (entry.platform !== CAR_PLATFORM || !entry.device_id) continue;
		(devices[entry.device_id] ??= []).push(entry.entity_id);
	}
	return devices;
}

/** The car to show: the one chosen in config while HA has it, else the first */
export function carDeviceId(
	registry: Record<string, CarRegistryEntry> | undefined,
	chosen?: string
): string | undefined {
	const ids = Object.keys(carDevices(registry));
	if (chosen) {
		if (ids.includes(chosen)) return chosen;
		// Also accept an explicit device_id present in registry even if platform was omitted
		const hasDevice = Object.values(registry ?? {}).some((e) => e.device_id === chosen);
		if (hasDevice) return chosen;
	}
	return ids[0];
}

/** The device registry's name for a car */
export const carDeviceName = (
	device: { name?: string | null; name_by_user?: string | null } | undefined
) => device?.name_by_user || device?.name || undefined;

/** The car is taking charge: the charger says so, or power flows in */
export function isCharging(connection: string | undefined, power: number | undefined) {
	return connection === 'Charging' || (connection === undefined && (power ?? 0) > 0);
}

/** The longest key the entity id ends with, in the entity's domain */
function suffixKey(entity_id: string): CarKey | undefined {
	const domain = domainOf(entity_id);
	const objectId = objectIdOf(entity_id);
	let best: CarKey | undefined;
	for (const [key, keyDomain] of Object.entries(CAR_KEYS) as [CarKey, string][]) {
		if (keyDomain !== domain) continue;
		if (objectId !== key && !objectId.endsWith(`_${key}`)) continue;
		if (!best || key.length > best.length) best = key;
	}
	return best;
}

/**
 * The car's entity id prefix (`garaza_geely_starray_em_i`): the one most of
 * its entities share before their key.
 */
export function carPrefix(entityIds: string[]) {
	const counts = new Map<string, number>();
	for (const entity_id of entityIds) {
		const key = suffixKey(entity_id);
		if (!key) continue;
		const objectId = objectIdOf(entity_id);
		const prefix = objectId.slice(0, Math.max(0, objectId.length - key.length - 1));
		counts.set(prefix, (counts.get(prefix) ?? 0) + 1);
	}
	let best: string | undefined;
	for (const [prefix, count] of counts) if (!best || count > counts.get(best)!) best = prefix;
	return best;
}

/**
 * The key an entity is: its translation_key; else what follows the car's
 * prefix (so `average_speed` isn't taken for `speed`); else, for an entity
 * named some other way, the longest key its id ends with.
 */
export function keyOf(entry: CarRegistryEntry, prefix?: string): CarKey | undefined {
	const domain = domainOf(entry.entity_id);
	const tk = entry.translation_key as CarKey | undefined;
	if (tk && CAR_KEYS[tk] === domain) return tk;
	const objectId = objectIdOf(entry.entity_id);
	if (prefix && objectId.startsWith(`${prefix}_`)) {
		const rest = objectId.slice(prefix.length + 1) as CarKey;
		return CAR_KEYS[rest] === domain ? rest : undefined;
	}
	return suffixKey(entry.entity_id);
}

/** The device's entities by key; the first one wins when two claim a key */
export function carEntityIds(
	registry: Record<string, CarRegistryEntry> | undefined,
	deviceId: string
): Partial<Record<CarKey, string>> {
	const ids: Partial<Record<CarKey, string>> = {};
	const allForDevice = Object.values(registry ?? {}).filter(
		(entry) => entry.device_id === deviceId
	);
	const platformEntries = allForDevice.filter((entry) => entry.platform === CAR_PLATFORM);
	const entries = platformEntries.length > 0 ? platformEntries : allForDevice;
	const prefix = carPrefix(entries.map((entry) => entry.entity_id));
	for (const entry of entries) {
		const key = keyOf(entry, prefix);
		if (key && !ids[key]) ids[key] = entry.entity_id;
	}
	for (const [domain, key] of Object.entries(SINGLE_DOMAINS) as [string, CarKey][]) {
		if (ids[key]) continue;
		const ofDomain = entries.filter((entry) => domainOf(entry.entity_id) === domain);
		if (ofDomain.length === 1) ids[key] = ofDomain[0].entity_id;
	}
	return ids;
}

/**
 * Build a synthetic registry from `states` when `entity_prefix` is explicitly
 * configured (or when HA's frontend entity registry is unavailable).
 */
export function registryFromPrefix(
	states: HassEntities | undefined,
	entityPrefix: string
): Record<string, CarRegistryEntry> {
	const clean = entityPrefix.replace(/_+$/, '');
	const registry: Record<string, CarRegistryEntry> = {};
	for (const entity_id of Object.keys(states ?? {})) {
		const objectId = objectIdOf(entity_id);
		if (objectId.startsWith(`${clean}_`)) {
			registry[entity_id] = {
				entity_id,
				platform: CAR_PLATFORM,
				device_id: clean
			};
		}
	}
	return registry;
}

export type TireLevel = 'ok' | 'low' | 'flat';
export type TirePosition = 'fl' | 'fr' | 'rl' | 'rr';

// amber below this, red below FLAT_BAR
export const LOW_TIRE_BAR = 1.9;
export const FLAT_TIRE_BAR = 1.0;

export function tireLevel(bar: number | undefined): TireLevel {
	if (bar === undefined) return 'ok';
	if (bar < FLAT_TIRE_BAR) return 'flat';
	if (bar < LOW_TIRE_BAR) return 'low';
	return 'ok';
}

const TIRE_LEVELS: TireLevel[] = ['ok', 'low', 'flat'];

export interface Tire {
	position: TirePosition;
	pressure?: number;
	temperature?: number;
	level: TireLevel;
}

/** What can be open, in the order the card lists it */
export const OPENINGS = [
	'door_driver',
	'door_passenger',
	'door_rear_left',
	'door_rear_right',
	'trunk',
	'hood',
	'fuel_flap',
	'all_windows',
	'sunroof'
] as const;
export type Opening = (typeof OPENINGS)[number];

const DOOR_LOCKS = [
	'door_lock_driver',
	'door_lock_passenger',
	'door_lock_rear_left',
	'door_lock_rear_right',
	'trunk_lock'
] as const satisfies CarKey[];

export interface CarSelect {
	entity_id: string;
	value: string;
	options: string[];
}

export interface CarNumber {
	entity_id?: string;
	value: number;
	min: number;
	max: number;
	step: number;
	editable: boolean;
}

export interface CarModel {
	deviceId: string;
	name: string;
	/** The entities there and not unavailable, by key */
	ids: Partial<Record<CarKey, string>>;

	battery?: number;
	electricRange?: number;
	fuelLiters?: number;
	fuelPercent?: number;
	fuelRange?: number;
	/** combined_range, or electric + fuel range */
	totalRange?: number;
	fullChargeRange?: number;

	plugged: boolean;
	charging: boolean;
	/** A DC (fast) charge, from the DC current */
	dc: boolean;
	chargeConnection?: string;
	chargePower?: number;
	chargeCurrent?: number;
	chargeVoltage?: number;
	dcChargeCurrent?: number;
	dcChargeVoltage?: number;
	packPower?: number;
	dischargeCurrent?: number;
	dischargeVoltage?: number;
	batteryTempMaintenance?: boolean;
	/** minutes */
	timeToFull?: number;
	/** ms since epoch */
	chargeDoneAt?: number;
	chargingSwitch?: boolean;
	scheduledCharging?: boolean;
	/** HH:MM */
	scheduleStart?: string;
	scheduleEnd?: string;
	chargeLimit?: CarNumber;
	dischargeLimit?: CarNumber;
	v2lPowerKw?: number;

	climateOn?: boolean;
	climateState?: string;
	climatePreset?: string;
	climatePresets: string[];
	targetTemp?: number;
	minTemp?: number;
	maxTemp?: number;
	tempStep?: number;
	hvacModes?: string[];
	inside?: number;
	cabinHumidity?: number;
	outside?: number;
	scheduledTripWeekly?: boolean;
	scheduledTripOneOff?: boolean;
	seatHeatDriver?: CarSelect;
	seatHeatPassenger?: CarSelect;
	seatVentDriver?: CarSelect;
	seatVentPassenger?: CarSelect;
	/** switch key -> on */
	switches: Partial<Record<CarKey, boolean>>;

	/** The central lock: undefined without a lock entity */
	locked?: boolean;
	/** What reports open, in OPENINGS order */
	openings: Opening[];
	/** What reports unlocked: the door locks and the trunk lock */
	unlocked: CarKey[];
	allClosed: boolean;
	allLocked: boolean;
	/** Cover states, 'open' / 'closed' / ... */
	windows?: string;
	sunroof?: string;
	sunshade?: string;
	parkBrake?: boolean;
	driverSeatbelt?: boolean;

	tires: Tire[];
	/** The worst tire */
	lowTire: TireLevel;

	driving: boolean;
	speed?: number;
	averageSpeed?: number;
	efficiency?: number;
	tripInProgress?: boolean;
	engineOn?: boolean;
	engineState?: string;
	engineSpeed?: number;

	averageConsumption?: number;
	fuelConsumption?: number;
	tripConsumption?: number;
	tripFuelConsumption?: number;
	tripA?: number;
	tripB?: number;
	kmOnBattery?: number;
	kmOnFuel?: number;
	totalKm?: number;

	daysToService?: number;
	distanceToService?: number;
	oilHealth?: number;
	battery12v?: number;
	voltage12v?: number;
	coolant?: number;
	engineHoursToService?: number;

	/** The device tracker's state: home, not_home or a zone's name */
	zone?: string;
	lat?: number;
	lon?: number;
	altitude?: number;

	/** ms since epoch */
	reportedAt?: number;
	connected?: boolean;
}

const MISSING = new Set(['unavailable', 'unknown', '']);

/**
 * Builds the view model of one car. `name` is the device's name, from config or
 * the device registry; without it the lock's or tracker's friendly name is used.
 */
export function carModel(
	states: HassEntities | undefined,
	registry: Record<string, CarRegistryEntry> | undefined,
	deviceId: string,
	name?: string
): CarModel {
	const all = carEntityIds(registry, deviceId);
	const ids: Partial<Record<CarKey, string>> = {};
	for (const [key, entity_id] of Object.entries(all) as [CarKey, string][]) {
		const state = states?.[entity_id]?.state;
		if (state !== undefined && state !== 'unavailable') ids[key] = entity_id;
	}

	const entity = (key: CarKey) => (ids[key] ? states?.[ids[key]] : undefined);
	const raw = (key: CarKey) => {
		const state = entity(key)?.state;
		return state === undefined || MISSING.has(state) ? undefined : state;
	};
	const num = (key: CarKey) => {
		const state = raw(key);
		const value = state === undefined ? NaN : Number(state);
		return Number.isFinite(value) ? value : undefined;
	};
	const on = (key: CarKey) => {
		const state = raw(key);
		return state === undefined ? undefined : state === 'on';
	};
	const time = (key: CarKey) => {
		const state = raw(key);
		const ms = state === undefined ? NaN : Date.parse(state);
		return Number.isFinite(ms) ? ms : undefined;
	};
	const select = (key: CarKey): CarSelect | undefined => {
		const state = raw(key);
		const options = entity(key)?.attributes?.options;
		if (state === undefined || !Array.isArray(options) || !options.length) return undefined;
		return { entity_id: ids[key]!, value: state, options: options.map(String) };
	};
	const numberControl = (
		numberKeys: CarKey[],
		sensorKeys: CarKey[],
		defaultMin: number,
		defaultMax: number,
		defaultStep = 5
	): CarNumber | undefined => {
		for (const key of numberKeys) {
			const val = num(key);
			if (val !== undefined && ids[key]) {
				const attrs = entity(key)?.attributes ?? {};
				const min = typeof attrs.min === 'number' && Number.isFinite(attrs.min) ? attrs.min : defaultMin;
				const max = typeof attrs.max === 'number' && Number.isFinite(attrs.max) ? attrs.max : defaultMax;
				const step = typeof attrs.step === 'number' && Number.isFinite(attrs.step) ? attrs.step : defaultStep;
				return { entity_id: ids[key], value: val, min, max, step, editable: true };
			}
		}
		for (const key of sensorKeys) {
			const val = num(key);
			if (val !== undefined) {
				return { entity_id: ids[key], value: val, min: defaultMin, max: defaultMax, step: defaultStep, editable: false };
			}
		}
		return undefined;
	};

	// charging
	const connection = raw('charger_connection');
	const chargePower = num('charging_power');
	const charging = isCharging(connection, chargePower);
	const plugged =
		charging ||
		on('charger_plug') === true ||
		(connection !== undefined && connection !== 'Disconnected');

	// body
	const openings = OPENINGS.filter((key) => {
		if (key === 'all_windows' || key === 'sunroof') {
			const state = raw(key);
			return state !== undefined && state !== 'closed';
		}
		return on(key) === true;
	});
	const unlocked = DOOR_LOCKS.filter((key) => on(key) === true);
	const lockState = raw('doors');
	const locked = lockState === undefined ? undefined : lockState === 'locked';

	// tires
	const pressure = (position: TirePosition, fallback: CarKey) =>
		num(`tire_pressure_${position}` as CarKey) ?? num(fallback);
	const tires = (
		[
			['fl', 'tire_front_left'],
			['fr', 'tire_front_right'],
			['rl', 'tire_rear_left'],
			['rr', 'tire_rear_right']
		] as [TirePosition, CarKey][]
	)
		.map(([position, fallback]) => {
			const bar = pressure(position, fallback);
			return {
				position,
				pressure: bar,
				temperature: num(`tire_temperature_${position}` as CarKey),
				level: tireLevel(bar)
			};
		})
		.filter((tire) => tire.pressure !== undefined || tire.temperature !== undefined);
	const lowTire = tires.reduce<TireLevel>(
		(worst, tire) =>
			TIRE_LEVELS.indexOf(tire.level) > TIRE_LEVELS.indexOf(worst) ? tire.level : worst,
		'ok'
	);

	// driving: moving, the engine running, or the park brake off
	const speed = num('speed');
	const engineState = raw('engine_state');
	const engineOn = engineState === undefined ? undefined : engineState.toLowerCase() !== 'off';
	const brakeSensor = raw('park_brake');
	const parkBrake =
		on('park_brake_engaged') ??
		(brakeSensor === 'Engaged' ? true : brakeSensor === 'Released' ? false : undefined);
	const driving = (speed ?? 0) > 0 || engineOn === true || parkBrake === false;

	const switches: Partial<Record<CarKey, boolean>> = {};
	for (const key of [
		'steering_wheel_heat',
		'defrost',
		'window_ventilation',
		'parking_comfort',
		'g_clean',
		'charging',
		'scheduled_charging'
	] as CarKey[]) {
		const value = on(key);
		if (value !== undefined) switches[key] = value;
	}

	const tracker = entity('location');
	const climateEntity = entity('climate');
	const attrNum = (value: unknown) =>
		typeof value === 'number' && Number.isFinite(value) ? value : undefined;
	const electricRange = num('electric_range');
	const fuelRange = num('fuel_range');
	const hhmm = (key: CarKey) => raw(key)?.slice(0, 5);
	const climate = raw('climate');
	const tripProgressRaw = raw('trip_in_progress');
	const tripInProgress =
		tripProgressRaw === undefined
			? undefined
			: Number(tripProgressRaw) > 0 ||
				['on', 'true', 'yes', 'active'].includes(tripProgressRaw.toLowerCase());

	const dischargeCurrent = num('discharge_current');
	const dischargeVoltage = num('discharge_voltage');
	const v2lPowerKw =
		dischargeCurrent !== undefined &&
		dischargeVoltage !== undefined &&
		dischargeCurrent > 0 &&
		dischargeVoltage > 0
			? (dischargeCurrent * dischargeVoltage) / 1000
			: undefined;

	const rawPresets = climateEntity?.attributes?.preset_modes;
	const climatePresets = Array.isArray(rawPresets)
		? rawPresets.map(String).filter((p) => p.trim().length > 0)
		: [];
	const climatePreset =
		typeof climateEntity?.attributes?.preset_mode === 'string'
			? climateEntity.attributes.preset_mode
			: undefined;

	const chargeLimit = numberControl(
		['charge_limit', 'charging_limit', 'target_soc'],
		['charge_limit_soc'],
		50,
		100,
		5
	);
	const dischargeLimit = numberControl(
		['discharge_limit', 'v2l_discharge_limit'],
		['discharge_limit_soc'],
		10,
		80,
		5
	);

	return {
		deviceId,
		name:
			name ||
			(entity('doors')?.attributes?.friendly_name as string | undefined) ||
			(tracker?.attributes?.friendly_name as string | undefined) ||
			'Geely',
		ids,

		battery: num('battery'),
		electricRange,
		fuelLiters: num('fuel_level'),
		fuelPercent: num('fuel_level_percent'),
		fuelRange,
		totalRange:
			num('combined_range') ??
			(electricRange !== undefined || fuelRange !== undefined
				? (electricRange ?? 0) + (fuelRange ?? 0)
				: undefined),
		fullChargeRange: num('range_at_full_charge'),

		plugged,
		charging,
		dc: (num('dc_charge_current') ?? 0) > 0,
		chargeConnection: connection,
		chargePower,
		chargeCurrent: num('charge_current'),
		chargeVoltage: num('charge_voltage'),
		dcChargeCurrent: num('dc_charge_current'),
		dcChargeVoltage: num('dc_charge_voltage'),
		packPower: num('pack_power'),
		dischargeCurrent,
		dischargeVoltage,
		v2lPowerKw,
		batteryTempMaintenance: on('battery_temperature_maintenance'),
		timeToFull: num('time_to_full_charge'),
		chargeDoneAt: time('charge_complete'),
		chargingSwitch: switches.charging,
		scheduledCharging: switches.scheduled_charging,
		scheduleStart: hhmm('scheduled_charging_start'),
		scheduleEnd: hhmm('scheduled_charging_end'),
		chargeLimit,
		dischargeLimit,

		climateOn: climate === undefined ? undefined : climate !== 'off',
		climateState: climate,
		climatePreset,
		climatePresets,
		targetTemp: attrNum(climateEntity?.attributes?.temperature),
		minTemp: attrNum(climateEntity?.attributes?.min_temp),
		maxTemp: attrNum(climateEntity?.attributes?.max_temp),
		tempStep: attrNum(climateEntity?.attributes?.target_temp_step),
		hvacModes: Array.isArray(climateEntity?.attributes?.hvac_modes)
			? climateEntity.attributes.hvac_modes.map(String)
			: undefined,
		inside: num('interior_temperature'),
		cabinHumidity: num('cabin_humidity'),
		outside: num('exterior_temperature'),
		scheduledTripWeekly: on('scheduled_trip_weekly'),
		scheduledTripOneOff: on('scheduled_trip_one_off'),
		seatHeatDriver: select('seat_heat_driver'),
		seatHeatPassenger: select('seat_heat_passenger'),
		seatVentDriver: select('seat_vent_driver'),
		seatVentPassenger: select('seat_vent_passenger'),
		switches,

		locked,
		openings,
		unlocked,
		allClosed: openings.length === 0,
		allLocked: locked !== false && unlocked.length === 0,
		windows: raw('all_windows'),
		sunroof: raw('sunroof'),
		sunshade: raw('sunshade'),
		parkBrake,
		driverSeatbelt: on('driver_seatbelt'),

		tires,
		lowTire,

		driving,
		speed,
		averageSpeed: num('average_speed'),
		efficiency: num('efficiency'),
		tripInProgress,
		engineOn,
		engineState,
		engineSpeed: num('engine_speed'),

		averageConsumption: num('average_consumption'),
		fuelConsumption: num('fuel_consumption'),
		tripConsumption: num('trip_consumption'),
		tripFuelConsumption: num('trip_fuel_consumption'),
		tripA: num('trip_meter'),
		tripB: num('trip_meter_2'),
		kmOnBattery: num('mileage_on_battery'),
		kmOnFuel: num('mileage_on_fuel'),
		totalKm: num('total_mileage'),

		daysToService: num('days_to_service'),
		distanceToService: num('distance_to_service'),
		oilHealth: num('engine_oil_health'),
		battery12v: num('12v_battery'),
		voltage12v: num('12v_voltage'),
		coolant: num('engine_coolant_temperature'),
		engineHoursToService: num('engine_hours_to_service'),

		zone: raw('location'),
		lat:
			typeof tracker?.attributes?.latitude === 'number' &&
			Number.isFinite(tracker.attributes.latitude)
				? tracker.attributes.latitude
				: undefined,
		lon:
			typeof tracker?.attributes?.longitude === 'number' &&
			Number.isFinite(tracker.attributes.longitude)
				? tracker.attributes.longitude
				: undefined,
		altitude: num('altitude'),

		reportedAt: time('car_reported_at') ?? time('last_updated'),
		connected: on('connected')
	};
}

/** The translation key naming each opening */
export const OPENING_NAMES: Record<Opening, string> = {
	door_driver: 'car_door_driver',
	door_passenger: 'car_door_passenger',
	door_rear_left: 'car_door_rear_left',
	door_rear_right: 'car_door_rear_right',
	trunk: 'car_trunk',
	hood: 'car_hood',
	fuel_flap: 'car_fuel_flap',
	all_windows: 'car_windows',
	sunroof: 'car_sunroof'
};

export interface BodyStatus {
	/** ok: all closed and locked; warn: closed but unlocked; bad: something open */
	level: 'ok' | 'warn' | 'bad';
	text: string;
}

/**
 * What the doors line says, since a photo can't colour an open door:
 * "Open: driver door, trunk · Unlocked", or all safe.
 */
export function bodyStatus(
	car: Pick<CarModel, 'openings' | 'allClosed' | 'allLocked'>,
	t: (key: string) => string
): BodyStatus {
	const open = car.openings.map((key) => t(OPENING_NAMES[key])).join(', ');
	if (!car.allClosed)
		return {
			level: 'bad',
			text: `${t('car_open')}: ${open}${car.allLocked ? '' : ` · ${t('car_unlocked_parts')}`}`
		};
	if (!car.allLocked) return { level: 'warn', text: t('car_unlocked_parts') };
	return { level: 'ok', text: t('car_all_safe') };
}

/** The class colouring a tyre's pressure: none, amber or red */
export const tireClass = (level: TireLevel) =>
	level === 'flat' ? 'tire-red' : level === 'low' ? 'tire-amber' : '';

/** The parts the top view marks open: doors by corner (fl = driver's), trunk, hood, sunroof */
export type OpenPart = 'fl' | 'fr' | 'rl' | 'rr' | 'trunk' | 'hood' | 'sunroof';

const OPEN_PARTS: Partial<Record<Opening, OpenPart>> = {
	door_driver: 'fl',
	door_passenger: 'fr',
	door_rear_left: 'rl',
	door_rear_right: 'rr',
	trunk: 'trunk',
	hood: 'hood',
	sunroof: 'sunroof'
};

/**
 * What the top view draws open, from the same openings as the text line.
 * Unlocked but closed is not open. The fuel flap and the windows (one
 * all_windows cover, not per window) aren't drawn.
 */
export function openParts(car: Pick<CarModel, 'openings'>): OpenPart[] {
	return car.openings.flatMap((key) => (OPEN_PARTS[key] ? [OPEN_PARTS[key]] : []));
}
