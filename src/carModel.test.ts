import { describe, expect, it } from 'vitest';
import {
	carDevices,
	carEntityIds,
	carModel,
	carPrefix,
	bodyStatus,
	openParts,
	registryFromPrefix,
	tireClass,
	tireLevel,
	type CarRegistryEntry
} from './carModel';
import { CAR_DEVICE, CAR_ENTITY_IDS, car, carRegistry, carStates } from './carFixtures';
import {
	CAR_ACTIONS,
	carActions,
	climatePresetCall,
	climateTempCall,
	coverCall,
	numberCall,
	refreshCall,
	seatCall,
	selectCall,
	timeCall,
	toggleCall
} from './carActions';
import { CAR_COLORS, CAR_MODELS, detectCarModel, resolveCarColor } from './carColors';
import { createTranslator, resolveLang } from './i18n';
import { computeAlerts } from './alerts';
import { computeChargingCost, getActiveTariff } from './tariff';
import {
	convertAltitude,
	convertDistance,
	convertPressure,
	convertSpeed,
	convertTemperature,
	convertVolume,
	pressureDigits,
	resolveUnits
} from './units';

const model = (changes = {}, registry = carRegistry()) =>
	carModel(carStates(changes), registry, CAR_DEVICE, 'Geely Starray EM-i');

describe('carEntityIds', () => {
	it('finds every entity of the real car by its key', () => {
		const ids = carEntityIds(carRegistry(), CAR_DEVICE);
		expect(ids.battery).toBe(car('sensor', 'battery'));
		expect(ids['12v_battery']).toBe(car('sensor', '12v_battery'));
		expect(ids.fuel_level).toBe(car('sensor', 'fuel_level'));
		expect(ids.fuel_level_percent).toBe(car('sensor', 'fuel_level_percent'));
		expect(ids.trip_meter).toBe(car('sensor', 'trip_meter'));
		expect(ids.trip_meter_2).toBe(car('sensor', 'trip_meter_2'));
		expect(ids.charging).toBe(car('switch', 'charging'));
		expect(ids.scheduled_charging).toBe(car('switch', 'scheduled_charging'));
		expect(ids.door_driver).toBe(car('binary_sensor', 'door_driver'));
		expect(ids.door_lock_driver).toBe(car('binary_sensor', 'door_lock_driver'));
		expect(ids.doors).toBe(car('lock', 'doors'));
		expect(ids.location).toBe(car('device_tracker', 'location'));
		expect(ids.climate).toBe('climate.my_p145_j1_3573_climate');
	});

	it("doesn't take average_speed or engine_speed for speed, in any order", () => {
		const reversed = carRegistry([...CAR_ENTITY_IDS].reverse());
		expect(carEntityIds(reversed, CAR_DEVICE).speed).toBe(car('sensor', 'speed'));
		expect(carPrefix(CAR_ENTITY_IDS)).toBe('garaza_geely_starray_em_i');
	});

	it('uses the translation_key when the registry has one', () => {
		const registry: Record<string, CarRegistryEntry> = {
			'sensor.my_car_soc': {
				entity_id: 'sensor.my_car_soc',
				platform: 'geely_connect',
				device_id: 'd',
				translation_key: 'battery'
			}
		};
		expect(carEntityIds(registry, 'd').battery).toBe('sensor.my_car_soc');
	});

	it('groups the geely_connect entities by device', () => {
		const registry = {
			...carRegistry(),
			'light.kitchen': { entity_id: 'light.kitchen', platform: 'hue', device_id: 'x' }
		};
		expect(Object.keys(carDevices(registry))).toEqual([CAR_DEVICE]);
		expect(carDevices(registry)[CAR_DEVICE]).toHaveLength(CAR_ENTITY_IDS.length);
	});

	it('builds a synthetic registry from entity_prefix', () => {
		const reg = registryFromPrefix(carStates(), 'garaza_geely_starray_em_i');
		const m = carModel(carStates(), reg, 'garaza_geely_starray_em_i', 'Geely');
		expect(m.battery).toBe(43);
		expect(m.totalRange).toBe(874);
		expect(m.locked).toBe(true);
	});
});

