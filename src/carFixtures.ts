/**
 * The Geely Starray EM-i as Home Assistant has it: the real entity ids of the
 * `geely_connect` device, with realistic states. For tests and local preview.
 */
import type { HassEntities } from './types';
import type { CarRegistryEntry } from './carModel';

export const CAR_DEVICE = 'f26fa7c0geely';

export const CAR_ENTITY_IDS = [
	'climate.my_p145_j1_3573_climate',
	'sensor.garaza_geely_starray_em_i_battery',
	'sensor.garaza_geely_starray_em_i_electric_range',
	'sensor.garaza_geely_starray_em_i_total_mileage',
	'sensor.garaza_geely_starray_em_i_interior_temperature',
	'sensor.garaza_geely_starray_em_i_cabin_humidity',
	'sensor.garaza_geely_starray_em_i_exterior_temperature',
	'sensor.garaza_geely_starray_em_i_speed',
	'sensor.garaza_geely_starray_em_i_altitude',
	'sensor.garaza_geely_starray_em_i_engine_state',
	'sensor.garaza_geely_starray_em_i_park_brake',
	'sensor.garaza_geely_starray_em_i_charger_connection',
	'sensor.garaza_geely_starray_em_i_time_to_full_charge',
	'sensor.garaza_geely_starray_em_i_12v_battery',
	'sensor.garaza_geely_starray_em_i_12v_voltage',
	'sensor.garaza_geely_starray_em_i_average_consumption',
	'sensor.garaza_geely_starray_em_i_trip_meter',
	'sensor.garaza_geely_starray_em_i_trip_meter_2',
	'sensor.garaza_geely_starray_em_i_discharge_current',
	'sensor.garaza_geely_starray_em_i_discharge_voltage',
	'sensor.garaza_geely_starray_em_i_average_speed',
	'sensor.garaza_geely_starray_em_i_tire_temperature_fl',
	'sensor.garaza_geely_starray_em_i_tire_temperature_fr',
	'sensor.garaza_geely_starray_em_i_tire_temperature_rl',
	'sensor.garaza_geely_starray_em_i_tire_temperature_rr',
	'sensor.garaza_geely_starray_em_i_tire_pressure_fl',
	'sensor.garaza_geely_starray_em_i_tire_pressure_fr',
	'sensor.garaza_geely_starray_em_i_tire_pressure_rl',
	'sensor.garaza_geely_starray_em_i_tire_pressure_rr',
	'sensor.garaza_geely_starray_em_i_days_to_service',
	'sensor.garaza_geely_starray_em_i_distance_to_service',
	'sensor.garaza_geely_starray_em_i_trip_consumption',
	'sensor.garaza_geely_starray_em_i_fuel_level',
	'sensor.garaza_geely_starray_em_i_fuel_level_percent',
	'sensor.garaza_geely_starray_em_i_fuel_consumption',
	'sensor.garaza_geely_starray_em_i_trip_fuel_consumption',
	'sensor.garaza_geely_starray_em_i_mileage_on_fuel',
	'sensor.garaza_geely_starray_em_i_mileage_on_battery',
	'sensor.garaza_geely_starray_em_i_engine_coolant_temperature',
	'sensor.garaza_geely_starray_em_i_engine_speed',
	'sensor.garaza_geely_starray_em_i_engine_oil_health',
	'sensor.garaza_geely_starray_em_i_engine_hours_to_service',
	'sensor.garaza_geely_starray_em_i_efficiency',
	'sensor.garaza_geely_starray_em_i_last_updated',
	'sensor.garaza_geely_starray_em_i_range_at_full_charge',
	'sensor.garaza_geely_starray_em_i_car_reported_at',
	'sensor.garaza_geely_starray_em_i_last_trip',
	'sensor.garaza_geely_starray_em_i_trip_in_progress',
	'sensor.garaza_geely_starray_em_i_charge_complete',
	'sensor.garaza_geely_starray_em_i_charging_power',
	'sensor.garaza_geely_starray_em_i_charge_current',
	'sensor.garaza_geely_starray_em_i_charge_voltage',
	'sensor.garaza_geely_starray_em_i_dc_charge_current',
	'sensor.garaza_geely_starray_em_i_dc_charge_voltage',
	'sensor.garaza_geely_starray_em_i_pack_power',
	'sensor.garaza_geely_starray_em_i_tire_front_left',
	'sensor.garaza_geely_starray_em_i_tire_front_right',
	'sensor.garaza_geely_starray_em_i_tire_rear_left',
	'sensor.garaza_geely_starray_em_i_tire_rear_right',
	'sensor.garaza_geely_starray_em_i_fuel_range',
	'sensor.garaza_geely_starray_em_i_combined_range',
	'binary_sensor.garaza_geely_starray_em_i_door_driver',
	'binary_sensor.garaza_geely_starray_em_i_door_passenger',
	'binary_sensor.garaza_geely_starray_em_i_door_rear_left',
	'binary_sensor.garaza_geely_starray_em_i_door_rear_right',
	'binary_sensor.garaza_geely_starray_em_i_trunk',
	'binary_sensor.garaza_geely_starray_em_i_hood',
	'binary_sensor.garaza_geely_starray_em_i_driver_seatbelt',
	'binary_sensor.garaza_geely_starray_em_i_charger_plug',
	'binary_sensor.garaza_geely_starray_em_i_steering_wheel_heating',
	'binary_sensor.garaza_geely_starray_em_i_trunk_lock',
	'binary_sensor.garaza_geely_starray_em_i_door_lock_driver',
	'binary_sensor.garaza_geely_starray_em_i_door_lock_passenger',
	'binary_sensor.garaza_geely_starray_em_i_door_lock_rear_left',
	'binary_sensor.garaza_geely_starray_em_i_door_lock_rear_right',
	'binary_sensor.garaza_geely_starray_em_i_park_brake_engaged',
	'binary_sensor.garaza_geely_starray_em_i_battery_temperature_maintenance',
	'binary_sensor.garaza_geely_starray_em_i_scheduled_trip_weekly',
	'binary_sensor.garaza_geely_starray_em_i_scheduled_trip_one_off',
	'binary_sensor.garaza_geely_starray_em_i_fuel_flap',
	'binary_sensor.garaza_geely_starray_em_i_connected',
	'device_tracker.garaza_geely_starray_em_i_location',
	'lock.garaza_geely_starray_em_i_doors',
	'switch.garaza_geely_starray_em_i_parking_comfort',
	'switch.garaza_geely_starray_em_i_charging',
	'switch.garaza_geely_starray_em_i_window_ventilation',
	'switch.garaza_geely_starray_em_i_g_clean',
	'switch.garaza_geely_starray_em_i_defrost',
	'switch.garaza_geely_starray_em_i_steering_wheel_heat',
	'switch.garaza_geely_starray_em_i_scheduled_charging',
	'select.garaza_geely_starray_em_i_seat_heat_driver',
	'select.garaza_geely_starray_em_i_seat_heat_passenger',
	'select.garaza_geely_starray_em_i_seat_vent_driver',
	'select.garaza_geely_starray_em_i_seat_vent_passenger',
	'cover.garaza_geely_starray_em_i_sunshade',
	'cover.garaza_geely_starray_em_i_sunroof',
	'cover.garaza_geely_starray_em_i_all_windows',
	'button.garaza_geely_starray_em_i_find_car',
	'button.garaza_geely_starray_em_i_unlock_trunk',
	'button.garaza_geely_starray_em_i_refresh_data',
	'time.garaza_geely_starray_em_i_scheduled_charging_start',
	'time.garaza_geely_starray_em_i_scheduled_charging_end'
];

