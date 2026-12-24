import './index.svelte.ts';
import { CAR_DEVICE, car, carRegistry, carStates } from './carFixtures';
import type { CarColorId, CarModelId } from './carColors';
import type { LangCode } from './i18n';
import type { GeelyCardConfig, HomeAssistant } from './types';

// Lightweight <ha-icon> shim for standalone preview outside Home Assistant
if (!customElements.get('ha-icon')) {
	class PreviewHaIcon extends HTMLElement {
		static get observedAttributes() {
			return ['icon'];
		}
		connectedCallback() {
			this.render();
		}
		attributeChangedCallback() {
			this.render();
		}
		render() {
			const icon = this.getAttribute('icon') ?? '';
			this.innerHTML = `<iconify-icon icon="${icon}" width="100%" height="100%" style="display:block"></iconify-icon>`;
		}
	}
	customElements.define('ha-icon', PreviewHaIcon);
}

const params = new URLSearchParams(window.location.search);
const preset = params.get('preset') ?? 'charging';
const model = (params.get('model') || undefined) as CarModelId | undefined;
const color = (params.get('color') ?? 'white') as CarColorId;
const lang = (params.get('lang') ?? 'en') as LangCode;
const mode = (params.get('mode') === 'compact' ? 'compact' : 'full') as 'full' | 'compact';
const theme = (params.get('theme') || 'dark') as 'dark' | 'light' | 'auto';
const unitSystem = (params.get('units') || undefined) as 'auto' | 'metric' | 'imperial' | undefined;
const pressureUnit = (params.get('pressure') || undefined) as
	| 'auto'
	| 'bar'
	| 'psi'
	| 'kPa'
	| undefined;
const layout = (params.get('layout') || undefined) as GeelyCardConfig['layout_style'];
const width = params.get('width');

const wrap = document.getElementById('wrap')!;
if (width) {
	wrap.style.maxWidth = `${width}px`;
}

let overrides: Record<string, string | { state: string; attributes?: Record<string, unknown> }> =
	{};

if (preset === 'climate_open') {
	overrides = {
		'climate.my_p145_j1_3573_climate': {
			state: 'heat_cool',
			attributes: {
				temperature: 22.5,
				min_temp: 16,
				max_temp: 30,
				target_temp_step: 0.5,
				hvac_modes: ['off', 'heat_cool']
			}
		},
		[car('sensor', 'battery')]: '78',
		[car('sensor', 'electric_range')]: '41',
		[car('sensor', 'combined_range')]: '894',
		[car('sensor', 'charger_connection')]: 'Disconnected',
		[car('binary_sensor', 'charger_plug')]: 'off',
		[car('sensor', 'charging_power')]: '0',
		[car('switch', 'charging')]: 'off',
		[car('switch', 'defrost')]: 'on',
		[car('switch', 'steering_wheel_heat')]: 'on',
		[car('select', 'seat_heat_driver')]: {
			state: 'High',
			attributes: { options: ['Off', 'Low', 'Medium', 'High'] }
		},
		[car('binary_sensor', 'door_driver')]: 'on',
		[car('binary_sensor', 'trunk')]: 'on',
		[car('lock', 'doors')]: 'unlocked',
		[car('sensor', 'tire_pressure_rl')]: '1.78'
	};
}

const nowIso = new Date(Date.now() - 4 * 60_000).toISOString();
const doneIso = new Date(Date.now() + 205 * 60_000).toISOString();
overrides[car('sensor', 'car_reported_at')] = nowIso;
overrides[car('sensor', 'charge_complete')] = doneIso;

const hass: HomeAssistant = {
	states: carStates(overrides),
	entities: carRegistry(),
	devices: {
		[CAR_DEVICE]: {
			id: CAR_DEVICE,
			name: 'Geely Starray EM-i',
			manufacturer: 'Geely',
			model: 'Starray EM-i'
		}
	},
	language: lang,
	locale: { language: lang },
	callService: async (domain, service, data) => {
		console.log('callService', domain, service, data);
	}
};

const card = document.createElement('geely-connect-card') as HTMLElement & {
	setConfig: (c: GeelyCardConfig) => void;
	hass: HomeAssistant;
};

card.setConfig({
	type: 'custom:geely-connect-card',
	model,
	color,
	language: lang,
	mode,
	theme,
	layout_style: layout,
	unit_system: unitSystem,
	pressure_unit: pressureUnit
});
card.hass = hass;
wrap.appendChild(card);