describe('carModel', () => {
	it('reads the mockup car: charging at 1.94 kW, 43 %, locked, all closed', () => {
		const m = model();
		expect(m.name).toBe('Geely Starray EM-i');
		expect(m.battery).toBe(43);
		expect(m.electricRange).toBe(21);
		expect(m.fuelLiters).toBe(50.4);
		expect(m.fuelPercent).toBe(100);
		expect(m.totalRange).toBe(874);
		expect(m.fullChargeRange).toBe(49);
		expect(m.charging).toBe(true);
		expect(m.plugged).toBe(true);
		expect(m.dc).toBe(false);
		expect(m.chargePower).toBe(1.94);
		expect(m.chargeCurrent).toBe(9.6);
		expect(m.chargeVoltage).toBe(202);
		expect(m.timeToFull).toBe(340);
		expect(m.chargeDoneAt).toBe(Date.parse('2026-12-10T00:34:00Z'));
		expect(m.scheduleStart).toBe('16:00');
		expect(m.scheduleEnd).toBe('00:00');
		expect(m.locked).toBe(true);
		expect(m.allLocked).toBe(true);
		expect(m.allClosed).toBe(true);
		expect(m.openings).toEqual([]);
		expect(m.parkBrake).toBe(true);
		expect(m.driving).toBe(false);
		expect(m.climateOn).toBe(false);
		expect(m.inside).toBe(12.3);
		expect(m.outside).toBe(4);
		expect(m.seatHeatDriver).toEqual({
			entity_id: car('select', 'seat_heat_driver'),
			value: 'Off',
			options: ['Off', 'Low', 'Medium', 'High']
		});
		expect(m.switches).toMatchObject({ charging: true, defrost: false, g_clean: false });
		expect(m.tires.map((tire) => [tire.position, tire.pressure, tire.temperature])).toEqual([
			['fl', 2.61, 6],
			['fr', 2.62, 6],
			['rl', 2.64, 9],
			['rr', 2.58, 4]
		]);
		expect(m.lowTire).toBe('ok');
		expect(m.kmOnBattery).toBe(66.8);
		expect(m.kmOnFuel).toBe(40);
		expect(m.totalKm).toBe(106);
		expect(m.zone).toBe('home');
		expect(m.altitude).toBe(171);
		expect(m.lat).toBe(45.8);
		expect(m.reportedAt).toBe(Date.parse('2026-12-09T18:54:00Z'));
		expect(m.voltage12v).toBe(14.35);
		expect(m.cabinHumidity).toBe(48);
		expect(m.scheduledTripWeekly).toBe(false);
		expect(m.scheduledTripOneOff).toBe(false);
		expect(m.batteryTempMaintenance).toBe(false);
		expect(m.packPower).toBe(0);
		expect(m.dischargeCurrent).toBe(0);
		expect(m.dischargeVoltage).toBe(0);
		expect(m.dcChargeVoltage).toBe(0);
		expect(m.averageSpeed).toBe(38);
		expect(m.efficiency).toBe(0);
		expect(m.tripInProgress).toBe(false);
		expect(m.engineSpeed).toBe(0);
		expect(m.driverSeatbelt).toBe(false);
		expect(m.hvacModes).toEqual(['off', 'heat_cool']);
	});

	it('reads climate target temperature and new driving/telemetry states', () => {
		const m = model({
			'climate.my_p145_j1_3573_climate': {
				state: 'heat_cool',
				attributes: { temperature: 22.5, min_temp: 16, max_temp: 30, target_temp_step: 0.5 }
			},
			[car('binary_sensor', 'driver_seatbelt')]: 'on',
			[car('binary_sensor', 'battery_temperature_maintenance')]: 'on',
			[car('binary_sensor', 'scheduled_trip_weekly')]: 'on',
			[car('sensor', 'engine_speed')]: '1850',
			[car('sensor', 'trip_in_progress')]: '1',
			[car('sensor', 'pack_power')]: '-14.2'
		});
		expect(m.climateOn).toBe(true);
		expect(m.climateState).toBe('heat_cool');
		expect(m.targetTemp).toBe(22.5);
		expect(m.minTemp).toBe(16);
		expect(m.maxTemp).toBe(30);
		expect(m.tempStep).toBe(0.5);
		expect(m.driverSeatbelt).toBe(true);
		expect(m.batteryTempMaintenance).toBe(true);
		expect(m.scheduledTripWeekly).toBe(true);
		expect(m.engineSpeed).toBe(1850);
		expect(m.tripInProgress).toBe(true);
		expect(m.packPower).toBe(-14.2);
	});

	it('leaves out what the car lacks or reports unavailable', () => {
		const few = CAR_ENTITY_IDS.filter(
			(id) => !/tire_|fuel|climate|seat_|charge_complete|combined_range/.test(id)
		);
		const m = carModel(
			carStates({ [car('sensor', 'battery')]: 'unavailable' }),
			carRegistry(few),
			CAR_DEVICE
		);
		expect(m.battery).toBeUndefined();
		expect(m.ids.battery).toBeUndefined();
		expect(m.ids.climate).toBeUndefined();
		expect(m.climateOn).toBeUndefined();
		expect(m.seatHeatDriver).toBeUndefined();
		expect(m.fuelLiters).toBeUndefined();
		expect(m.tires).toEqual([]);
		expect(m.lowTire).toBe('ok');
		expect(m.totalRange).toBe(21);
		expect(m.name).toBe('Geely');
		expect(carActions(m).climate).toBeUndefined();
		expect(carActions(m).seat).toBeUndefined();
	});

	it("doesn't break on a device with nothing", () => {
		const m = carModel({}, {}, 'none');
		expect(m.ids).toEqual({});
		expect(m.driving).toBe(false);
		expect(m.allClosed).toBe(true);
		expect(carActions(m)).toEqual({});
	});

	it('reads door locks as unlocked when on (device class lock)', () => {
		const m = model({ [car('binary_sensor', 'door_lock_passenger')]: 'on' });
		expect(m.unlocked).toEqual(['door_lock_passenger']);
		expect(m.allLocked).toBe(false);
		expect(m.locked).toBe(true);
		expect(model({ [car('lock', 'doors')]: 'unlocked' }).allLocked).toBe(false);
	});

	it('lists what is open', () => {
		const m = model({
			[car('binary_sensor', 'door_driver')]: 'on',
			[car('binary_sensor', 'trunk')]: 'on',
			[car('cover', 'sunroof')]: 'open',
			[car('cover', 'sunshade')]: 'open'
		});
		expect(m.openings).toEqual(['door_driver', 'trunk', 'sunroof']);
		expect(m.allClosed).toBe(false);
	});

	it('knows the car is driving: moving, engine running or park brake off', () => {
		expect(model({ [car('sensor', 'speed')]: '42' }).driving).toBe(true);
		expect(model({ [car('sensor', 'engine_state')]: 'Running' }).driving).toBe(true);
		expect(model({ [car('binary_sensor', 'park_brake_engaged')]: 'off' }).driving).toBe(true);
		const noBinary = carRegistry(
			CAR_ENTITY_IDS.filter((id) => id !== car('binary_sensor', 'park_brake_engaged'))
		);
		expect(model({ [car('sensor', 'park_brake')]: 'Released' }, noBinary).driving).toBe(true);
		expect(model({}, noBinary).parkBrake).toBe(true);
		expect(model({ [car('binary_sensor', 'park_brake_engaged')]: 'unknown' }).driving).toBe(false);
		expect(model({ [car('sensor', 'engine_state')]: 'unknown' }).driving).toBe(false);
	});

	it('grades tire pressure: amber below 1.9 bar, red below 1.0', () => {
		expect(tireLevel(2.6)).toBe('ok');
		expect(tireLevel(1.9)).toBe('ok');
		expect(tireLevel(1.89)).toBe('low');
		expect(tireLevel(1.0)).toBe('low');
		expect(tireLevel(0.99)).toBe('flat');
		expect(tireLevel(undefined)).toBe('ok');
		expect(model({ [car('sensor', 'tire_pressure_rl')]: '1.7' }).lowTire).toBe('low');
		const flat = model({
			[car('sensor', 'tire_pressure_rl')]: '1.7',
			[car('sensor', 'tire_pressure_fr')]: '0.4'
		});
		expect(flat.lowTire).toBe('flat');
		expect(flat.tires.find((tire) => tire.position === 'fr')?.level).toBe('flat');
	});

	it('tells plugged in from charging', () => {
		const plugged = model({
			[car('sensor', 'charger_connection')]: 'Plugged in',
			[car('sensor', 'charging_power')]: '0'
		});
		expect(plugged.plugged).toBe(true);
		expect(plugged.charging).toBe(false);
		const off = model({
			[car('sensor', 'charger_connection')]: 'Disconnected',
			[car('binary_sensor', 'charger_plug')]: 'off'
		});
		expect(off.plugged).toBe(false);
		expect(off.charging).toBe(false);
		expect(model({ [car('sensor', 'dc_charge_current')]: '120' }).dc).toBe(true);
	});
});

