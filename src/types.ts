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

import type { CarColorId, CarModelId } from './carColors';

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
	/** Custom side-view car image URL (overrides bundled Starray EM-i render) */
	image?: string;
	/** Custom top-down car image URL (overrides bundled Starray EM-i top view) */
	top_image?: string;
	/** Card display mode: 'full' (default) or 'compact' (mini dashboard card with popup) */
	mode?: 'full' | 'compact';
	/** Optional HA navigation path when tapping the car in compact mode (e.g. '/lovelace/car') */
	tap_path?: string;
	/** Unit system: 'auto' (follow HA, default) | 'metric' | 'imperial' */
	unit_system?: 'auto' | 'metric' | 'imperial';
	/** Optional distance/speed unit override */
	distance_unit?: 'auto' | 'km' | 'mi';
	/** Optional temperature unit override */
	temperature_unit?: 'auto' | 'C' | 'F';
	/** Optional tire pressure unit override */
	pressure_unit?: 'auto' | 'bar' | 'psi' | 'kPa';
	/** Language ('en' default | 'hr' | 'auto' to follow Home Assistant language) */
	language?: 'en' | 'hr' | 'auto';
	/** Show the header bar (default: true) */
	show_header?: boolean;
	/** Show the status chips bar (default: true) */
	show_chips?: boolean;
	/** Show the footer bar (default: true) */
	show_footer?: boolean;
}