export function carRegistry(entityIds: string[] = CAR_ENTITY_IDS) {
	const registry: Record<string, CarRegistryEntry> = {};
	for (const entity_id of entityIds)
		registry[entity_id] = { entity_id, platform: 'geely_connect', device_id: CAR_DEVICE };
	return registry;
}

const STATES: Record<string, [string, Record<string, unknown>?]> = {
	'climate.my_p145_j1_3573_climate': ['off', { hvac_modes: ['off', 'heat_cool'] }],
	'sensor.garaza_geely_starray_em_i_battery': ['43'],
	'sensor.garaza_geely_starray_em_i_electric_range': ['21'],
	'sensor.garaza_geely_starray_em_i_total_mileage': ['106'],
	'sensor.garaza_geely_starray_em_i_interior_temperature': ['12.3'],
	'sensor.garaza_geely_starray_em_i_cabin_humidity': ['48'],
	'sensor.garaza_geely_starray_em_i_exterior_temperature': ['4'],
	'sensor.garaza_geely_starray_em_i_speed': ['0'],
	'sensor.garaza_geely_starray_em_i_altitude': ['171'],
	'sensor.garaza_geely_starray_em_i_engine_state': ['Off'],
	'sensor.garaza_geely_starray_em_i_park_brake': ['Engaged'],
	'sensor.garaza_geely_starray_em_i_charger_connection': ['Charging'],
	'sensor.garaza_geely_starray_em_i_time_to_full_charge': ['340'],
	'sensor.garaza_geely_starray_em_i_12v_battery': ['100'],
	'sensor.garaza_geely_starray_em_i_12v_voltage': ['14.35'],
	'sensor.garaza_geely_starray_em_i_average_consumption': ['17.9'],
	'sensor.garaza_geely_starray_em_i_trip_meter': ['106.8'],
	'sensor.garaza_geely_starray_em_i_trip_meter_2': ['21.4'],
	'sensor.garaza_geely_starray_em_i_discharge_current': ['0'],
	'sensor.garaza_geely_starray_em_i_discharge_voltage': ['0'],
	'sensor.garaza_geely_starray_em_i_average_speed': ['38'],
	'sensor.garaza_geely_starray_em_i_tire_temperature_fl': ['6'],
	'sensor.garaza_geely_starray_em_i_tire_temperature_fr': ['6'],
	'sensor.garaza_geely_starray_em_i_tire_temperature_rl': ['9'],
	'sensor.garaza_geely_starray_em_i_tire_temperature_rr': ['4'],
	'sensor.garaza_geely_starray_em_i_tire_pressure_fl': ['2.61'],
	'sensor.garaza_geely_starray_em_i_tire_pressure_fr': ['2.62'],
	'sensor.garaza_geely_starray_em_i_tire_pressure_rl': ['2.64'],
	'sensor.garaza_geely_starray_em_i_tire_pressure_rr': ['2.58'],
	'sensor.garaza_geely_starray_em_i_days_to_service': ['358'],
	'sensor.garaza_geely_starray_em_i_distance_to_service': ['14927'],
	'sensor.garaza_geely_starray_em_i_trip_consumption': ['17.7'],
	'sensor.garaza_geely_starray_em_i_fuel_level': ['50.4'],
	'sensor.garaza_geely_starray_em_i_fuel_level_percent': ['100'],
	'sensor.garaza_geely_starray_em_i_fuel_consumption': ['7.5'],
	'sensor.garaza_geely_starray_em_i_trip_fuel_consumption': ['2.2'],
	'sensor.garaza_geely_starray_em_i_mileage_on_fuel': ['40'],
	'sensor.garaza_geely_starray_em_i_mileage_on_battery': ['66.8'],
	'sensor.garaza_geely_starray_em_i_engine_coolant_temperature': ['18'],
	'sensor.garaza_geely_starray_em_i_engine_speed': ['0'],
	'sensor.garaza_geely_starray_em_i_engine_oil_health': ['99'],
	'sensor.garaza_geely_starray_em_i_engine_hours_to_service': ['1552'],
	'sensor.garaza_geely_starray_em_i_efficiency': ['0'],
	'sensor.garaza_geely_starray_em_i_last_updated': ['2026-12-09T18:55:00+00:00'],
	'sensor.garaza_geely_starray_em_i_range_at_full_charge': ['49'],
	'sensor.garaza_geely_starray_em_i_car_reported_at': ['2026-12-09T18:54:00+00:00'],
	'sensor.garaza_geely_starray_em_i_last_trip': ['0'],
	'sensor.garaza_geely_starray_em_i_trip_in_progress': ['0'],
	'sensor.garaza_geely_starray_em_i_charge_complete': ['2026-12-10T00:34:00+00:00'],
	'sensor.garaza_geely_starray_em_i_charging_power': ['1.94'],
	'sensor.garaza_geely_starray_em_i_charge_current': ['9.6'],
	'sensor.garaza_geely_starray_em_i_charge_voltage': ['202'],
	'sensor.garaza_geely_starray_em_i_dc_charge_current': ['0'],
	'sensor.garaza_geely_starray_em_i_dc_charge_voltage': ['0'],
	'sensor.garaza_geely_starray_em_i_pack_power': ['0'],
	'sensor.garaza_geely_starray_em_i_tire_front_left': ['2.61'],
	'sensor.garaza_geely_starray_em_i_tire_front_right': ['2.62'],
	'sensor.garaza_geely_starray_em_i_tire_rear_left': ['2.64'],
	'sensor.garaza_geely_starray_em_i_tire_rear_right': ['2.58'],
	'sensor.garaza_geely_starray_em_i_fuel_range': ['853'],
	'sensor.garaza_geely_starray_em_i_combined_range': ['874'],
	'binary_sensor.garaza_geely_starray_em_i_door_driver': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_door_passenger': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_door_rear_left': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_door_rear_right': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_trunk': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_hood': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_driver_seatbelt': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_charger_plug': ['on'],
	'binary_sensor.garaza_geely_starray_em_i_steering_wheel_heating': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_trunk_lock': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_door_lock_driver': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_door_lock_passenger': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_door_lock_rear_left': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_door_lock_rear_right': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_park_brake_engaged': ['on'],
	'binary_sensor.garaza_geely_starray_em_i_battery_temperature_maintenance': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_scheduled_trip_weekly': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_scheduled_trip_one_off': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_fuel_flap': ['off'],
	'binary_sensor.garaza_geely_starray_em_i_connected': ['on'],
	'device_tracker.garaza_geely_starray_em_i_location': [
		'home',
		{ latitude: 45.8, longitude: 16.0, source_type: 'gps' }
	],
	'lock.garaza_geely_starray_em_i_doors': ['locked'],
	'switch.garaza_geely_starray_em_i_parking_comfort': ['off'],
	'switch.garaza_geely_starray_em_i_charging': ['on'],
	'switch.garaza_geely_starray_em_i_window_ventilation': ['off'],
	'switch.garaza_geely_starray_em_i_g_clean': ['off'],
	'switch.garaza_geely_starray_em_i_defrost': ['off'],
	'switch.garaza_geely_starray_em_i_steering_wheel_heat': ['off'],
	'switch.garaza_geely_starray_em_i_scheduled_charging': ['off'],
	'select.garaza_geely_starray_em_i_seat_heat_driver': [
		'Off',
		{ options: ['Off', 'Low', 'Medium', 'High'] }
	],
	'select.garaza_geely_starray_em_i_seat_heat_passenger': [
		'Off',
		{ options: ['Off', 'Low', 'Medium', 'High'] }
	],
	'select.garaza_geely_starray_em_i_seat_vent_driver': [
		'Off',
		{ options: ['Off', 'Low', 'Medium', 'High'] }
	],
	'select.garaza_geely_starray_em_i_seat_vent_passenger': [
		'Off',
		{ options: ['Off', 'Low', 'Medium', 'High'] }
	],
	'cover.garaza_geely_starray_em_i_sunshade': ['closed'],
	'cover.garaza_geely_starray_em_i_sunroof': ['closed'],
	'cover.garaza_geely_starray_em_i_all_windows': ['closed'],
	'button.garaza_geely_starray_em_i_find_car': ['unknown'],
	'button.garaza_geely_starray_em_i_unlock_trunk': ['unknown'],
	'button.garaza_geely_starray_em_i_refresh_data': ['unknown'],
	'time.garaza_geely_starray_em_i_scheduled_charging_start': ['16:00:00'],
	'time.garaza_geely_starray_em_i_scheduled_charging_end': ['00:00:00']
};

/** The states, with any changed by `changes` (a string sets the state) */
export function carStates(
	changes: Record<string, string | { state: string; attributes?: Record<string, unknown> }> = {}
): HassEntities {
	const states: HassEntities = {};
	for (const [entity_id, [state, attributes]] of Object.entries(STATES))
		states[entity_id] = {
			entity_id,
			state,
			attributes: attributes ?? {},
			last_changed: '2026-12-09T18:54:00+00:00',
			last_updated: '2026-12-09T18:54:00+00:00',
			context: { id: '', parent_id: null, user_id: null }
		};
	for (const [entity_id, change] of Object.entries(changes)) {
		const next = typeof change === 'string' ? { state: change } : change;
		states[entity_id] = {
			...states[entity_id],
			state: next.state,
			attributes: { ...states[entity_id]?.attributes, ...next.attributes }
		};
	}
	return states;
}

/** The entity id of a key on this car */
export const car = (domain: string, key: string) => `${domain}.garaza_geely_starray_em_i_${key}`;