describe('carActions', () => {
	it('builds the service call of every quick action on the mockup car', () => {
		const actions = carActions(model());
		expect(actions.lock).toEqual({
			call: { domain: 'lock', service: 'unlock', data: { entity_id: car('lock', 'doors') } },
			active: false,
			confirm: true
		});
		expect(actions.climate?.call).toEqual({
			domain: 'climate',
			service: 'turn_on',
			data: { entity_id: 'climate.my_p145_j1_3573_climate' }
		});
		expect(actions.defrost?.call).toEqual({
			domain: 'switch',
			service: 'turn_on',
			data: { entity_id: car('switch', 'defrost') }
		});
		expect(actions.seat?.call).toEqual({
			domain: 'select',
			service: 'select_option',
			data: { entity_id: car('select', 'seat_heat_driver'), option: 'High' }
		});
		expect(actions.ventilate).toMatchObject({
			call: { service: 'turn_on', data: { entity_id: car('switch', 'window_ventilation') } },
			confirm: true
		});
		expect(actions.trunk).toEqual({
			call: {
				domain: 'button',
				service: 'press',
				data: { entity_id: car('button', 'unlock_trunk') }
			},
			active: false,
			confirm: true
		});
		expect(actions.find).toEqual({
			call: { domain: 'button', service: 'press', data: { entity_id: car('button', 'find_car') } },
			active: false,
			confirm: false
		});
		expect(actions.charging).toEqual({
			call: {
				domain: 'switch',
				service: 'turn_off',
				data: { entity_id: car('switch', 'charging') }
			},
			active: true,
			confirm: false
		});
	});

	it('goes the other way when the state is the other', () => {
		const actions = carActions(
			model({
				[car('lock', 'doors')]: 'unlocked',
				'climate.my_p145_j1_3573_climate': 'heat_cool',
				[car('select', 'seat_heat_driver')]: 'Medium',
				[car('switch', 'window_ventilation')]: 'on'
			})
		);
		expect(actions.lock).toMatchObject({ call: { service: 'lock' }, active: true, confirm: false });
		expect(actions.climate).toMatchObject({ call: { service: 'turn_off' }, active: true });
		expect(actions.seat?.call.data).toMatchObject({ option: 'Off' });
		expect(actions.seat?.active).toBe(true);
		expect(actions.ventilate).toMatchObject({ call: { service: 'turn_off' }, confirm: false });
	});

	it('has the panel calls: toggle, seat level, refresh', () => {
		expect(toggleCall('switch.x')).toEqual({
			domain: 'switch',
			service: 'toggle',
			data: { entity_id: 'switch.x' }
		});
		expect(selectCall('select.x', 'Low').data).toEqual({ entity_id: 'select.x', option: 'Low' });
		expect(
			seatCall({ entity_id: 'select.x', value: 'High', options: ['Off', 'High'] }).data
		).toEqual({ entity_id: 'select.x', option: 'Off' });
		expect(refreshCall(model())).toEqual({
			domain: 'button',
			service: 'press',
			data: { entity_id: car('button', 'refresh_data') }
		});
		expect(climateTempCall('climate.car', 22)).toEqual({
			domain: 'climate',
			service: 'set_temperature',
			data: { entity_id: 'climate.car', temperature: 22 }
		});
		expect(coverCall('cover.sunshade', true)).toEqual({
			domain: 'cover',
			service: 'open_cover',
			data: { entity_id: 'cover.sunshade' }
		});
		expect(coverCall('cover.sunshade', false)).toEqual({
			domain: 'cover',
			service: 'close_cover',
			data: { entity_id: 'cover.sunshade' }
		});
		expect(timeCall('time.sched_end', '00:00')).toEqual({
			domain: 'time',
			service: 'set_value',
			data: { entity_id: 'time.sched_end', time: '00:00:00' }
		});
	});
});

