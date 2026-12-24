import type { CarColorId, CarModelId } from './carColors';
import type { CarAction } from './carActions';
import type { LangCode } from './i18n';
import type { CardLayoutId } from './layouts';

export type PanelId = 'climate' | 'body' | 'charging' | 'driving' | 'location' | 'service';

export const ALL_PANELS: readonly PanelId[] = [
	'climate',
	'body',
	'charging',
	'driving',
	'location',
	'service'
] as const;

export interface HassEntity {
	entity_id: string;
	state: string;
	attributes: Record<string, unknown>;
	last_changed?: string;
	last_updated?: string;
	context?: {
		id: string;
		parent_id: string | null;
		user_id: string | null;
	};
}

export type HassEntities = Record<string, HassEntity>;

export interface HassEntityRegistryEntry {
	entity_id: string;
	platform?: string;
	device_id?: string | null;
	translation_key?: string | null;
	area_id?: string | null;
	name?: string | null;
}

export interface HassDeviceRegistryEntry {
	id: string;
	name?: string | null;
	name_by_user?: string | null;
	manufacturer?: string | null;
	model?: string | null;
}

export interface HomeAssistant {
	states: HassEntities;
	entities?: Record<string, HassEntityRegistryEntry>;
	devices?: Record<string, HassDeviceRegistryEntry>;
	config?: {
		unit_system?: {
			length?: string;
			temperature?: string;
			pressure?: string;
			volume?: string;
		};
	};
	themes?: {
		darkMode?: boolean;
	};
	language?: string;
	locale?: {
		language: string;
	};
	callService: (
		domain: string,
		service: string,
		serviceData?: Record<string, unknown>
	) => Promise<unknown>;
	callWS?: <T = unknown>(msg: Record<string, unknown>) => Promise<T>;
}

export interface GeelyCardConfig {
	type: string;
	/** Optional Geely device_id from Home Assistant (auto-detected if omitted) */
	device_id?: string;
	/** Optional entity_id prefix fallback (e.g. "garaza_geely_starray_em_i") */
	entity_prefix?: string;
	/** Custom display name for the vehicle */
	name?: string;
	/** Geely vehicle model (auto-detected from HA device if omitted) */
	model?: CarModelId;
	/** Vehicle exterior color */
	color?: CarColorId;
	/** Card display mode: 'full' (default) or 'compact' (mini dashboard card with popup) */
	mode?: 'full' | 'compact';
	/** Visual layout style: 'classic1' (default), 'classic2' or 'studio' (also accepts legacy 'classic' | 'modern') */
	layout_style?: CardLayoutId | 'classic' | 'modern';
	/** Set true to skip the first-time interactive setup wizard */
	skip_setup?: boolean;
	/** Set when the card is added from the card picker, so its setup opens once */
	setup_id?: string;
	/** Optional HA navigation path when tapping the car in compact mode (e.g. '/lovelace/car') */
	tap_path?: string;
	/** Card theme: 'dark' (default) | 'light' | 'auto' (follows HA darkMode) */
	theme?: 'dark' | 'light' | 'auto';
	/** Unit system: 'auto' (follow HA, default) | 'metric' | 'imperial' */
	unit_system?: 'auto' | 'metric' | 'imperial';
	/** Optional distance/speed unit override */
	distance_unit?: 'auto' | 'km' | 'mi';
	/** Optional temperature unit override */
	temperature_unit?: 'auto' | 'C' | 'F';
	/** Optional tire pressure unit override */
	pressure_unit?: 'auto' | 'bar' | 'psi' | 'kPa';
	/** Language ('en' default | 'hr' | 'de' | 'sl' | 'pl' | 'es' | 'fr' | 'auto') */
	language?: LangCode | 'auto';
	/** Optional weather entity for rain + open windows/sunroof alert (e.g. 'weather.forecast_home') */
	weather_entity?: string;
	/** Optional sensor entity holding a human-readable street address */
	address_entity?: string;
	/** Optional wallbox/meter energy sensor (kWh) — High tariff (VT) when tariff_mode is 'dual' */
	charger_energy_entity?: string;
	/** Optional Low-tariff (NT) energy sensor (kWh) for dual-tariff utility meters */
	charger_energy_entity_low?: string;
	/** Electricity meter tariff mode: 'single' (default) or 'dual' (High/VT & Low/NT) */
	tariff_mode?: 'single' | 'dual';
	/** Electricity price per kWh (High / VT price in dual-tariff mode, e.g. 0.16) */
	electricity_price?: number;
	/** Low-tariff (Night / NT) electricity price per kWh (e.g. 0.08) */
	electricity_price_low?: number;
	/** Low-tariff start time in HH:MM (default: '22:00') */
	low_tariff_start?: string;
	/** Low-tariff end time in HH:MM (default: '08:00') */
	low_tariff_end?: string;
	/** Optional currency symbol for charging cost (default: '€') */
	currency?: string;
	/** Optional list of bento panels to hide */
	hidden_panels?: PanelId[];
	/** Optional custom list/order of quick actions to display */
	quick_actions?: CarAction[];
	/** Custom side-view car image URL (overrides bundled render) */
	image?: string;
	/** Custom top-down car image URL (overrides bundled top view) */
	top_image?: string;
	/** Show the header bar (default: true) */
	show_header?: boolean;
	/** Show the status chips bar (default: true) */
	show_chips?: boolean;
	/** Show the footer bar (default: true) */
	show_footer?: boolean;
}
