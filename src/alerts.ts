import type { CarModel } from './carModel';

export interface SmartAlert {
	id: 'unlocked_away' | 'rain_open' | 'low_12v';
	level: 'warn' | 'bad';
	icon: string;
	messageKey: string;
}

const PRECIPITATION_STATES = new Set([
	'rainy',
	'pouring',
	'lightning-rainy',
	'snowy',
	'snowy-rainy',
	'hail'
]);

/**
 * Computes contextual safety & health alerts from the car model and optional
 * Home Assistant weather state.
 */
export function computeAlerts(
	car: Pick<CarModel, 'locked' | 'zone' | 'driving' | 'openings' | 'battery12v' | 'voltage12v'>,
	weatherState?: string
): SmartAlert[] {
	const alerts: SmartAlert[] = [];

	const isWet = weatherState ? PRECIPITATION_STATES.has(weatherState.toLowerCase()) : false;
	const hasOpenGlass =
		car.openings.includes('all_windows') || car.openings.includes('sunroof');
	if (isWet && hasOpenGlass) {
		alerts.push({
			id: 'rain_open',
			level: 'bad',
			icon: 'mdi:weather-pouring',
			messageKey: 'car_alert_rain_open'
		});
	}

	if (car.locked === false && !car.driving && car.zone !== undefined && car.zone !== 'home') {
		alerts.push({
			id: 'unlocked_away',
			level: 'warn',
			icon: 'mdi:lock-alert-outline',
			messageKey: 'car_alert_unlocked_away'
		});
	}

	if (
		(car.battery12v !== undefined && car.battery12v < 30) ||
		(car.voltage12v !== undefined && car.voltage12v > 0 && car.voltage12v < 11.8)
	) {
		alerts.push({
			id: 'low_12v',
			level: 'warn',
			icon: 'mdi:car-battery',
			messageKey: 'car_alert_low_12v'
		});
	}

	return alerts;
}