describe('bodyStatus', () => {
	const t = (key: string) =>
		({
			car_all_safe: 'Sve zaključano i zatvoreno',
			car_open: 'Otvoreno',
			car_unlocked_parts: 'Otključano',
			car_door_driver: 'vozačeva vrata',
			car_trunk: 'prtljažnik'
		})[key] ?? key;

	it('says all is safe when closed and locked', () => {
		expect(bodyStatus(model(), t)).toEqual({ level: 'ok', text: 'Sve zaključano i zatvoreno' });
	});

	it('names an open door', () => {
		const m = model({ [car('binary_sensor', 'door_driver')]: 'on' });
		expect(bodyStatus(m, t)).toEqual({ level: 'bad', text: 'Otvoreno: vozačeva vrata' });
	});

	it('names an open, unlocked trunk', () => {
		const m = model({
			[car('binary_sensor', 'trunk')]: 'on',
			[car('binary_sensor', 'trunk_lock')]: 'on'
		});
		expect(bodyStatus(m, t)).toEqual({ level: 'bad', text: 'Otvoreno: prtljažnik · Otključano' });
	});

	it('says unlocked when all is closed but not locked', () => {
		const m = model({ [car('lock', 'doors')]: 'unlocked' });
		expect(bodyStatus(m, t)).toEqual({ level: 'warn', text: 'Otključano' });
	});
});

