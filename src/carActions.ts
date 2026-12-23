/**
 * The car card's quick actions and controls, as Home Assistant service calls.
 * Pure: the card calls what these return via `hass.callService`.
 */
import type { CarKey, CarModel, CarSelect } from './carModel';

export interface ServiceCall {
	domain: string;
	service: string;
	data: Record<string, unknown>;
}

export const CAR_ACTIONS = [
	'lock',
	'climate',
	'defrost',
	'seat',
	'ventilate',
	'trunk',
	'frunk',
	'find',
	'charging'
] as const;
export type CarAction = (typeof CAR_ACTIONS)[number];

export interface CarActionCall {
	call: ServiceCall;
	/** The action is on now (climate running, charging ...), shown lit */
	active: boolean;
	/** A second tap within CONFIRM_MS is needed: it opens the car */
	confirm: boolean;
}

/** How long a "Sure?" confirmation waits for the second tap */
export const CONFIRM_MS = 4000;

const press = (entity_id: string): ServiceCall => ({
	domain: 'button',
	service: 'press',
	data: { entity_id }
});

export const toggleCall = (entity_id: string): ServiceCall => ({
	domain: 'switch',
	service: 'toggle',
	data: { entity_id }
});

export const selectCall = (entity_id: string, option: string): ServiceCall => ({
	domain: 'select',
	service: 'select_option',
	data: { entity_id, option }
});

export const climateTempCall = (entity_id: string, temperature: number): ServiceCall => ({
	domain: 'climate',
	service: 'set_temperature',
	data: { entity_id, temperature }
});

export const climatePresetCall = (entity_id: string, preset_mode: string): ServiceCall => ({
	domain: 'climate',
	service: 'set_preset_mode',
	data: { entity_id, preset_mode }
});

export const numberCall = (entity_id: string, value: number): ServiceCall => ({
	domain: 'number',
	service: 'set_value',
	data: { entity_id, value }
});

export const coverCall = (entity_id: string, open: boolean): ServiceCall => ({
	domain: 'cover',
	service: open ? 'open_cover' : 'close_cover',
	data: { entity_id }
});

export const timeCall = (entity_id: string, time: string): ServiceCall => ({
	domain: 'time',
	service: 'set_value',
	data: { entity_id, time: time.length === 5 ? `${time}:00` : time }
});

export const refreshCall = (car: CarModel) =>
	car.ids.refresh_data ? press(car.ids.refresh_data) : undefined;

/** The switch turned to the other state, with what it is now */
function switchAction(car: CarModel, key: CarKey, confirmOn = false): CarActionCall | undefined {
	const entity_id = car.ids[key];
	const on = car.switches[key];
	if (!entity_id || on === undefined) return undefined;
	return {
		call: { domain: 'switch', service: on ? 'turn_off' : 'turn_on', data: { entity_id } },
		active: on,
		confirm: confirmOn && !on
	};
}

/** A seat goes between off and its highest level */
export function seatCall(seat: CarSelect): ServiceCall {
	const off = seat.options[0];
	const highest = seat.options[seat.options.length - 1];
	return selectCall(seat.entity_id, seat.value === off ? highest : off);
}

/**
 * The quick actions the car has, each as the call for a tap now: lock when
 * unlocked and unlock when locked, the climate on when off, and so on.
 */
export function carActions(car: CarModel): Partial<Record<CarAction, CarActionCall>> {
	const actions: Partial<Record<CarAction, CarActionCall>> = {};

	if (car.ids.doors && car.locked !== undefined) {
		actions.lock = {
			call: {
				domain: 'lock',
				service: car.locked ? 'unlock' : 'lock',
				data: { entity_id: car.ids.doors }
			},
			active: !car.locked,
			confirm: car.locked
		};
	}
	if (car.ids.climate && car.climateOn !== undefined) {
		actions.climate = {
			call: {
				domain: 'climate',
				service: car.climateOn ? 'turn_off' : 'turn_on',
				data: { entity_id: car.ids.climate }
			},
			active: car.climateOn,
			confirm: false
		};
	}
	const defrost = switchAction(car, 'defrost');
	if (defrost) actions.defrost = defrost;
	if (car.seatHeatDriver) {
		actions.seat = {
			call: seatCall(car.seatHeatDriver),
			active: car.seatHeatDriver.value !== car.seatHeatDriver.options[0],
			confirm: false
		};
	}
	// ventilation opens the windows a little
	const ventilate = switchAction(car, 'window_ventilation', true);
	if (ventilate) actions.ventilate = ventilate;
	if (car.ids.unlock_trunk)
		actions.trunk = { call: press(car.ids.unlock_trunk), active: false, confirm: true };
	const frunkId = car.ids.unlock_frunk ?? car.ids.open_frunk ?? car.ids.frunk;
	if (frunkId)
		actions.frunk = { call: press(frunkId), active: false, confirm: true };
	if (car.ids.find_car)
		actions.find = { call: press(car.ids.find_car), active: false, confirm: false };
	const charging = switchAction(car, 'charging');
	if (charging) actions.charging = { ...charging, active: car.charging || charging.active };

	return actions;
}