describe('tireClass', () => {
	it('colours a low tyre amber and a flat one red', () => {
		expect(tireClass(tireLevel(2.6))).toBe('');
		expect(tireClass(tireLevel(1.7))).toBe('tire-amber');
		expect(tireClass(tireLevel(0.8))).toBe('tire-red');
	});
});

describe('openParts', () => {
	const door = (key: string) => car('binary_sensor', key);

	it('is empty when all is closed', () => {
		expect(openParts(model())).toEqual([]);
	});

	it('marks the driver door front left', () => {
		expect(openParts(model({ [door('door_driver')]: 'on' }))).toEqual(['fl']);
	});

	it('marks the right rear door', () => {
		expect(openParts(model({ [door('door_rear_right')]: 'on' }))).toEqual(['rr']);
	});

	it('marks the trunk, the hood and the sunroof', () => {
		expect(openParts(model({ [door('trunk')]: 'on' }))).toEqual(['trunk']);
		expect(openParts(model({ [door('hood')]: 'on' }))).toEqual(['hood']);
		expect(openParts(model({ [car('cover', 'sunroof')]: 'open' }))).toEqual(['sunroof']);
	});

	it('marks everything when all is open', () => {
		const all = model({
			[door('door_driver')]: 'on',
			[door('door_passenger')]: 'on',
			[door('door_rear_left')]: 'on',
			[door('door_rear_right')]: 'on',
			[door('trunk')]: 'on',
			[door('hood')]: 'on',
			[door('fuel_flap')]: 'on',
			[car('cover', 'all_windows')]: 'open',
			[car('cover', 'sunroof')]: 'open'
		});
		expect(openParts(all)).toEqual(['fl', 'fr', 'rl', 'rr', 'trunk', 'hood', 'sunroof']);
	});

	it('draws nothing for doors that are only unlocked', () => {
		const m = model({
			[car('lock', 'doors')]: 'unlocked',
			[door('door_lock_driver')]: 'on',
			[door('trunk_lock')]: 'on'
		});
		expect(openParts(m)).toEqual([]);
	});
});

describe('carColors & i18n', () => {
	it('provides all 5 Geely models and their official paint finishes', () => {
		expect(CAR_MODELS.map((m) => m.id)).toEqual([
			'starray_em_i',
			'ex5',
			'monjaro_em_i',
			'ex2',
			'emgrand_l_em_i'
		]);
		expect(CAR_COLORS.map((c) => c.id)).toEqual([
			'white',
			'silver',
			'grey',
			'black',
			'blue',
			'green'
		]);
		expect(resolveCarColor(undefined).id).toBe('white');
		expect(resolveCarColor('unknown').id).toBe('white');
		expect(resolveCarColor('BLUE').id).toBe('blue');
		expect(resolveCarColor('turquoise', 'ex5').id).toBe('turquoise');
		expect(resolveCarColor('gold', 'monjaro_em_i').id).toBe('gold');
		expect(resolveCarColor('pink', 'ex2').id).toBe('pink');
		expect(resolveCarColor('blue', 'emgrand_l_em_i').id).toBe('blue');
		// unsupported color on another model falls back to white
		expect(resolveCarColor('pink', 'starray_em_i').id).toBe('white');
		for (const m of CAR_MODELS) {
			for (const c of m.colors) {
				expect(c.sideImage).toBeTruthy();
				expect(c.topImage).toBeTruthy();
			}
		}
	});

	it('auto-detects Geely model from HA device model or name', () => {
		expect(detectCarModel('Geely EX5')).toBe('ex5');
		expect(detectCarModel('Galaxy E5')).toBe('ex5');
		expect(detectCarModel('Monjaro EM-i')).toBe('monjaro_em_i');
		expect(detectCarModel('Geely EX2')).toBe('ex2');
		expect(detectCarModel('Emgrand L EM-i')).toBe('emgrand_l_em_i');
		expect(detectCarModel('Starray EM-i')).toBe('starray_em_i');
		expect(detectCarModel(undefined)).toBe('starray_em_i');
	});

	it('defaults language to English and supports all 7 European languages', () => {
		expect(resolveLang(undefined)).toBe('en');
		expect(resolveLang('en-US')).toBe('en');
		expect(resolveLang('hr-HR')).toBe('hr');
		expect(resolveLang('de-DE')).toBe('de');
		expect(resolveLang('sl-SI')).toBe('sl');
		expect(resolveLang('pl-PL')).toBe('pl');
		expect(resolveLang('es-ES')).toBe('es');
		expect(resolveLang('fr-FR')).toBe('fr');
		expect(createTranslator('en')('car_total_range')).toBe('Total range');
		expect(createTranslator('hr')('car_total_range')).toBe('Ukupni doseg');
		expect(createTranslator('de')('car_total_range')).toBe('Gesamtreichweite');
		expect(createTranslator('sl')('car_navigate')).toBe('Navigiraj');
	});
});

describe('smart alerts', () => {
	it('raises rain alert when windows or sunroof are open during rain', () => {
		const m = model({ [car('cover', 'sunroof')]: 'open' });
		expect(computeAlerts(m, 'rainy').map((a) => a.id)).toContain('rain_open');
		expect(computeAlerts(m, 'sunny')).toEqual([]);
	});

	it('raises unlocked_away alert only when unlocked outside Home and not driving', () => {
		const awayUnlocked = model({
			[car('lock', 'doors')]: 'unlocked',
			[car('device_tracker', 'location')]: 'not_home'
		});
		expect(computeAlerts(awayUnlocked).map((a) => a.id)).toContain('unlocked_away');

		const homeUnlocked = model({
			[car('lock', 'doors')]: 'unlocked',
			[car('device_tracker', 'location')]: 'home'
		});
		expect(computeAlerts(homeUnlocked)).toEqual([]);
	});

	it('raises low_12v alert when 12V battery or voltage is low', () => {
		expect(computeAlerts(model({ [car('sensor', '12v_battery')]: '22' })).map((a) => a.id)).toContain(
			'low_12v'
		);
		expect(
			computeAlerts(model({ [car('sensor', '12v_voltage')]: '11.5' })).map((a) => a.id)
		).toContain('low_12v');
	});
});

describe('units', () => {
	it('auto-detects metric and imperial from HA unit_system and respects overrides', () => {
		expect(resolveUnits({}, undefined)).toEqual({
			distance: 'km',
			speed: 'km/h',
			temperature: '°C',
			pressure: 'bar',
			altitude: 'm',
			volume: 'L'
		});
		const imperialHass = {
			states: {},
			config: { unit_system: { length: 'mi', temperature: '°F' } },
			callService: async () => {}
		};
		expect(resolveUnits({ unit_system: 'auto' }, imperialHass)).toEqual({
			distance: 'mi',
			speed: 'mph',
			temperature: '°F',
			pressure: 'psi',
			altitude: 'ft',
			volume: 'gal'
		});
		expect(resolveUnits({ unit_system: 'metric', pressure_unit: 'kPa' }, imperialHass)).toEqual({
			distance: 'km',
			speed: 'km/h',
			temperature: '°C',
			pressure: 'kPa',
			altitude: 'm',
			volume: 'L'
		});
	});

	it('converts distance, speed, temperature, pressure, altitude, and volume accurately', () => {
		expect(Math.round(convertDistance(100, 'mi', 'km')!)).toBe(62);
		expect(Math.round(convertDistance(62.1371, 'km', 'mi')!)).toBe(100);
		expect(Math.round(convertSpeed(100, 'mph', 'km/h')!)).toBe(62);
		expect(Math.round(convertTemperature(20, '°F', '°C')!)).toBe(68);
		expect(Math.round(convertTemperature(68, '°C', '°F')!)).toBe(20);
		expect(Number(convertPressure(2.6, 'psi', 'bar')!.toFixed(1))).toBe(37.7);
		expect(Math.round(convertPressure(2.61, 'kPa', 'bar')!)).toBe(261);
		expect(Math.round(convertAltitude(100, 'ft', 'm')!)).toBe(328);
		expect(Number(convertVolume(50, 'gal', 'L')!.toFixed(1))).toBe(13.2);
		expect(pressureDigits('bar')).toBe(2);
		expect(pressureDigits('psi')).toBe(1);
		expect(pressureDigits('kPa')).toBe(0);
	});
});

describe('dual-tariff electricity cost', () => {
	const at = (h: number, m = 0) => new Date(2026, 5, 15, h, m, 0).getTime();

	it('detects active tariff across overnight low-tariff window (22:00-08:00)', () => {
		expect(getActiveTariff(at(21, 59), '22:00', '08:00')).toBe('high');
		expect(getActiveTariff(at(22, 0), '22:00', '08:00')).toBe('low');
		expect(getActiveTariff(at(2, 30), '22:00', '08:00')).toBe('low');
		expect(getActiveTariff(at(7, 59), '22:00', '08:00')).toBe('low');
		expect(getActiveTariff(at(8, 0), '22:00', '08:00')).toBe('high');
	});

	it('sums High (VT) and Low (NT) meters with their respective prices', () => {
		const res = computeChargingCost({
			tariffMode: 'dual',
			nowMs: at(23, 0),
			priceHigh: 0.2,
			priceLow: 0.1,
			lowStart: '22:00',
			lowEnd: '08:00',
			currency: '€',
			meterHighKwh: 10,
			meterLowKwh: 20
		});
		expect(res?.meterKwh).toBe(30);
		expect(res?.meterCost).toBeCloseTo(4.0, 2);
		expect(res?.activeTariff).toBe('low');
	});

	it('splits estimated remaining charging cost across VT and NT windows', () => {
		// Starts at 21:30 for 120 min at 6 kW: 30 min VT (3 kWh * 0.20 = 0.60) + 90 min NT (9 kWh * 0.10 = 0.90) = 1.50
		const res = computeChargingCost({
			tariffMode: 'dual',
			nowMs: at(21, 30),
			priceHigh: 0.2,
			priceLow: 0.1,
			lowStart: '22:00',
			lowEnd: '08:00',
			currency: '€',
			chargePowerKw: 6,
			timeToFullMin: 120
		});
		expect(res?.activeTariff).toBe('high');
		expect(res?.estRemainingCost).toBeCloseTo(1.5, 2);
	});
});

describe('v0.4 geely_connect API features', () => {
	it('reads climate preset_modes and builds set_preset_mode call', () => {
		const m = model();
		const climateId = m.ids.climate!;
		const states = carStates();
		states[climateId] = {
			...states[climateId],
			attributes: {
				...states[climateId].attributes,
				preset_modes: ['none', 'rapid_warming', 'rapid_cooling'],
				preset_mode: 'rapid_warming'
			}
		};
		const withPresets = carModel(states, carRegistry(), CAR_DEVICE);
		expect(withPresets.climatePresets).toEqual(['none', 'rapid_warming', 'rapid_cooling']);
		expect(withPresets.climatePreset).toBe('rapid_warming');
		expect(m.climatePresets).toEqual([]);
		expect(climatePresetCall('climate.car', 'rapid_cooling')).toEqual({
			domain: 'climate',
			service: 'set_preset_mode',
			data: { entity_id: 'climate.car', preset_mode: 'rapid_cooling' }
		});
	});

	it('reads charge limit, V2L discharge limit, V2L power, and frunk action', () => {
		const states = carStates();
		const registry = carRegistry();
		const add = (entity_id: string, state: string, attributes: Record<string, unknown> = {}) => {
			states[entity_id] = { entity_id, state, attributes };
			registry[entity_id] = {
				entity_id,
				platform: 'geely_connect',
				device_id: CAR_DEVICE
			};
		};
		add(car('number', 'charge_limit'), '80', { min: 50, max: 100, step: 5 });
		add(car('number', 'discharge_limit'), '20', { min: 15, max: 80, step: 5 });
		add(car('button', 'unlock_frunk'), 'unknown');
		states[car('sensor', 'discharge_current')] = {
			...states[car('sensor', 'discharge_current')],
			state: '10'
		};
		states[car('sensor', 'discharge_voltage')] = {
			...states[car('sensor', 'discharge_voltage')],
			state: '230'
		};

		const m = carModel(states, registry, CAR_DEVICE);
		expect(m.chargeLimit).toMatchObject({ value: 80, min: 50, max: 100, step: 5, editable: true });
		expect(m.dischargeLimit).toMatchObject({ value: 20, min: 15, max: 80, step: 5, editable: true });
		expect(m.v2lPowerKw).toBeCloseTo(2.3, 2);

		const acts = carActions(m);
		expect(acts.frunk).toEqual({
			call: { domain: 'button', service: 'press', data: { entity_id: car('button', 'unlock_frunk') } },
			active: false,
			confirm: true
		});
		expect(numberCall(car('number', 'charge_limit'), 90)).toEqual({
			domain: 'number',
			service: 'set_value',
			data: { entity_id: car('number', 'charge_limit'), value: 90 }
		});
		expect(CAR_ACTIONS).toContain('frunk');
	});
});
