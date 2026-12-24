<script lang="ts">
	/**
	 * Geely Connect Lovelace Card — extracted from bastion-ha's CarModal.
	 * Displays energy, charging, climate, doors/windows/tires, driving,
	 * location, and service telemetry with quick actions for geely_connect.
	 */
	import { onMount } from 'svelte';
	import type { GeelyCardConfig, HomeAssistant, PanelId } from '../types';
	import {
		OPENING_NAMES,
		bodyStatus,
		carDeviceId,
		carDeviceName,
		carModel,
		openParts,
		registryFromPrefix,
		type CarKey,
		type CarRegistryEntry,
		type CarSelect,
		type Tire
	} from '../carModel';
	import {
		CAR_ACTIONS,
		CONFIRM_MS,
		carActions,
		climatePresetCall,
		climateTempCall,
		coverCall,
		numberCall,
		refreshCall,
		selectCall,
		timeCall,
		toggleCall,
		type CarAction,
		type ServiceCall
	} from '../carActions';
	import { createTranslator, resolveLang } from '../i18n';
	import { detectCarModel, resolveCarModel } from '../carColors';
	import { computeAlerts } from '../alerts';
	import { computeChargingCost } from '../tariff';
	import {
		convertAltitude,
		convertDistance,
		convertPressure,
		convertSpeed,
		convertTemperature,
		convertVolume,
		pressureDigits,
		resolveUnits
	} from '../units';
	import HaIcon from './HaIcon.svelte';
	import CarImage from './CarImage.svelte';
	import CarTopView from './CarTopView.svelte';
	import MiniMap from './MiniMap.svelte';
	import SetupWizard from './SetupWizard.svelte';
	import {
		activePrefs,
		choose,
		parseSetup,
		seeConfig,
		type SavedSetup,
		type SetupPrefs
	} from '../setupPrefs';
	import StudioView, { type StudioActions, type StudioFormat } from './StudioView.svelte';
	import Self from './GeelyCard.svelte';
	import { resolveLayout, type CardLayoutId } from '../layouts';

	let {
		hass,
		config,
		onMoreInfo,
		editing = false,
		preview = false
	}: {
		hass: HomeAssistant | undefined;
		config: GeelyCardConfig;
		onMoreInfo?: (entityId: string) => void;
		/** Home Assistant is editing the dashboard, so `config` may yet be cancelled */
		editing?: boolean;
		/** A still miniature inside the Setup Wizard: shows `config` as given, without saved setup */
		preview?: boolean;
	} = $props();

	/* First-time & on-demand Setup Wizard preferences (persisted in localStorage) */
	let saved = $state.raw<SavedSetup | undefined>();
	let localPrefs = $derived<SetupPrefs>(saved && config ? activePrefs(saved, config) : {});
	let setupOpen = $state(false);
	let setupLoaded = $state(false);

	let storageKey = $derived(`geely-card-setup:${config?.device_id || config?.entity_prefix || 'default'}`);

	$effect(() => {
		const key = storageKey;
		if (preview) return;
		if (typeof localStorage === 'undefined') {
			setupLoaded = true;
			return;
		}
		try {
			const stored = parseSetup(localStorage.getItem(key));
			if (stored) {
				const next = seeConfig(stored, config);
				saved = next;
				if (next !== stored && !editing) localStorage.setItem(key, JSON.stringify(next));
			} else {
				saved = undefined;
				if (!config?.skip_setup && !config?.layout_style && config?.mode !== 'compact') {
					setupOpen = true;
				}
			}
		} catch {
			/* ignore storage errors */
		}
		setupLoaded = true;
	});

	/** Keeps what was chosen on the card itself: the whole setup, or a single setting */
	function saveSetupPrefs(prefs: SetupPrefs) {
		setupOpen = false;
		let stored = saved;
		try {
			stored = parseSetup(localStorage.getItem(storageKey)) ?? saved;
		} catch {
			/* ignore storage errors */
		}
		saved = choose(stored, config, prefs);
		try {
			localStorage.setItem(storageKey, JSON.stringify(saved));
		} catch {
			/* ignore storage errors */
		}
	}

	function dismissSetup() {
		if (saved) setupOpen = false;
		else saveSetupPrefs({});
	}

	let eff = $derived<GeelyCardConfig>({
		...config,
		...localPrefs
	} as GeelyCardConfig);

	let langCode = $derived(
		resolveLang(
			eff?.language === 'auto'
				? hass?.locale?.language || hass?.language
				: (eff?.language ?? 'en')
		)
	);
	let t = $derived(createTranslator(langCode));

	let resolved = $derived.by(() => {
		const states = hass?.states;
		const haEntities = hass?.entities as Record<string, CarRegistryEntry> | undefined;

		if (config?.entity_prefix) {
			const synthetic = registryFromPrefix(states, config.entity_prefix);
			const prefixId = config.entity_prefix.replace(/_+$/, '');
			return {
				registry: synthetic,
				deviceId: prefixId,
				deviceName: config.name || 'Geely'
			};
		}

		const id = carDeviceId(haEntities, config?.device_id);
		if (!id) {
			return { registry: haEntities, deviceId: undefined, deviceName: config?.name };
		}

		const dev = hass?.devices?.[id];
		const devName = config?.name || carDeviceName(dev);
		return {
			registry: haEntities,
			deviceId: id,
			deviceName: devName,
			deviceModel: dev?.model || devName
		};
	});

	let carModelId = $derived(
		eff?.model
			? resolveCarModel(eff.model).id
			: detectCarModel(resolved.deviceModel || eff?.name)
	);

	let car = $derived(
		resolved.deviceId
			? carModel(hass?.states, resolved.registry, resolved.deviceId, resolved.deviceName)
			: undefined
	);
	let actions = $derived(car ? carActions(car) : {});
	let locked = $derived(car?.driving ?? false);
	let hasEntities = $derived(car ? Object.keys(car.ids).length > 0 : false);

	let units = $derived(resolveUnits(eff ?? {}, hass));

	const entityUnit = (key: CarKey): string | undefined => {
		const id = car?.ids[key];
		const u = id ? hass?.states?.[id]?.attributes?.unit_of_measurement : undefined;
		return typeof u === 'string' ? u : undefined;
	};

	const fmtDist = (value: number | undefined, key: CarKey, digits = 0) =>
		fmt(convertDistance(value, units.distance, entityUnit(key)), digits);
	const fmtSpeed = (value: number | undefined, key: CarKey) =>
		fmt(convertSpeed(value, units.speed, entityUnit(key)), 0);
	const fmtTemp = (value: number | undefined, key: CarKey, digits = 0) =>
		fmt(convertTemperature(value, units.temperature, entityUnit(key)), digits);
	const fmtPress = (value: number | undefined, key: CarKey) =>
		fmt(convertPressure(value, units.pressure, entityUnit(key)), pressureDigits(units.pressure));
	const fmtAlt = (value: number | undefined) =>
		fmt(convertAltitude(value, units.altitude, entityUnit('altitude')), 0);
	const fmtVol = (value: number | undefined) =>
		fmt(convertVolume(value, units.volume, entityUnit('fuel_level')), 1);

	let isCompact = $derived(config?.mode === 'compact');
	let popupOpen = $state(false);

	function openFullView() {
		if (config?.tap_path) {
			window.history.pushState(null, '', config.tap_path);
			window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
			return;
		}
		popupOpen = true;
	}

	function handleKeydown(e: KeyboardEvent) {
		if (popupOpen && e.key === 'Escape') {
			popupOpen = false;
		}
	}

	const COMPACT_ACTION_ORDER: CarAction[] = ['lock', 'climate', 'defrost', 'charging', 'seat', 'trunk', 'ventilate', 'find'];
	let configuredActions = $derived<readonly CarAction[]>(
		config?.quick_actions && config.quick_actions.length > 0 ? config.quick_actions : CAR_ACTIONS
	);
	let compactActions = $derived(
		(config?.quick_actions && config.quick_actions.length > 0
			? config.quick_actions
			: COMPACT_ACTION_ORDER
		)
			.filter((key) => Boolean(actions[key]))
			.slice(0, 4)
	);

	let hiddenPanelSet = $derived(new Set<PanelId>(eff?.hidden_panels ?? []));
	const showPanel = (id: PanelId) => !hiddenPanelSet.has(id);

	let isLightTheme = $derived.by(() => {
		if (eff?.theme === 'light') return true;
		if (eff?.theme === 'auto') {
			if (typeof hass?.themes?.darkMode === 'boolean') return !hass.themes.darkMode;
			if (typeof window !== 'undefined') {
				return window.matchMedia?.('(prefers-color-scheme: light)').matches ?? false;
			}
		}
		return false;
	});

	let activeLayout = $derived(resolveLayout(eff?.layout_style));
	let isModern = $derived(activeLayout.id === 'classic2');
	let isStudio = $derived(activeLayout.id === 'studio');

	let climateGlow = $derived.by(() => {
		if (!car?.climateOn) return 'transparent';
		const tC = car.targetTemp ?? 22;
		if (tC <= 19.5) return 'rgba(56, 189, 248, 0.28)';
		if (tC >= 22.0) return 'rgba(249, 115, 22, 0.28)';
		return 'rgba(52, 211, 153, 0.24)';
	});

	/* 24h Battery Sparkline from HA Recorder (Modern style) */
	let batteryHistory = $state<number[]>([]);
	let lastHistoryEntity = '';
	$effect(() => {
		const entityId = car?.ids.battery;
		if (!isModern || !entityId || !hass?.callWS) return;
		if (entityId === lastHistoryEntity && batteryHistory.length > 0) return;
		lastHistoryEntity = entityId;
		const start = new Date(Date.now() - 24 * 3600_000).toISOString();
		hass
			.callWS<Record<string, Array<{ s?: string; state?: string }>>>({
				type: 'history/history_during_period',
				start_time: start,
				entity_ids: [entityId],
				minimal_response: true,
				no_attributes: true
			})
			.then((res) => {
				const rawList = res?.[entityId] ?? [];
				const nums = rawList
					.map((pt) => Number(pt.s ?? pt.state))
					.filter((v) => Number.isFinite(v) && v >= 0 && v <= 100);
				if (nums.length >= 2) {
					const step = Math.max(1, Math.floor(nums.length / 24));
					const sampled = nums.filter((_, i) => i % step === 0);
					if (sampled[sampled.length - 1] !== nums[nums.length - 1]) {
						sampled.push(nums[nums.length - 1]);
					}
					batteryHistory = sampled;
				}
			})
			.catch(() => {
				/* recorder unavailable — sparkline simply stays hidden */
			});
	});

	let sparklineSvg = $derived.by(() => {
		if (batteryHistory.length < 2) return undefined;
		const w = 260;
		const h = 48;
		const pad = 5;
		const min = Math.max(0, Math.min(...batteryHistory) - 4);
		const max = Math.min(100, Math.max(...batteryHistory) + 4);
		const span = Math.max(10, max - min);
		const pts = batteryHistory.map((v, i) => {
			const x = (i / (batteryHistory.length - 1)) * w;
			const y = h - pad - ((v - min) / span) * (h - pad * 2);
			return [Number(x.toFixed(1)), Number(y.toFixed(1))] as const;
		});
		const line = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ');
		const area = `${line} L${w},${h} L0,${h} Z`;
		const last = pts[pts.length - 1];
		return {
			line,
			area,
			lastX: last[0],
			lastY: last[1],
			firstVal: batteryHistory[0],
			lastVal: batteryHistory[batteryHistory.length - 1]
		};
	});

	let weatherState = $derived(
		config?.weather_entity ? hass?.states?.[config.weather_entity]?.state : undefined
	);
	let alerts = $derived(car ? computeAlerts(car, weatherState) : []);

	let addressText = $derived.by(() => {
		const entityId = config?.address_entity;
		if (!entityId) return undefined;
		const st = hass?.states?.[entityId]?.state;
		if (!st || st === 'unknown' || st === 'unavailable') return undefined;
		return st;
	});

	let navigateUrl = $derived(
		car?.lat !== undefined && car?.lon !== undefined
			? `https://www.google.com/maps/dir/?api=1&destination=${car.lat},${car.lon}`
			: undefined
	);

	let now = $state(Date.now());
	onMount(() => {
		const tick = setInterval(() => (now = Date.now()), 30_000);
		return () => clearInterval(tick);
	});

	let chargingCost = $derived.by(() => {
		const readNum = (entityId: string | undefined): number | undefined => {
			if (!entityId) return undefined;
			const val = Number(hass?.states?.[entityId]?.state);
			return Number.isFinite(val) ? val : undefined;
		};
		return computeChargingCost({
			tariffMode: eff?.tariff_mode === 'dual' ? 'dual' : 'single',
			nowMs: now,
			priceHigh: eff?.electricity_price,
			priceLow: eff?.electricity_price_low,
			lowStart: eff?.low_tariff_start,
			lowEnd: eff?.low_tariff_end,
			currency: eff?.currency || '€',
			meterHighKwh: readNum(eff?.charger_energy_entity),
			meterLowKwh: readNum(eff?.charger_energy_entity_low),
			chargePowerKw: car?.charging ? car.chargePower : undefined,
			timeToFullMin: car?.charging ? car.timeToFull : undefined
		});
	});

	const fmtMoney = (val: number, currency: string) =>
		`${new Intl.NumberFormat(langCode, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(val)} ${currency}`;

	/* formatting */
	const fmt = (value: number | undefined, digits = 0) =>
		value === undefined
			? ''
			: new Intl.NumberFormat(langCode, { maximumFractionDigits: digits }).format(value);

	const clock = (ms: number | undefined) =>
		ms === undefined
			? ''
			: new Date(ms).toLocaleTimeString(langCode, { hour: '2-digit', minute: '2-digit' });

	const duration = (minutes: number | undefined) => {
		if (minutes === undefined) return '';
		const h = Math.floor(minutes / 60);
		const m = Math.round(minutes % 60);
		return h ? `${h} h ${m} min` : `${m} min`;
	};

	const ago = (ms: number | undefined) => {
		if (ms === undefined) return '';
		const minutes = Math.round((ms - now) / 60_000);
		const rtf = new Intl.RelativeTimeFormat(langCode, { numeric: 'auto', style: 'short' });
		if (Math.abs(minutes) < 60) return rtf.format(minutes, 'minute');
		if (Math.abs(minutes) < 48 * 60) return rtf.format(Math.round(minutes / 60), 'hour');
		return rtf.format(Math.round(minutes / 1440), 'day');
	};

	let doneAt = $derived(
		car
			? (car.chargeDoneAt ??
					(car.timeToFull !== undefined ? now + car.timeToFull * 60_000 : undefined))
			: undefined
	);

	const ZONES: Record<string, string> = { home: 'car_home', not_home: 'car_away' };
	let zoneName = $derived(
		car?.zone === undefined ? undefined : ZONES[car.zone] ? t(ZONES[car.zone]) : car.zone
	);

	let openText = $derived(
		car ? car.openings.map((key) => t(OPENING_NAMES[key])).join(', ') : ''
	);
	let body = $derived(car ? bodyStatus(car, t) : { level: 'ok' as const, text: '' });
	let parts = $derived(car ? openParts(car) : []);

	const BODY_ICONS = {
		ok: 'mdi:check-circle',
		warn: 'mdi:lock-open-variant',
		bad: 'mdi:alert-circle'
	};

	let heroGlow = $derived.by(() => {
		if (!car) return 'rgba(76, 201, 255, 0.16)';
		if (car.charging) return 'rgba(76, 201, 255, 0.26)';
		if (car.switches.defrost || car.climateOn) return 'rgba(255, 126, 71, 0.22)';
		if (!car.allClosed) return 'rgba(255, 107, 107, 0.22)';
		return 'rgba(91, 224, 157, 0.16)';
	});

	/* service calls + error toast */
	let busy = $state<Record<string, boolean>>({});
	let errorToast = $state<string | undefined>();
	let errorTimer: ReturnType<typeof setTimeout> | undefined;

	function showError(msg: string) {
		errorToast = msg;
		clearTimeout(errorTimer);
		errorTimer = setTimeout(() => (errorToast = undefined), 4500);
	}

	/** Resolves to whether Home Assistant took the call */
	async function run(id: string, call: ServiceCall | undefined): Promise<boolean> {
		if (!call || !hass || busy[id]) return false;
		busy[id] = true;
		try {
			await hass.callService(call.domain, call.service, call.data);
			return true;
		} catch (error: unknown) {
			const err = error as { message?: string; code?: string };
			showError(`${t('car_failed')}: ${err?.message ?? err?.code ?? String(error)}`);
			return false;
		} finally {
			busy[id] = false;
		}
	}

	/* thermostat target temperature */
	let localTargetTemp = $state<number | undefined>(undefined);
	$effect(() => {
		if (car?.targetTemp !== undefined) localTargetTemp = car.targetTemp;
	});
	let displayTargetTemp = $derived(localTargetTemp ?? car?.targetTemp ?? 21.5);
	let tempMin = $derived(car?.minTemp ?? 16);
	let tempMax = $derived(car?.maxTemp ?? 30);
	let tempStep = $derived(car?.tempStep ?? 0.5);

	function stepTemp(direction: -1 | 1) {
		if (locked || !car?.ids.climate) return;
		const next = Math.min(
			tempMax,
			Math.max(tempMin, Number((displayTargetTemp + direction * tempStep).toFixed(1)))
		);
		localTargetTemp = next;
		void run('climate-temp', climateTempCall(car.ids.climate, next));
	}

	function setTargetTemp(value: number, commit: boolean) {
		if (locked || !car?.ids.climate || !Number.isFinite(value)) return;
		localTargetTemp = value;
		if (commit) void run('climate-temp', climateTempCall(car.ids.climate, value));
	}

	/* two-tap confirmation for unlocking/opening */
	let pending = $state<CarAction | undefined>();
	let pendingTimer: ReturnType<typeof setTimeout> | undefined;

	async function tapAction(key: CarAction): Promise<boolean> {
		const action = actions[key];
		if (!action || locked) return false;
		if (action.confirm && pending !== key) {
			pending = key;
			clearTimeout(pendingTimer);
			pendingTimer = setTimeout(() => (pending = undefined), CONFIRM_MS);
			return false;
		}
		pending = undefined;
		clearTimeout(pendingTimer);
		return run(key, action.call);
	}

	const ACTION_LOOK: Record<CarAction, { icon: string; label: string; heat?: boolean }> = {
		lock: { icon: 'mdi:lock-open-variant-outline', label: 'car_unlock' },
		climate: { icon: 'mdi:fan', label: 'car_climate_action' },
		defrost: { icon: 'mdi:car-defrost-front', label: 'car_defrost_action', heat: true },
		seat: { icon: 'mdi:car-seat-heater', label: 'car_seat_action', heat: true },
		ventilate: { icon: 'mdi:window-shutter-open', label: 'car_ventilate_action' },
		trunk: { icon: 'mdi:car-back', label: 'car_trunk_action' },
		frunk: { icon: 'mdi:car-hood', label: 'car_frunk_action' },
		find: { icon: 'mdi:car-search-outline', label: 'car_find_action' },
		charging: { icon: 'mdi:ev-station', label: 'car_charging_action' }
	};

	const actionLook = (key: CarAction) =>
		key === 'lock' && car?.locked === false
			? { icon: 'mdi:lock-outline', label: 'car_lock', heat: false }
			: ACTION_LOOK[key];

	const toggle = (key: CarKey) =>
		run(key, car?.ids[key] && !locked ? toggleCall(car.ids[key]!) : undefined);

	const seatLabel = (index: number) => (index === 0 ? t('car_off') : String(index));
	function setSeat(seat: CarSelect | undefined, option: string) {
		if (locked || !seat || seat.value === option) return;
		void run(`seat-${seat.entity_id}`, selectCall(seat.entity_id, option));
	}

	function setCover(key: 'all_windows' | 'sunroof' | 'sunshade', openState: boolean) {
		const entity_id = car?.ids[key];
		if (locked || !entity_id) return;
		void run(`cover-${key}`, coverCall(entity_id, openState));
	}

	function setScheduleTime(
		key: 'scheduled_charging_start' | 'scheduled_charging_end',
		value: string
	) {
		const entity_id = car?.ids[key];
		if (locked || !entity_id || !value) return;
		void run(`time-${key}`, timeCall(entity_id, value));
	}

	function setClimatePreset(preset: string) {
		const entity_id = car?.ids.climate;
		if (locked || !entity_id) return;
		const target =
			car?.climatePreset === preset && car.climatePresets.includes('none') ? 'none' : preset;
		void run(`preset-${preset}`, climatePresetCall(entity_id, target));
	}

	function presetLabel(preset: string): string {
		const norm = preset.toLowerCase().replace(/[\s-]+/g, '_');
		if (norm.includes('rapid_warm') || norm.includes('quick_heat')) return t('car_preset_rapid_warming');
		if (norm.includes('rapid_cool') || norm.includes('quick_cool')) return t('car_preset_rapid_cooling');
		if (norm === 'none' || norm === 'normal') return t('car_preset_none');
		return preset;
	}

	function presetTone(preset: string): 'heat' | 'cool' | 'neutral' {
		const norm = preset.toLowerCase();
		if (norm.includes('warm') || norm.includes('heat')) return 'heat';
		if (norm.includes('cool')) return 'cool';
		return 'neutral';
	}

	let draftChargeLimit = $state<number | undefined>();
	let draftDischargeLimit = $state<number | undefined>();

	function commitNumberLimit(kind: 'charge' | 'discharge', entity_id: string | undefined, value: number) {
		if (kind === 'charge') draftChargeLimit = undefined;
		else draftDischargeLimit = undefined;
		if (locked || !entity_id || !Number.isFinite(value)) return;
		void run(`num-${kind}`, numberCall(entity_id, value));
	}

	const TIRE_NAMES: Record<Tire['position'], string> = {
		fl: 'car_tire_fl',
		fr: 'car_tire_fr',
		rl: 'car_tire_rl',
		rr: 'car_tire_rr'
	};
	const tire = (position: Tire['position']) => car?.tires.find((x) => x.position === position);

	let connectionText = $derived.by(() => {
		if (!car) return undefined;
		if (car.charging) return `${t('car_charging_now')} (${car.dc ? 'DC' : 'AC'})`;
		if (car.plugged) return t('car_plugged');
		return car.chargeConnection === undefined ? undefined : t('car_unplugged');
	});

	let scheduledTripText = $derived.by(() => {
		if (!car) return undefined;
		if (car.scheduledTripWeekly === undefined && car.scheduledTripOneOff === undefined)
			return undefined;
		const active: string[] = [];
		if (car.scheduledTripWeekly) active.push(t('car_scheduled_trip_weekly'));
		if (car.scheduledTripOneOff) active.push(t('car_scheduled_trip_one_off'));
		return active.length ? active.join(' · ') : t('car_inactive');
	});

	let hvTelemetryText = $derived.by(() => {
		if (!car) return undefined;
		const partsList: string[] = [];
		if (car.packPower !== undefined) partsList.push(`${fmt(car.packPower, 1)} kW`);
		if (car.dc && (car.dcChargeVoltage || car.dcChargeCurrent)) {
			const dcBits = [
				car.dcChargeVoltage ? `${fmt(car.dcChargeVoltage)} V` : '',
				car.dcChargeCurrent ? `${fmt(car.dcChargeCurrent, 1)} A` : ''
			].filter(Boolean);
			if (dcBits.length) partsList.push(`${dcBits.join(' / ')} DC`);
		} else if (car.dischargeVoltage || car.dischargeCurrent) {
			const disBits = [
				car.dischargeVoltage ? `${fmt(car.dischargeVoltage)} V` : '',
				car.dischargeCurrent ? `${fmt(car.dischargeCurrent, 1)} A` : ''
			].filter(Boolean);
			if (disBits.length) partsList.push(disBits.join(' / '));
		} else if (car.chargeVoltage !== undefined) {
			partsList.push(`${fmt(car.chargeVoltage)} V AC`);
		}
		return partsList.length ? partsList.join(' · ') : undefined;
	});

	let split = $derived.by(() => {
		if (!car) return undefined;
		const battery = car.kmOnBattery ?? 0;
		const fuel = car.kmOnFuel ?? 0;
		const total = battery + fuel;
		return total > 0 ? { battery, fuel, share: (battery / total) * 100 } : undefined;
	});

	let hasSeats = $derived(
		Boolean(
			car &&
				(car.seatHeatDriver ||
					car.seatHeatPassenger ||
					car.seatVentDriver ||
					car.seatVentPassenger)
		)
	);

	let avgConsumptionText = $derived(
		car
			? [
					car.averageConsumption !== undefined ? `${fmt(car.averageConsumption, 1)} kWh` : '',
					car.fuelConsumption !== undefined ? `${fmt(car.fuelConsumption, 1)} L` : ''
				]
					.filter(Boolean)
					.join(' · ')
			: ''
	);

	let avgSpeedEffText = $derived(
		car
			? [
					car.averageSpeed !== undefined
						? `${fmtSpeed(car.averageSpeed, 'average_speed')} ${units.speed}`
						: '',
					car.tripInProgress
						? t('car_trip_in_progress')
						: car.efficiency !== undefined && car.efficiency > 0
							? `${fmt(car.efficiency, 1)}`
							: ''
				]
					.filter(Boolean)
					.join(' · ')
			: ''
	);

	const openMoreInfo = (key: CarKey) => {
		const entityId = car?.ids[key];
		if (entityId) onMoreInfo?.(entityId);
	};

	/* what the Studio layout draws with: the same formats and calls as the panels here */
	const studioFormat: StudioFormat = {
		num: fmt,
		dist: fmtDist,
		speed: fmtSpeed,
		temp: fmtTemp,
		press: fmtPress,
		alt: fmtAlt,
		vol: fmtVol,
		money: fmtMoney,
		clock,
		duration,
		ago
	};
	const studioActions: StudioActions = {
		tap: tapAction,
		toggle,
		seat: setSeat,
		cover: setCover,
		time: setScheduleTime,
		preset: setClimatePreset,
		presetLabel,
		target: setTargetTemp,
		limit: commitNumberLimit,
		refresh: async () => (car ? run('refresh', refreshCall(car)) : false),
		moreInfo: openMoreInfo,
		setup: () => (setupOpen = true),
		look: saveSetupPrefs
	};

	let showHeader = $derived(eff?.show_header !== false);
	let showChips = $derived(eff?.show_chips !== false);
	let showFooter = $derived(eff?.show_footer !== false);
</script>

{#snippet toggleRow(label: string, key: CarKey, value: boolean | undefined, heat = false)}
	{#if car?.ids[key] && value !== undefined}
		<div class="kv">
			<span class="k">{label}</span>
			<button
				class="toggle"
				class:on={value}
				class:heat
				class:busy={busy[key]}
				role="switch"
				aria-checked={value}
				aria-label={label}
				disabled={locked}
				onclick={() => toggle(key)}
			></button>
		</div>
	{/if}
{/snippet}

{#snippet seatMini(seat: CarSelect | undefined, kind: 'heat' | 'vent', label: string)}
	{#if seat}
		<div class="seat-ctrl {kind}">
			<HaIcon icon={kind === 'heat' ? 'mdi:car-seat-heater' : 'mdi:fan'} size="0.85rem" />
			<span class="seg-mini" role="radiogroup" aria-label={label}>
				{#each seat.options as option, index (option)}
					<button
						role="radio"
						aria-checked={seat.value === option}
						class:sel={seat.value === option}
						class:lvl={index > 0}
						class:busy={busy[`seat-${seat.entity_id}`]}
						disabled={locked}
						onclick={() => setSeat(seat, option)}>{seatLabel(index)}</button
					>
				{/each}
			</span>
		</div>
	{/if}
{/snippet}

{#snippet coverRow(
	label: string,
	key: 'all_windows' | 'sunroof' | 'sunshade',
	state: string | undefined
)}
	{#if car?.ids[key] && state !== undefined}
		{@const isOpenState = state !== 'closed'}
		<div class="kv">
			<button class="k-link" onclick={() => openMoreInfo(key)}>{label}</button>
			<div class="cover-ctrl" class:busy={busy[`cover-${key}`]}>
				<button class:sel={!isOpenState} disabled={locked} onclick={() => setCover(key, false)}>
					{t('car_action_close')}
				</button>
				<button
					class:sel={isOpenState}
					class:open={isOpenState}
					disabled={locked}
					onclick={() => setCover(key, true)}
				>
					{t('car_action_open')}
				</button>
			</div>
		</div>
	{/if}
{/snippet}

{#snippet row(
	label: string,
	value: string | undefined,
	onclick?: () => void,
	tone?: 'ev' | 'ok' | 'warn' | 'dim'
)}
	{#if value}
		<div class="kv text">
			<span class="k">{label}</span>
			{#if onclick}
				<button class="link v {tone ?? ''}" {onclick}>{value}</button>
			{:else}
				<span class="v {tone ?? ''}">{value}</span>
			{/if}
		</div>
	{/if}
{/snippet}

{#snippet tirePill(position: Tire['position'])}
	{@const tp = tire(position)}
	{#if tp}
		{@const tireKey = `tire_pressure_${position}` as CarKey}
		<button
			type="button"
			class="tire-pill"
			class:warn={tp.level === 'low'}
			class:bad={tp.level === 'flat'}
			onclick={() => openMoreInfo(tireKey)}
		>
			<div class="p">
				{fmtPress(tp.pressure, tireKey)}
				<span class="u">{units.pressure}</span>
			</div>
			<div class="meta">
				{t(TIRE_NAMES[position])}{tp.temperature !== undefined
					? ` · ${fmtTemp(tp.temperature, `tire_temperature_${position}` as CarKey)} ${units.temperature}`
					: ''}
			</div>
		</button>
	{:else}
		<div class="tire-pill empty"></div>
	{/if}
{/snippet}

<svelte:window onkeydown={handleKeydown} />

{#snippet studio(inModal = false)}
	{#if car}
		<StudioView
			{car}
			config={eff}
			model={carModelId}
			lang={langCode}
			{t}
			{units}
			night={!isLightTheme}
			{locked}
			{actions}
			actionOrder={configuredActions}
			actionLabel={(key) => t(actionLook(key).label)}
			{pending}
			{busy}
			{alerts}
			error={errorToast}
			targetTemp={displayTargetTemp}
			tempRange={{ min: tempMin, max: tempMax, step: tempStep }}
			cost={chargingCost}
			{doneAt}
			{zoneName}
			address={addressText}
			{navigateUrl}
			{split}
			scheduledTrip={scheduledTripText}
			packText={hvTelemetryText}
			fmt={studioFormat}
			act={inModal ? { ...studioActions, close: () => (popupOpen = false) } : studioActions}
			showHeader={showHeader || inModal}
			showStatus={showChips}
			{preview}
		/>
	{/if}
{/snippet}

{#snippet fullDashboard(inModal = false)}
	{#if car}
		{#if errorToast}
			<div class="error-toast" role="alert">
				<HaIcon icon="mdi:alert-circle" size="1rem" />
				<span>{errorToast}</span>
			</div>
		{/if}

		{#if showHeader || inModal}
			<div class="head">
				<div class="car-emblem">
					<HaIcon icon="mdi:car-electric-outline" size="1.35rem" />
				</div>
				<div class="names">
					<h1>{car.name}</h1>
					<div class="sub">
						<span class="live-dot" class:offline={car.connected === false}></span>
						<span>
							{[
								car.connected === false ? t('car_offline') : '',
								car.reportedAt !== undefined
									? `${t('car_reported')} ${ago(car.reportedAt)}`
									: '',
								car.totalKm !== undefined
									? `${t('car_total')} ${fmtDist(car.totalKm, 'total_mileage')} ${units.distance}`
									: ''
							]
								.filter(Boolean)
								.join(' · ')}
						</span>
					</div>
				</div>
				<button
					type="button"
					class="iconbtn"
					onclick={() => (setupOpen = true)}
					aria-label="Dashboard Setup"
					title="Dashboard Setup & Layout"
				>
					<HaIcon icon="mdi:tune-variant" size="1.05rem" />
				</button>
				{#if car.ids.refresh_data}
					<button
						class="iconbtn"
						class:spin={busy.refresh}
						onclick={() => run('refresh', refreshCall(car))}
						aria-label={t('car_refresh')}
						title={t('car_refresh')}
					>
						<HaIcon icon="mdi:refresh" size="1.1rem" />
					</button>
				{/if}
				{#if inModal}
					<button
						class="iconbtn"
						onclick={() => (popupOpen = false)}
						aria-label={t('car_close')}
						title={t('car_close')}
					>
						<HaIcon icon="mdi:close" size="1.15rem" />
					</button>
				{/if}
			</div>
		{/if}

		{#if showChips}
			<div class="chips">
				{#if car.locked !== undefined}
					<span class="chip" class:ok={car.allLocked} class:warn={!car.allLocked}>
						<HaIcon icon={car.allLocked ? 'mdi:lock' : 'mdi:lock-open-variant'} size="0.85rem" />
						{car.allLocked ? t('car_locked') : t('car_unlocked')}
					</span>
				{/if}
				<span
					class="chip"
					class:ok={car.allClosed}
					class:bad={!car.allClosed}
					title={car.allClosed ? undefined : openText}
				>
					<HaIcon icon="mdi:car-door" size="0.85rem" />
					<span class="cut"
						>{car.allClosed ? t('car_all_closed') : `${t('car_open')}: ${openText}`}</span
					>
				</span>
				{#if car.plugged}
					<span class="chip ev">
						<HaIcon icon="mdi:ev-plug-type2" size="0.85rem" />
						{car.charging ? t('car_charging_now') : t('car_plugged')}
					</span>
				{/if}
				{#if zoneName}
					<span class="chip">
						<HaIcon icon={car.zone === 'home' ? 'mdi:home' : 'mdi:road-variant'} size="0.85rem" />
						{zoneName}
					</span>
				{/if}
				{#if car.parkBrake}
					<span class="chip">
						<HaIcon icon="mdi:car-brake-parking" size="0.85rem" />{t('car_park_brake')}
					</span>
				{/if}
				{#if car.outside !== undefined}
					<span class="chip">
						<HaIcon icon="mdi:thermometer" size="0.85rem" />{t('car_outside')}
						{fmtTemp(car.outside, 'exterior_temperature')} {units.temperature}
					</span>
				{/if}
				{#if car.lowTire !== 'ok'}
					<span
						class="chip"
						class:warn={car.lowTire === 'low'}
						class:bad={car.lowTire === 'flat'}
					>
						<HaIcon icon="mdi:car-tire-alert" size="0.85rem" />{t('car_low_tire')}
					</span>
				{/if}
				{#if car.connected === false}
					<span class="chip warn">
						<HaIcon icon="mdi:cloud-off-outline" size="0.85rem" />{t('car_offline')}
					</span>
				{/if}
			</div>
		{/if}

		{#if alerts.length > 0}
			<div class="alerts-bar">
				{#each alerts as alert (alert.id)}
					<div class="alert-banner {alert.level}" role="status">
						<HaIcon icon={alert.icon} size="0.95rem" />
						<span>{t(alert.messageKey)}</span>
					</div>
				{/each}
			</div>
		{/if}

		<div class="layout">
			<!-- LEFT COLUMN -->
			<div class="left">
				<div class="hero-stage" style:--hero-glow={heroGlow}>
					{#if car.driving}
						<div class="hero-badge-tl">
							<HaIcon icon="mdi:steering" size="0.85rem" style="color: var(--car-warn)" />
							<span>
								{t('car_driving')}{car.speed !== undefined
									? ` · ${fmtSpeed(car.speed, 'speed')} ${units.speed}`
									: ''}
							</span>
						</div>
					{:else if car.locked !== undefined || zoneName}
						<div class="hero-badge-tl">
							<HaIcon
								icon={car.allLocked ? 'mdi:lock' : 'mdi:lock-open-variant'}
								size="0.85rem"
								style="color: {car.allLocked ? 'var(--car-ok)' : 'var(--car-warn)'}"
							/>
							<span>
								{[
									car.locked !== undefined
										? car.allLocked
											? t('car_locked')
											: t('car_unlocked')
										: '',
									zoneName ?? ''
								]
									.filter(Boolean)
									.join(' · ')}
							</span>
						</div>
					{/if}

					{#if car.plugged}
						<div class="plug-beacon">
							<HaIcon icon="mdi:ev-plug-type2" size="0.85rem" />
							<span>
								{car.charging && car.chargePower !== undefined
									? `${fmt(car.chargePower, 2)} kW ${car.dc ? 'DC' : 'AC'}`
									: t('car_plugged')}
							</span>
						</div>
					{/if}

					<div class="carwrap">
						<CarImage
							src={config?.image}
							model={carModelId}
							color={eff?.color}
							charging={false}
							alt={car.name}
						/>
					</div>
				</div>

				<!-- ENERGY CARD -->
				<div class="energy-card">
					{#if car.totalRange !== undefined}
						<div class="range-header">
							<div>
								<div class="range-label">{t('car_total_range')}</div>
								<div class="range-value">
									<span class="num">{fmtDist(car.totalRange, 'combined_range')}</span>
									<span class="unit">{units.distance}</span>
								</div>
							</div>
							{#if car.electricRange !== undefined || car.fuelRange !== undefined || car.fullChargeRange !== undefined}
								<div class="range-split-mini">
									{#if car.electricRange !== undefined || car.fuelRange !== undefined}
										<div class="split-inline">
											{#if car.electricRange !== undefined}
												<HaIcon
													icon="mdi:lightning-bolt"
													size="0.8rem"
													style="color: var(--car-ev)"
												/>
												<strong>{fmtDist(car.electricRange, 'electric_range')} {units.distance}</strong>
											{/if}
											{#if car.electricRange !== undefined && car.fuelRange !== undefined}
												<span> · </span>
											{/if}
											{#if car.fuelRange !== undefined}
												<HaIcon
													icon="mdi:gas-station"
													size="0.8rem"
													style="color: var(--car-fuel)"
												/>
												<strong>{fmtDist(car.fuelRange, 'fuel_range')} {units.distance}</strong>
											{/if}
										</div>
									{/if}
									{#if car.fullChargeRange !== undefined}
										<div>
											{t('car_full_range')}
											<strong>
												{fmtDist(car.fullChargeRange, 'range_at_full_charge')} {units.distance}
											</strong>
										</div>
									{/if}
								</div>
							{/if}
						</div>
					{/if}

					{#if car.battery !== undefined}
						<div class="gauge">
							<div class="gauge-icon ev">
								<HaIcon icon="mdi:battery-charging-50" size="0.95rem" />
							</div>
							<div>
								<div class="gauge-top">
									<span>{t('car_battery')} <b>{fmt(car.battery)} %</b></span>
									{#if car.electricRange !== undefined}
										<span>
											{fmtDist(car.electricRange, 'electric_range')} {units.distance} {t('car_electric')}
										</span>
									{/if}
								</div>
								<div class="bar">
									<i class="ev" class:charging={car.charging} style:width="{Math.min(100, car.battery)}%"></i>
								</div>
							</div>
						</div>
					{/if}

					{#if car.fuelPercent !== undefined || car.fuelLiters !== undefined}
						<div class="gauge">
							<div class="gauge-icon fuel">
								<HaIcon icon="mdi:gas-station" size="0.95rem" />
							</div>
							<div>
								<div class="gauge-top">
									<span>
										{t('car_fuel')}
										{#if car.fuelPercent !== undefined}<b>{fmt(car.fuelPercent)} %</b>{/if}
										{#if car.fuelLiters !== undefined}· {fmtVol(car.fuelLiters)} {units.volume}{/if}
									</span>
									{#if car.fuelRange !== undefined}
										<span>{fmtDist(car.fuelRange, 'fuel_range')} {units.distance}</span>
									{/if}
								</div>
								{#if car.fuelPercent !== undefined}
									<div class="bar">
										<i class="fuel" style:width="{Math.min(100, car.fuelPercent)}%"></i>
									</div>
								{/if}
							</div>
						</div>
					{/if}

					{#if car.plugged}
						<div class="charge-banner">
							<HaIcon icon="mdi:lightning-bolt" size="1.25rem" style="color: var(--car-ev)" />
							<div>
								{#if car.charging}
									<div>
										<b>{t('car_charging_label')} {fmt(car.chargePower, 2)} kW</b>
										<span class="dim">
											{[
												car.chargeCurrent !== undefined ? `${fmt(car.chargeCurrent, 1)} A` : '',
												car.chargeVoltage !== undefined ? `${fmt(car.chargeVoltage)} V` : ''
											]
												.filter(Boolean)
												.map((part) => ` · ${part}`)
												.join('')}
										</span>
									</div>
									<div class="sub">
										{[
											doneAt !== undefined
												? `${t('car_full_at')} ${clock(doneAt)}` +
													(car.timeToFull !== undefined
														? ` (${t('car_in')} ${duration(car.timeToFull)})`
														: '')
												: '',
											car.fullChargeRange !== undefined
												? `${t('car_full_range')} ${fmtDist(car.fullChargeRange, 'range_at_full_charge')} ${units.distance}`
												: ''
										]
											.filter(Boolean)
											.join(' · ')}
									</div>
								{:else}
									<div><b>{t('car_plugged')}</b></div>
									<div class="sub">
										{#if car.scheduledCharging && car.scheduleStart}
											{t('car_scheduled')} {car.scheduleStart} – {car.scheduleEnd ?? ''}
										{:else}
											{t('car_ready_to_charge')}
										{/if}
									</div>
								{/if}
							</div>
						</div>
					{/if}
				</div>

				<!-- DRIVING LOCK OR QUICK ACTIONS -->
				{#if locked}
					<div class="driving-banner">
						<HaIcon icon="mdi:steering" size="1.5rem" style="color: var(--car-warn)" />
						<div>
							<b>
								{t('car_driving')}{car.speed !== undefined
									? ` · ${fmtSpeed(car.speed, 'speed')} ${units.speed}`
									: ''}
							</b>
							<div class="sub">{t('car_driving_hint')}</div>
						</div>
					</div>
				{:else}
					<div class="actions-dock">
						{#each configuredActions as key (key)}
							{@const action = actions[key]}
							{#if action}
								{@const look = actionLook(key)}
								<button
									class="quick-btn"
									class:on={action.active && !look.heat}
									class:heat-on={action.active && look.heat}
									class:confirm={pending === key}
									class:busy={busy[key]}
									onclick={() => tapAction(key)}
								>
									<HaIcon icon={look.icon} size="1.2rem" />
									<span>{pending === key ? t('car_sure') : t(look.label)}</span>
								</button>
							{/if}
						{/each}
					</div>
				{/if}
			</div>

			<!-- RIGHT 3x2 BENTO GRID -->
			<div class="bento">
				<!-- 1. CLIMATE & CABIN -->
				{#if showPanel('climate')}
				<section class="panel climate-panel" style:--climate-glow={climateGlow}>
					<div class="panel-head">
						<HaIcon icon="mdi:air-conditioner" size="0.95rem" style="color: var(--car-ev)" />
						<h2>{t('car_climate_panel')}</h2>
						{#if car.ids.climate}
							<button
								class="pill-btn"
								onclick={() => openMoreInfo('climate')}
								aria-label={t('car_climate_dialog')}
								title={t('car_climate_dialog')}
							>
								<HaIcon icon="mdi:tune-variant" size="0.8rem" /> HA
							</button>
						{/if}
					</div>
					<div class="panel-body">
						{#if car.inside !== undefined || car.outside !== undefined || (car.ids.climate && car.climateOn !== undefined)}
							<div class="climate-hero">
								<div class="cabin-metrics">
									{#if car.inside !== undefined}
										<div class="metric-big">
											<div class="val">{fmtTemp(car.inside, 'interior_temperature', 1)}°</div>
											<div class="lbl">
												{t('car_inside')}{car.cabinHumidity !== undefined
													? ` · ${fmt(car.cabinHumidity)} %`
													: ''}
											</div>
										</div>
									{/if}
									{#if car.outside !== undefined}
										<div class="metric-big">
											<div class="val dim">{fmtTemp(car.outside, 'exterior_temperature', 1)}°</div>
											<div class="lbl">{t('car_outside')}</div>
										</div>
									{/if}
								</div>

								{#if car.ids.climate && car.climateOn !== undefined}
									<div
										class="thermostat"
										class:active={car.climateOn}
										class:busy={busy.climate || busy['climate-temp']}
									>
										<button
											class="t-step"
											disabled={locked}
											aria-label="-"
											onclick={() => stepTemp(-1)}>−</button
										>
										<button
											class="t-target"
											disabled={locked}
											onclick={() => tapAction('climate')}
											title={t('car_preconditioning')}
										>
											<div class="deg">{fmt(displayTargetTemp, 1)}°</div>
											<div class="mode">
												{car.climateOn ? t('car_auto') : t('car_off')}
											</div>
										</button>
										<button
											class="t-step"
											disabled={locked}
											aria-label="+"
											onclick={() => stepTemp(1)}>+</button
										>
									</div>
								{/if}
							</div>
						{/if}

						{#if car.ids.climate && car.climatePresets.length > 0}
							<div class="preset-row" role="group" aria-label="Climate presets">
								{#each car.climatePresets.filter((p) => p.toLowerCase() !== 'none') as preset (preset)}
									{@const tone = presetTone(preset)}
									{@const active = car.climatePreset === preset}
									<button
										type="button"
										class="preset-btn"
										class:active
										class:heat={tone === 'heat'}
										class:cool={tone === 'cool'}
										disabled={locked || busy[`preset-${preset}`]}
										onclick={() => setClimatePreset(preset)}
									>
										<HaIcon
											icon={tone === 'heat'
												? 'mdi:fire'
												: tone === 'cool'
													? 'mdi:snowflake'
													: 'mdi:fan'}
											size="0.82rem"
										/>
										<span>{presetLabel(preset)}</span>
									</button>
								{/each}
							</div>
						{/if}

						{#if hasSeats}
							<div class="seat-matrix">
								{#if car.seatHeatDriver || car.seatVentDriver}
									<div class="seat-card">
										<div class="seat-title">{t('car_driver')}</div>
										{@render seatMini(car.seatHeatDriver, 'heat', t('car_seat_driver'))}
										{@render seatMini(car.seatVentDriver, 'vent', t('car_seat_vent'))}
									</div>
								{/if}
								{#if car.seatHeatPassenger || car.seatVentPassenger}
									<div class="seat-card">
										<div class="seat-title">{t('car_passenger')}</div>
										{@render seatMini(car.seatHeatPassenger, 'heat', t('car_seat_passenger'))}
										{@render seatMini(car.seatVentPassenger, 'vent', t('car_seat_vent'))}
									</div>
								{/if}
							</div>
						{/if}

						{@render toggleRow(
							t('car_steering_heat'),
							'steering_wheel_heat',
							car.switches.steering_wheel_heat,
							true
						)}
						{@render toggleRow(t('car_defrost'), 'defrost', car.switches.defrost, true)}
						{@render toggleRow(
							t('car_parking_comfort'),
							'parking_comfort',
							car.switches.parking_comfort
						)}
						{@render toggleRow(t('car_g_clean'), 'g_clean', car.switches.g_clean)}
						{@render row(
							t('car_scheduled_trip'),
							scheduledTripText,
							undefined,
							car.scheduledTripWeekly || car.scheduledTripOneOff ? 'ev' : 'dim'
						)}
					</div>
				</section>
				{/if}

				<!-- 2. BODY, WINDOWS & TIRES -->
				{#if showPanel('body')}
				<section class="panel">
					<div class="panel-head">
						<HaIcon icon="mdi:car-door-lock" size="0.95rem" style="color: var(--car-ev)" />
						<h2>{t('car_body')}</h2>
					</div>
					<div class="panel-body">
						<div class="topview-stage">
							<div class="tire-col">
								{@render tirePill('fl')}
								{@render tirePill('rl')}
							</div>
							<div class="top">
								<CarTopView
									open={parts}
									alt={body.text}
									src={config?.top_image}
									model={carModelId}
									color={eff?.color}
								/>
							</div>
							<div class="tire-col right">
								{@render tirePill('fr')}
								{@render tirePill('rr')}
							</div>
						</div>

						<div class="body-status {body.level}" title={body.text}>
							<HaIcon icon={BODY_ICONS[body.level]} size="0.95rem" />
							<span>{body.text}</span>
						</div>

						{@render coverRow(t('car_windows'), 'all_windows', car.windows)}
						{@render coverRow(t('car_sunroof_label'), 'sunroof', car.sunroof)}
						{@render coverRow(t('car_sunshade'), 'sunshade', car.sunshade)}
					</div>
				</section>
				{/if}

				<!-- 3. CHARGING & BATTERY -->
				{#if showPanel('charging')}
				<section class="panel">
					<div class="panel-head">
						<HaIcon icon="mdi:ev-station" size="0.95rem" style="color: var(--car-ev)" />
						<h2>{t('car_charging_panel')}</h2>
					</div>
					<div class="panel-body">
						{#if isModern && sparklineSvg}
							<div class="spark-card">
								<div class="spark-head">
									<span>{t('car_battery')} (24 h)</span>
									<span class="ev">{fmt(sparklineSvg.firstVal)}% → {fmt(sparklineSvg.lastVal)}%</span>
								</div>
								<svg viewBox="0 0 260 48" class="spark-svg" aria-hidden="true">
									<defs>
										<linearGradient id="geelySparkFill" x1="0" y1="0" x2="0" y2="1">
											<stop offset="0%" stop-color="var(--car-ev)" stop-opacity="0.32" />
											<stop offset="100%" stop-color="var(--car-ev)" stop-opacity="0" />
										</linearGradient>
									</defs>
									<path d={sparklineSvg.area} fill="url(#geelySparkFill)" />
									<path
										d={sparklineSvg.line}
										fill="none"
										stroke="var(--car-ev)"
										stroke-width="2.2"
										stroke-linecap="round"
										stroke-linejoin="round"
									/>
									<circle
										cx={sparklineSvg.lastX}
										cy={sparklineSvg.lastY}
										r="3.6"
										fill="var(--car-ev)"
										stroke="#fff"
										stroke-width="1.4"
									/>
								</svg>
							</div>
						{/if}
						{#if chargingCost && (chargingCost.meterKwh !== undefined || chargingCost.estRemainingCost !== undefined)}
							<div class="kpi-strip">
								{#if chargingCost.meterKwh !== undefined}
									<div class="kpi-box">
										<div class="lbl">
											{t('car_meter_energy')}
											{#if chargingCost.activeTariff}
												<span class="tariff-badge" class:low={chargingCost.activeTariff === 'low'}>
													{t(chargingCost.activeTariff === 'low' ? 'car_tariff_low' : 'car_tariff_high')}
												</span>
											{/if}
										</div>
										<div class="val ev">
											{fmt(chargingCost.meterKwh, 1)} kWh{chargingCost.meterCost !== undefined
												? ` · ${fmtMoney(chargingCost.meterCost, chargingCost.currency)}`
												: ''}
										</div>
									</div>
								{/if}
								{#if chargingCost.estRemainingCost !== undefined}
									<div class="kpi-box">
										<div class="lbl">
											{t('car_est_to_full')}
											{#if chargingCost.activeTariff && chargingCost.meterKwh === undefined}
												<span class="tariff-badge" class:low={chargingCost.activeTariff === 'low'}>
													{t(chargingCost.activeTariff === 'low' ? 'car_tariff_low' : 'car_tariff_high')}
												</span>
											{/if}
										</div>
										<div class="val">
											~{fmtMoney(chargingCost.estRemainingCost, chargingCost.currency)}
										</div>
									</div>
								{/if}
							</div>
						{/if}
						{#if connectionText}
							<div class="kv">
								<span class="k">{t('car_status')}</span>
								<span class="v" class:ev={car.plugged}>
									{[
										connectionText,
										car.charging && car.chargePower !== undefined
											? `${fmt(car.chargePower, 2)} kW`
											: ''
									]
										.filter(Boolean)
										.join(' · ')}
								</span>
							</div>
						{/if}

						{@render row(
							t('car_to_full'),
							car.charging && car.timeToFull !== undefined
								? `${duration(car.timeToFull)}${doneAt !== undefined ? ` · ${clock(doneAt)}` : ''}`
								: undefined
						)}
						{@render toggleRow(t('car_charging'), 'charging', car.switches.charging)}
						{@render toggleRow(
							t('car_scheduled_charging'),
							'scheduled_charging',
							car.switches.scheduled_charging
						)}

						{#if car.ids.scheduled_charging_start || car.ids.scheduled_charging_end}
							<div class="kv">
								<span class="k">{t('car_schedule')}</span>
								<div class="time-range">
									{#if car.ids.scheduled_charging_start}
										<input
											type="time"
											class="time-input"
											value={car.scheduleStart ?? ''}
											disabled={locked || busy['time-scheduled_charging_start']}
											aria-label={t('car_schedule_start')}
											onchange={(e) =>
												setScheduleTime(
													'scheduled_charging_start',
													(e.currentTarget as HTMLInputElement).value
												)}
										/>
									{/if}
									{#if car.ids.scheduled_charging_start && car.ids.scheduled_charging_end}
										<span class="dim">–</span>
									{/if}
									{#if car.ids.scheduled_charging_end}
										<input
											type="time"
											class="time-input"
											value={car.scheduleEnd ?? ''}
											disabled={locked || busy['time-scheduled_charging_end']}
											aria-label={t('car_schedule_end')}
											onchange={(e) =>
												setScheduleTime(
													'scheduled_charging_end',
													(e.currentTarget as HTMLInputElement).value
												)}
										/>
									{/if}
								</div>
							</div>
						{/if}

						{#if car.chargeLimit}
							<div class="kv limit-kv">
								<span class="k">{t('car_charge_limit')}</span>
								{#if car.chargeLimit.editable && car.chargeLimit.entity_id}
									{@const lim = car.chargeLimit}
									<div class="limit-ctrl">
										<input
											type="range"
											class="limit-slider"
											min={lim.min}
											max={lim.max}
											step={lim.step}
											value={draftChargeLimit ?? lim.value}
											disabled={locked || busy['num-charge']}
											aria-label={t('car_charge_limit')}
											oninput={(e) =>
												(draftChargeLimit = Number((e.currentTarget as HTMLInputElement).value))}
											onchange={(e) =>
												commitNumberLimit(
													'charge',
													lim.entity_id,
													Number((e.currentTarget as HTMLInputElement).value)
												)}
										/>
										<span class="v ev">{fmt(draftChargeLimit ?? lim.value)} %</span>
									</div>
								{:else}
									<span class="v ev">{fmt(car.chargeLimit.value)} %</span>
								{/if}
							</div>
						{/if}

						{#if car.dischargeLimit}
							<div class="kv limit-kv">
								<span class="k">{t('car_v2l_limit')}</span>
								{#if car.dischargeLimit.editable && car.dischargeLimit.entity_id}
									{@const v2l = car.dischargeLimit}
									<div class="limit-ctrl">
										<input
											type="range"
											class="limit-slider"
											min={v2l.min}
											max={v2l.max}
											step={v2l.step}
											value={draftDischargeLimit ?? v2l.value}
											disabled={locked || busy['num-discharge']}
											aria-label={t('car_v2l_limit')}
											oninput={(e) =>
												(draftDischargeLimit = Number((e.currentTarget as HTMLInputElement).value))}
											onchange={(e) =>
												commitNumberLimit(
													'discharge',
													v2l.entity_id,
													Number((e.currentTarget as HTMLInputElement).value)
												)}
										/>
										<span class="v">{fmt(draftDischargeLimit ?? v2l.value)} %</span>
									</div>
								{:else}
									<span class="v">{fmt(car.dischargeLimit.value)} %</span>
								{/if}
							</div>
						{/if}

						{@render row(
							t('car_v2l_discharge'),
							car.v2lPowerKw !== undefined
								? `${fmt(car.v2lPowerKw, 2)} kW${car.dischargeCurrent !== undefined ? ` · ${fmt(car.dischargeCurrent, 1)} A` : ''}`
								: undefined,
							undefined,
							'ev'
						)}

						{@render row(
							t('car_battery_temp_maint'),
							car.batteryTempMaintenance !== undefined
								? car.batteryTempMaintenance
									? t('car_active')
									: t('car_standby')
								: undefined,
							undefined,
							car.batteryTempMaintenance ? 'ev' : 'dim'
						)}
						{@render row(t('car_hv_telemetry'), hvTelemetryText)}
					</div>
				</section>
				{/if}

				<!-- 4. DRIVING & CONSUMPTION -->
				{#if showPanel('driving')}
				<section class="panel">
					<div class="panel-head">
						<HaIcon icon="mdi:chart-donut" size="0.95rem" style="color: var(--car-ev)" />
						<h2>{t('car_driving_panel')}</h2>
					</div>
					<div class="panel-body">
						{#if split}
							<div class="dim small">{t('car_split')}</div>
							<div class="split-bar">
								<i class="ev" style:width="{split.share}%"></i>
								<i class="fuel" style:width="{100 - split.share}%"></i>
							</div>
							<div class="split-legend">
								<span>
									<HaIcon icon="mdi:lightning-bolt" size="0.8rem" style="color: var(--car-ev)" />
									{fmtDist(split.battery, 'mileage_on_battery', 1)} {units.distance} ({fmt(split.share)} %)
								</span>
								<span>
									<HaIcon icon="mdi:gas-station" size="0.8rem" style="color: var(--car-fuel)" />
									{fmtDist(split.fuel, 'mileage_on_fuel', 1)} {units.distance}
								</span>
							</div>
						{/if}
						{@render row(t('car_avg_consumption'), avgConsumptionText || undefined)}
						{@render row(
							t('car_last_trip'),
							[
								car.tripConsumption !== undefined ? `${fmt(car.tripConsumption, 1)} kWh` : '',
								car.tripFuelConsumption !== undefined
									? `${fmt(car.tripFuelConsumption, 1)} L/100`
									: ''
							]
								.filter(Boolean)
								.join(' · ')
						)}
						{@render row(
							t('car_trips'),
							car.tripA !== undefined || car.tripB !== undefined
								? `${[
										car.tripA !== undefined ? fmtDist(car.tripA, 'trip_meter', 1) : '',
										car.tripB !== undefined ? fmtDist(car.tripB, 'trip_meter_2', 1) : ''
									]
										.filter(Boolean)
										.join(' · ')} ${units.distance}`
								: undefined
						)}
						{@render row(
							t('car_avg_speed'),
							avgSpeedEffText || undefined,
							undefined,
							car.tripInProgress ? 'ev' : undefined
						)}
					</div>
				</section>
				{/if}

				<!-- 5. LOCATION -->
				{#if showPanel('location')}
				<section class="panel">
					<div class="panel-head">
						<HaIcon icon="mdi:map-marker" size="0.95rem" style="color: var(--car-ev)" />
						<h2>{t('car_location')}</h2>
						{#if navigateUrl}
							<a
								class="pill-btn nav-link"
								href={navigateUrl}
								target="_blank"
								rel="noopener noreferrer"
								title={t('car_navigate')}
							>
								<HaIcon icon="mdi:directions" size="0.8rem" />
								{t('car_navigate')}
							</a>
						{/if}
					</div>
					<div class="panel-body">
						{#if car.lat !== undefined && car.lon !== undefined}
							<button
								class="map-card"
								onclick={() => openMoreInfo('location')}
								aria-label={t('car_open_map')}
							>
								<MiniMap lat={car.lat} lon={car.lon} zoom={15} light={isLightTheme} />
								<span class="map-cta">{t('car_open_map')} ↗</span>
							</button>
						{/if}
						{@render row(
							t('car_where'),
							zoneName,
							car.ids.location ? () => openMoreInfo('location') : undefined
						)}
						{@render row(t('car_address'), addressText)}
						{@render row(
							t('car_altitude'),
							car.altitude !== undefined ? `${fmtAlt(car.altitude)} ${units.altitude}` : undefined
						)}
					</div>
				</section>
				{/if}

				<!-- 6. DIAGNOSTICS & SERVICE -->
				{#if showPanel('service')}
				<section class="panel">
					<div class="panel-head">
						<HaIcon icon="mdi:wrench-outline" size="0.95rem" style="color: var(--car-ev)" />
						<h2>{t('car_service_panel')}</h2>
					</div>
					<div class="panel-body">
						{#if car.oilHealth !== undefined || car.battery12v !== undefined}
							<div class="health-pills">
								{#if car.oilHealth !== undefined}
									<div
										class="health-pill"
										class:warn={car.oilHealth < 25}
										class:bad={car.oilHealth < 10}
									>
										<div class="top">
											<span>{t('car_oil')}</span>
											<b>{fmt(car.oilHealth)} %</b>
										</div>
										<div class="mini-bar">
											<i style:width="{Math.min(100, Math.max(0, car.oilHealth))}%"></i>
										</div>
									</div>
								{/if}
								{#if car.battery12v !== undefined}
									<div
										class="health-pill"
										class:warn={car.battery12v < 50}
										class:bad={car.battery12v < 25}
									>
										<div class="top">
											<span>
												12 V{car.voltage12v !== undefined ? ` · ${fmt(car.voltage12v, 2)} V` : ''}
											</span>
											<b>{fmt(car.battery12v)} %</b>
										</div>
										<div class="mini-bar">
											<i style:width="{Math.min(100, Math.max(0, car.battery12v))}%"></i>
										</div>
									</div>
								{/if}
							</div>
						{:else if car.voltage12v !== undefined}
							{@render row(t('car_12v'), `${fmt(car.voltage12v, 2)} V`)}
						{/if}

						{@render row(
							t('car_service_due'),
							[
								car.daysToService !== undefined
									? `${t('car_in')} ${fmt(car.daysToService)} ${t('car_days')}`
									: '',
								car.distanceToService !== undefined
									? `${fmtDist(car.distanceToService, 'distance_to_service')} ${units.distance}`
									: ''
							]
								.filter(Boolean)
								.join(' · ')
						)}
						{@render row(
							t('car_engine'),
							[
								car.engineOn === undefined
									? ''
									: car.engineOn
										? t('car_engine_on')
										: t('car_engine_off'),
								car.engineSpeed !== undefined ? `${fmt(car.engineSpeed)} rpm` : '',
								car.coolant !== undefined
									? `${fmtTemp(car.coolant, 'engine_coolant_temperature')} ${units.temperature}`
									: ''
							]
								.filter(Boolean)
								.join(' · ')
						)}
						{@render row(
							t('car_engine_service'),
							car.engineHoursToService !== undefined
								? `${fmt(car.engineHoursToService)} h`
								: undefined
						)}
						{@render row(
							t('car_seatbelt'),
							car.driverSeatbelt !== undefined
								? car.driverSeatbelt
									? t('car_seatbelt_fastened')
									: t('car_seatbelt_unfastened')
								: undefined,
							undefined,
							car.driverSeatbelt ? 'ok' : 'dim'
						)}
					</div>
				</section>
				{/if}
			</div>
		</div>

		{#if showFooter}
			<div class="foot">
				<span>
					{t('car_source')}{car.reportedAt !== undefined
						? ` · ${t('car_reported_at')} ${clock(car.reportedAt)}`
						: ''}
				</span>
				<span>{t('car_locked_while_driving')}</span>
			</div>
		{/if}
	{/if}
{/snippet}

{#if isStudio && !isCompact && car && hasEntities}
	{@render studio()}
{:else}
<div
	class={`geely-card-shell ${activeLayout.cssClass}`}
	class:compact-card={isCompact}
	class:theme-light={isLightTheme}
>
	{#if !car || !hasEntities}
		<div class="empty-state">
			<div class="car-emblem">
				<HaIcon icon="mdi:car-electric-outline" size="1.5rem" />
			</div>
			<div class="empty-title">{t('car_not_found')}</div>
			<div class="empty-hint">{t('car_not_found_hint')}</div>
		</div>
	{:else if isCompact}
		{#if errorToast}
			<div class="error-toast" role="alert">
				<HaIcon icon="mdi:alert-circle" size="1rem" />
				<span>{errorToast}</span>
			</div>
		{/if}

		<div class="compact-head">
			<button class="compact-title-btn" onclick={openFullView} title={t('car_expand')}>
				<div class="car-emblem sm">
					<HaIcon icon="mdi:car-electric-outline" size="1.1rem" />
				</div>
				<div class="names">
					<h1>{car.name}</h1>
					<div class="sub">
						<span class="live-dot" class:offline={car.connected === false}></span>
						<span>
							{[
								car.locked !== undefined
									? car.allLocked
										? t('car_locked')
										: t('car_unlocked')
									: '',
								car.charging && car.chargePower !== undefined
									? `${fmt(car.chargePower, 1)} kW`
									: zoneName ?? ''
							]
								.filter(Boolean)
								.join(' · ')}
						</span>
					</div>
				</div>
			</button>
			<div class="compact-head-right">
				{#each alerts as alert (alert.id)}
					<span class="mini-alert {alert.level}" title={t(alert.messageKey)}>
						<HaIcon icon={alert.icon} size="0.85rem" />
					</span>
				{/each}
				{#if !car.allClosed}
					<span class="mini-alert bad" title={openText}>
						<HaIcon icon="mdi:car-door" size="0.85rem" />
					</span>
				{/if}
				{#if car.lowTire !== 'ok'}
					<span
						class="mini-alert"
						class:warn={car.lowTire === 'low'}
						class:bad={car.lowTire === 'flat'}
						title={t('car_low_tire')}
					>
						<HaIcon icon="mdi:car-tire-alert" size="0.85rem" />
					</span>
				{/if}
				<button
					class="iconbtn sm"
					onclick={openFullView}
					aria-label={t('car_expand')}
					title={t('car_expand')}
				>
					<HaIcon icon="mdi:arrow-expand" size="1rem" />
				</button>
			</div>
		</div>

		<button class="compact-body" onclick={openFullView} style:--hero-glow={heroGlow}>
			<div class="compact-car">
				<CarImage
					src={config?.image}
					model={carModelId}
					color={eff?.color}
					charging={false}
					alt={car.name}
				/>
			</div>
			<div class="compact-stats">
				{#if car.totalRange !== undefined}
					<div class="compact-range">
						<span class="num">{fmtDist(car.totalRange, 'combined_range')}</span>
						<span class="unit">{units.distance}</span>
					</div>
				{/if}
				{#if car.battery !== undefined}
					<div class="compact-bar-row">
						<div class="compact-bar-lbl">
							<HaIcon icon="mdi:lightning-bolt" size="0.78rem" style="color: var(--car-ev)" />
							<b>{fmt(car.battery)} %</b>
							{#if car.electricRange !== undefined}
								<span class="dim">{fmtDist(car.electricRange, 'electric_range')} {units.distance}</span>
							{/if}
						</div>
						<div class="bar"><i class="ev" style:width="{Math.min(100, car.battery)}%"></i></div>
					</div>
				{/if}
				{#if car.fuelPercent !== undefined}
					<div class="compact-bar-row">
						<div class="compact-bar-lbl">
							<HaIcon icon="mdi:gas-station" size="0.78rem" style="color: var(--car-fuel)" />
							<b>{fmt(car.fuelPercent)} %</b>
							{#if car.fuelRange !== undefined}
								<span class="dim">{fmtDist(car.fuelRange, 'fuel_range')} {units.distance}</span>
							{/if}
						</div>
						<div class="bar"><i class="fuel" style:width="{Math.min(100, car.fuelPercent)}%"></i></div>
					</div>
				{/if}
			</div>
		</button>

		{#if locked}
			<div class="driving-banner compact-driving">
				<HaIcon icon="mdi:steering" size="1.1rem" style="color: var(--car-warn)" />
				<span>
					<b>{t('car_driving')}</b>{car.speed !== undefined
						? ` · ${fmtSpeed(car.speed, 'speed')} ${units.speed}`
						: ''}
				</span>
			</div>
		{:else if compactActions.length > 0}
			<div class="actions-dock compact-dock">
				{#each compactActions as key (key)}
					{@const action = actions[key]}
					{#if action}
						{@const look = actionLook(key)}
						<button
							class="quick-btn compact-qbtn"
							class:on={action.active && !look.heat}
							class:heat-on={action.active && look.heat}
							class:confirm={pending === key}
							class:busy={busy[key]}
							onclick={() => tapAction(key)}
						>
							<HaIcon icon={look.icon} size="1.05rem" />
							<span>{pending === key ? t('car_sure') : t(look.label)}</span>
						</button>
					{/if}
				{/each}
			</div>
		{/if}
	{:else}
		{@render fullDashboard(false)}
	{/if}
</div>
{/if}

{#if popupOpen && car && hasEntities}
	<div
		class="popup-backdrop"
		role="dialog"
		aria-modal="true"
		aria-label={car.name}
		onclick={(e) => {
			if (e.target === e.currentTarget) popupOpen = false;
		}}
	>
		{#if isStudio}
			<div class="popup-dialog popup-studio">{@render studio(true)}</div>
		{:else}
			<div
				class={`popup-dialog geely-card-shell ${activeLayout.cssClass}`}
				class:theme-light={isLightTheme}
			>
				{@render fullDashboard(true)}
			</div>
		{/if}
	</div>
{/if}

{#snippet layoutPreview(layout: CardLayoutId, prefs: SetupPrefs)}
	<Self
		{hass}
		preview
		config={{ ...eff, ...prefs, layout_style: layout, mode: 'full' }}
	/>
{/snippet}

{#if setupOpen && setupLoaded && car && hasEntities}
	<SetupWizard
		preview={layoutPreview}
		initial={{
			layout_style: activeLayout.id,
			model: carModelId,
			color: eff?.color,
			theme: eff?.theme,
			language: eff?.language,
			unit_system: eff?.unit_system,
			pressure_unit: eff?.pressure_unit,
			tariff_mode: eff?.tariff_mode,
			hidden_panels: eff?.hidden_panels,
			show_header: eff?.show_header,
			show_chips: eff?.show_chips,
			show_footer: eff?.show_footer
		}}
		detectedModel={carModelId}
		light={isLightTheme}
		onApply={saveSetupPrefs}
		onClose={dismissSetup}
	/>
{/if}

<style>
	.geely-card-shell {
		--car-ev: #4cc9ff;
		--car-ev-soft: rgba(76, 201, 255, 0.16);
		--car-ev-border: rgba(76, 201, 255, 0.38);
		--car-fuel: #f5a65b;
		--car-fuel-soft: rgba(245, 166, 91, 0.16);
		--car-ok: #5be09d;
		--car-ok-soft: rgba(91, 224, 157, 0.14);
		--car-warn: #f5be4f;
		--car-warn-soft: rgba(245, 190, 79, 0.16);
		--car-bad: #ff6b6b;
		--car-bad-soft: rgba(255, 107, 107, 0.16);
		--car-heat: #ff7e47;
		--car-heat-soft: rgba(255, 126, 71, 0.22);
		--car-cool-soft: rgba(76, 201, 255, 0.22);
		--car-surface: rgba(255, 255, 255, 0.048);
		--car-surface-hover: rgba(255, 255, 255, 0.085);
		--car-border: rgba(255, 255, 255, 0.09);
		--car-border-hi: rgba(255, 255, 255, 0.16);
		--car-dim: rgba(226, 238, 248, 0.58);
		--car-muted: rgba(226, 238, 248, 0.4);

		container-type: inline-size;
		display: flex;
		flex-direction: column;
		box-sizing: border-box;
		padding: 1rem 1.1rem;
		border-radius: var(--ha-card-border-radius, 18px);
		background: linear-gradient(160deg, #111b23 0%, #0b1218 100%);
		border: 1px solid var(--ha-card-border-color, rgba(255, 255, 255, 0.09));
		color: #f3f7fb;
		font-family: var(--primary-font-family, system-ui, -apple-system, sans-serif);
		font-variant-numeric: tabular-nums;
		position: relative;
		overflow: hidden;
	}

	.geely-card-shell *,
	.geely-card-shell *::before,
	.geely-card-shell *::after {
		box-sizing: border-box;
	}

	.empty-state {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		gap: 0.5rem;
		padding: 2rem 1rem;
	}

	.empty-title {
		font-size: 1rem;
		font-weight: 600;
	}

	.empty-hint {
		font-size: 0.8rem;
		color: var(--car-dim);
		max-width: 28rem;
	}

	.error-toast {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem 0.75rem;
		margin-bottom: 0.6rem;
		border-radius: 0.75rem;
		background: rgba(255, 107, 107, 0.18);
		border: 1px solid rgba(255, 107, 107, 0.45);
		color: #ffb8b8;
		font-size: 0.78rem;
	}

	button,
	input {
		font-family: inherit;
		color: inherit;
	}

	button {
		cursor: pointer;
		border: none;
		background: none;
	}

	button:disabled,
	input:disabled {
		cursor: default;
		opacity: 0.42;
	}

	.dim {
		color: var(--car-dim);
	}

	.small {
		font-size: 0.72rem;
	}

	.busy {
		opacity: 0.6;
		pointer-events: none;
	}

	/* ================= HEADER ================= */
	.head {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		min-width: 0;
	}

	.car-emblem {
		width: 2.35rem;
		height: 2.35rem;
		border-radius: 0.8rem;
		display: grid;
		place-items: center;
		background: linear-gradient(135deg, rgba(76, 201, 255, 0.2), rgba(76, 201, 255, 0.05));
		border: 1px solid rgba(76, 201, 255, 0.35);
		color: var(--car-ev);
		flex-shrink: 0;
	}

	.names {
		flex: 1;
		min-width: 0;
	}

	.head h1 {
		margin: 0;
		font-size: 1.18rem;
		font-weight: 650;
		letter-spacing: -0.015em;
		line-height: 1.15;
	}

	.sub {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		color: var(--car-dim);
		font-size: 0.75rem;
		margin-top: 0.12rem;
	}

	.live-dot {
		width: 0.42rem;
		height: 0.42rem;
		border-radius: 50%;
		background: var(--car-ok);
		box-shadow: 0 0 8px var(--car-ok);
		flex-shrink: 0;
	}

	.live-dot.offline {
		background: var(--car-warn);
		box-shadow: 0 0 8px var(--car-warn);
	}

	.iconbtn {
		width: 2.1rem;
		height: 2.1rem;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: var(--car-surface);
		border: 1px solid var(--car-border);
		padding: 0;
		transition:
			background 140ms ease,
			border-color 140ms ease;
	}

	.iconbtn:hover {
		background: var(--car-surface-hover);
		border-color: var(--car-border-hi);
	}

	.iconbtn.spin :global(ha-icon) {
		animation: spin 0.9s linear infinite;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	/* ================= STATUS CHIPS ================= */
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.38rem;
		margin-top: 0.55rem;
		flex-shrink: 0;
	}

	.chip {
		display: inline-flex;
		align-items: center;
		gap: 0.32rem;
		font-size: 0.72rem;
		font-weight: 500;
		padding: 0.24rem 0.62rem;
		border-radius: 99px;
		background: var(--car-surface);
		border: 1px solid var(--car-border);
		color: rgba(243, 247, 251, 0.92);
		white-space: nowrap;
		max-width: 100%;
	}

	.chip .cut {
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.chip.ok {
		border-color: rgba(91, 224, 157, 0.28);
		background: rgba(91, 224, 157, 0.08);
	}
	.chip.ok :global(ha-icon) {
		color: var(--car-ok);
	}

	.chip.ev {
		border-color: rgba(76, 201, 255, 0.34);
		background: rgba(76, 201, 255, 0.1);
	}
	.chip.ev :global(ha-icon) {
		color: var(--car-ev);
	}

	.chip.warn {
		border-color: rgba(245, 190, 79, 0.36);
		background: rgba(245, 190, 79, 0.11);
	}
	.chip.warn :global(ha-icon) {
		color: var(--car-warn);
	}

	.chip.bad {
		border-color: rgba(255, 107, 107, 0.45);
		background: rgba(255, 107, 107, 0.14);
	}
	.chip.bad :global(ha-icon) {
		color: var(--car-bad);
	}

	/* ================= MAIN TWO-COLUMN LAYOUT ================= */
	.layout {
		position: relative;
		display: grid;
		grid-template-columns: clamp(19rem, 32%, 25.5rem) 1fr;
		gap: 0.85rem;
		margin-top: 0.65rem;
	}

	/* ================= LEFT HERO COLUMN ================= */
	.left {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		min-height: 0;
	}

	.hero-stage {
		position: relative;
		flex: 1 1 10rem;
		min-height: 8.5rem;
		max-height: 13.5rem;
		border-radius: 1.1rem;
		background:
			radial-gradient(
				ellipse 75% 58% at 50% 68%,
				var(--hero-glow, rgba(76, 201, 255, 0.2)),
				transparent 72%
			),
			linear-gradient(180deg, rgba(255, 255, 255, 0.045) 0%, rgba(255, 255, 255, 0.015) 100%);
		border: 1px solid var(--car-border);
		overflow: hidden;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0.5rem 0.75rem;
	}

	.hero-stage::after {
		content: '';
		position: absolute;
		bottom: 0.65rem;
		left: 16%;
		right: 16%;
		height: 0.85rem;
		background: radial-gradient(ellipse at center, rgba(0, 0, 0, 0.6), transparent 72%);
		pointer-events: none;
	}

	.carwrap {
		position: relative;
		z-index: 1;
		width: 100%;
		height: 100%;
	}

	.hero-badge-tl {
		position: absolute;
		top: 0.6rem;
		left: 0.6rem;
		z-index: 2;
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		padding: 0.22rem 0.55rem;
		border-radius: 99px;
		font-size: 0.68rem;
		font-weight: 600;
		background: rgba(10, 18, 26, 0.72);
		backdrop-filter: blur(8px);
		border: 1px solid var(--car-border-hi);
	}

	.plug-beacon {
		position: absolute;
		top: 0.6rem;
		right: 0.6rem;
		z-index: 2;
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		padding: 0.22rem 0.55rem;
		border-radius: 99px;
		font-size: 0.68rem;
		font-weight: 600;
		color: var(--car-ev);
		background: rgba(10, 28, 40, 0.85);
		border: 1px solid var(--car-ev-border);
		box-shadow: 0 0 14px rgba(76, 201, 255, 0.32);
		animation: pulseGlow 2.4s ease-in-out infinite;
	}

	@keyframes pulseGlow {
		50% {
			box-shadow: 0 0 5px rgba(76, 201, 255, 0.14);
		}
	}

	/* Energy Card */
	.energy-card {
		background: var(--car-surface);
		border: 1px solid var(--car-border);
		border-radius: 1.1rem;
		padding: 0.7rem 0.85rem;
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
		flex-shrink: 0;
	}

	.range-header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 0.6rem;
	}

	.range-label {
		font-size: 0.68rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--car-dim);
		font-weight: 600;
	}

	.range-value {
		display: flex;
		align-items: baseline;
		gap: 0.3rem;
		margin-top: 0.1rem;
	}

	.range-value .num {
		font-size: 2.1rem;
		font-weight: 300;
		letter-spacing: -0.03em;
		line-height: 1;
	}

	.range-value .unit {
		font-size: 0.8rem;
		color: var(--car-dim);
	}

	.range-split-mini {
		text-align: right;
		font-size: 0.72rem;
		color: var(--car-dim);
		line-height: 1.45;
	}

	.split-inline {
		display: inline-flex;
		align-items: center;
		gap: 0.2rem;
	}

	.range-split-mini strong {
		color: #f3f7fb;
		font-weight: 600;
	}

	.gauge {
		display: grid;
		grid-template-columns: 1.5rem 1fr;
		align-items: center;
		gap: 0.55rem;
	}

	.gauge-icon {
		width: 1.5rem;
		height: 1.5rem;
		border-radius: 0.45rem;
		display: grid;
		place-items: center;
	}

	.gauge-icon.ev {
		background: var(--car-ev-soft);
		color: var(--car-ev);
	}

	.gauge-icon.fuel {
		background: var(--car-fuel-soft);
		color: var(--car-fuel);
	}

	.gauge-top {
		display: flex;
		justify-content: space-between;
		gap: 0.4rem;
		font-size: 0.75rem;
		color: var(--car-dim);
		margin-bottom: 0.25rem;
	}

	.gauge-top b {
		color: #f3f7fb;
		font-weight: 600;
	}

	.bar {
		height: 0.44rem;
		border-radius: 99px;
		background: rgba(255, 255, 255, 0.08);
		overflow: hidden;
	}

	.bar > i {
		display: block;
		height: 100%;
		border-radius: 99px;
		transition: width 320ms ease;
	}

	.bar > i.ev {
		background: linear-gradient(90deg, #2b9cff, #63dbff);
		box-shadow: 0 0 10px rgba(76, 201, 255, 0.35);
	}

	.bar > i.fuel {
		background: linear-gradient(90deg, #e08338, #f7bd72);
	}

	.charge-banner {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.55rem 0.68rem;
		border-radius: 0.8rem;
		background: linear-gradient(95deg, rgba(76, 201, 255, 0.16), rgba(76, 201, 255, 0.04));
		border: 1px solid rgba(76, 201, 255, 0.3);
		font-size: 0.75rem;
	}

	.charge-banner .sub {
		color: var(--car-dim);
		font-size: 0.69rem;
		margin-top: 0.12rem;
	}

	.driving-banner {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.85rem 0.9rem;
		border-radius: 1.1rem;
		background: linear-gradient(135deg, rgba(245, 190, 79, 0.18), rgba(245, 190, 79, 0.06));
		border: 1px solid rgba(245, 190, 79, 0.45);
		margin-top: auto;
		font-size: 0.85rem;
	}

	.driving-banner .sub {
		color: var(--car-dim);
		font-size: 0.75rem;
		margin-top: 0.12rem;
	}

	/* Quick Actions Dock */
	.actions-dock {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 0.42rem;
		margin-top: auto;
		flex-shrink: 0;
	}

	.quick-btn {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.3rem;
		padding: 0.6rem 0.2rem;
		border-radius: 0.88rem;
		background: var(--car-surface);
		border: 1px solid var(--car-border);
		font-size: 0.69rem;
		font-weight: 500;
		color: rgba(243, 247, 251, 0.88);
		transition:
			background 140ms ease,
			border-color 140ms ease;
		min-width: 0;
	}

	.quick-btn span {
		max-width: 100%;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.quick-btn:hover {
		background: var(--car-surface-hover);
		border-color: var(--car-border-hi);
	}

	.quick-btn.on {
		background: linear-gradient(160deg, rgba(76, 201, 255, 0.22), rgba(76, 201, 255, 0.08));
		border-color: var(--car-ev-border);
		color: #fff;
		box-shadow: 0 4px 16px rgba(76, 201, 255, 0.14);
	}

	.quick-btn.on :global(ha-icon) {
		color: var(--car-ev);
	}

	.quick-btn.heat-on {
		background: linear-gradient(160deg, rgba(255, 126, 71, 0.24), rgba(255, 126, 71, 0.08));
		border-color: rgba(255, 126, 71, 0.45);
		color: #fff;
	}

	.quick-btn.heat-on :global(ha-icon) {
		color: var(--car-heat);
	}

	.quick-btn.confirm {
		background: rgba(245, 190, 79, 0.26);
		border-color: var(--car-warn);
		color: #fff;
		font-weight: 650;
	}

	/* ================= RIGHT 3x2 BENTO GRID ================= */
	.bento {
		min-height: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		grid-template-rows: auto auto;
		gap: 0.6rem;
	}

	.panel {
		display: flex;
		flex-direction: column;
		min-height: 0;
		background: var(--car-surface);
		border: 1px solid var(--car-border);
		border-radius: 1.1rem;
		padding: 0.68rem 0.8rem;
		overflow: hidden;
		box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
	}

	.panel-head {
		display: flex;
		align-items: center;
		gap: 0.38rem;
		margin-bottom: 0.5rem;
		flex-shrink: 0;
	}

	.panel-head h2 {
		font-size: 0.68rem;
		font-weight: 650;
		letter-spacing: 0.09em;
		text-transform: uppercase;
		color: var(--car-dim);
		margin: 0;
	}

	.pill-btn {
		margin-left: auto;
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		padding: 0.18rem 0.55rem;
		border-radius: 99px;
		font-size: 0.65rem;
		font-weight: 600;
		color: var(--car-ev);
		background: rgba(76, 201, 255, 0.1);
		border: 1px solid rgba(76, 201, 255, 0.26);
		white-space: nowrap;
		transition: background 140ms ease;
	}

	.pill-btn:hover {
		background: rgba(76, 201, 255, 0.2);
	}

	.panel-body {
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
	}

	/* Key-Value Rows */
	.kv {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.28rem 0;
		font-size: 0.75rem;
		border-bottom: 1px solid rgba(255, 255, 255, 0.055);
		flex-shrink: 0;
	}

	.kv:last-child {
		border-bottom: 0;
	}

	.kv .k,
	.kv .k-link {
		color: var(--car-dim);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		font-size: inherit;
		padding: 0;
		text-align: left;
	}

	.kv .k-link:hover {
		color: #f3f7fb;
	}

	.kv.text .k {
		flex-shrink: 0;
	}

	.kv .v {
		text-align: right;
		font-weight: 500;
	}

	.kv .v.ev {
		color: var(--car-ev);
	}

	.kv .v.ok {
		color: var(--car-ok);
	}

	.kv .v.warn {
		color: var(--car-warn);
	}

	.kv .v.dim {
		color: var(--car-dim);
	}

	.link {
		padding: 0;
		font-size: inherit;
		text-decoration: underline dotted rgba(255, 255, 255, 0.4);
		text-underline-offset: 3px;
	}

	/* Toggle Switch */
	.toggle {
		position: relative;
		flex-shrink: 0;
		width: 2.1rem;
		height: 1.18rem;
		padding: 0;
		border-radius: 99px;
		background: rgba(255, 255, 255, 0.16);
		transition: background 160ms ease;
	}

	.toggle::after {
		content: '';
		position: absolute;
		top: 2px;
		left: 2px;
		width: 0.92rem;
		height: 0.92rem;
		border-radius: 50%;
		background: #fff;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
		transition: left 160ms ease;
	}

	.toggle.on {
		background: var(--car-ev);
	}

	.toggle.heat.on {
		background: var(--car-heat);
	}

	.toggle.on::after {
		left: calc(100% - 0.92rem - 2px);
	}

	/* ================= PANEL 1: CLIMATE ================= */
	.climate-hero {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.4rem;
		padding: 0.42rem 0.5rem;
		border-radius: 0.8rem;
		background: rgba(0, 0, 0, 0.2);
		border: 1px solid rgba(255, 255, 255, 0.06);
		margin-bottom: 0.45rem;
		flex-shrink: 0;
	}

	.cabin-metrics {
		display: flex;
		align-items: baseline;
		gap: 0.48rem;
		min-width: 0;
	}

	.metric-big .val {
		font-size: 1.08rem;
		font-weight: 400;
		line-height: 1.05;
	}

	.metric-big .lbl {
		font-size: 0.62rem;
		color: var(--car-dim);
		margin-top: 0.12rem;
		white-space: nowrap;
	}

	.thermostat {
		display: flex;
		align-items: center;
		gap: 0.2rem;
		background: rgba(255, 255, 255, 0.06);
		border: 1px solid var(--car-border);
		border-radius: 0.72rem;
		padding: 0.2rem 0.24rem;
		flex-shrink: 0;
	}

	.thermostat.active {
		background: rgba(76, 201, 255, 0.14);
		border-color: var(--car-ev-border);
	}

	.t-step {
		width: 1.32rem;
		height: 1.32rem;
		border-radius: 0.42rem;
		display: grid;
		place-items: center;
		background: rgba(255, 255, 255, 0.08);
		font-size: 0.88rem;
		font-weight: 600;
		transition: background 120ms ease;
	}

	.t-step:hover:not(:disabled) {
		background: rgba(255, 255, 255, 0.16);
	}

	.t-target {
		min-width: 2.5rem;
		text-align: center;
		padding: 0 0.08rem;
	}

	.t-target .deg {
		font-size: 0.85rem;
		font-weight: 650;
		line-height: 1.1;
	}

	.t-target .mode {
		font-size: 0.58rem;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--car-dim);
	}

	.thermostat.active .t-target .mode {
		color: var(--car-ev);
	}

	/* Seat Matrix */
	.seat-matrix {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.38rem;
		margin-bottom: 0.38rem;
		flex-shrink: 0;
	}

	.seat-card {
		background: rgba(0, 0, 0, 0.18);
		border: 1px solid rgba(255, 255, 255, 0.06);
		border-radius: 0.68rem;
		padding: 0.38rem 0.42rem;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.seat-title {
		font-size: 0.65rem;
		font-weight: 600;
		color: var(--car-dim);
	}

	.seat-ctrl {
		display: flex;
		align-items: center;
		gap: 0.25rem;
	}

	.seat-ctrl.heat :global(ha-icon) {
		color: var(--car-heat);
	}

	.seat-ctrl.vent :global(ha-icon) {
		color: var(--car-ev);
	}

	.seg-mini {
		flex: 1;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		background: rgba(0, 0, 0, 0.28);
		border-radius: 0.42rem;
		padding: 2px;
		gap: 1px;
	}

	.seg-mini button {
		font-size: 0.62rem;
		font-weight: 600;
		padding: 0.12rem 0;
		border-radius: 0.32rem;
		color: var(--car-dim);
		transition: all 120ms ease;
	}

	.seg-mini button.sel {
		background: rgba(255, 255, 255, 0.16);
		color: #fff;
	}

	.seat-ctrl.heat .seg-mini button.sel.lvl {
		background: var(--car-heat-soft);
		color: #ffb18d;
		box-shadow: inset 0 0 0 1px rgba(255, 126, 71, 0.45);
	}

	.seat-ctrl.vent .seg-mini button.sel.lvl {
		background: var(--car-cool-soft);
		color: #9ce3ff;
		box-shadow: inset 0 0 0 1px rgba(76, 201, 255, 0.45);
	}

	/* ================= PANEL 2: BODY & TIRES ================= */
	.topview-stage {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
		align-items: center;
		gap: 0.4rem;
		padding: 0.1rem 0 0.55rem;
		flex-shrink: 0;
	}

	.top {
		height: 7.7rem;
	}

	.tire-col {
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		gap: 0.85rem;
		position: relative;
		z-index: 1;
	}

	.tire-col.right {
		text-align: right;
	}

	.tire-pill {
		background: rgba(0, 0, 0, 0.22);
		border: 1px solid rgba(255, 255, 255, 0.07);
		border-radius: 0.62rem;
		padding: 0.3rem 0.45rem;
		font-size: 0.68rem;
		white-space: nowrap;
	}

	.tire-pill.empty {
		visibility: hidden;
	}

	.tire-pill.warn {
		border-color: rgba(245, 190, 79, 0.45);
		background: var(--car-warn-soft);
	}

	.tire-pill.bad {
		border-color: rgba(255, 107, 107, 0.5);
		background: var(--car-bad-soft);
	}

	.tire-pill .p {
		font-size: 0.82rem;
		font-weight: 650;
		color: #f3f7fb;
	}

	.tire-pill .p .u {
		font-size: 0.62rem;
		font-weight: 400;
		color: var(--car-dim);
	}

	.tire-pill.warn .p {
		color: var(--car-warn);
	}

	.tire-pill.bad .p {
		color: var(--car-bad);
	}

	.tire-pill .meta {
		font-size: 0.62rem;
		color: var(--car-dim);
		margin-top: 1px;
	}

	.body-status {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.72rem;
		font-weight: 500;
		padding: 0.32rem 0.5rem;
		border-radius: 0.56rem;
		margin-bottom: 0.3rem;
		flex-shrink: 0;
	}

	.body-status span {
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		overflow: hidden;
	}

	.body-status.ok {
		background: var(--car-ok-soft);
		color: var(--car-ok);
	}

	.body-status.warn {
		background: var(--car-warn-soft);
		color: var(--car-warn);
	}

	.body-status.bad {
		background: var(--car-bad-soft);
		color: var(--car-bad);
	}

	.cover-ctrl {
		display: inline-flex;
		background: rgba(0, 0, 0, 0.28);
		border: 1px solid rgba(255, 255, 255, 0.08);
		border-radius: 0.5rem;
		padding: 2px;
		gap: 2px;
		flex-shrink: 0;
	}

	.cover-ctrl button {
		font-size: 0.66rem;
		font-weight: 500;
		padding: 0.14rem 0.5rem;
		border-radius: 0.38rem;
		color: var(--car-dim);
		transition: all 130ms ease;
	}

	.cover-ctrl button.sel {
		background: rgba(255, 255, 255, 0.16);
		color: #fff;
	}

	.cover-ctrl button.sel.open {
		background: rgba(245, 190, 79, 0.24);
		color: #ffd67a;
	}

	/* ================= PANEL 3: CHARGING ================= */
	.time-range {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		flex-shrink: 0;
	}

	.time-input {
		background: rgba(0, 0, 0, 0.32);
		border: 1px solid rgba(255, 255, 255, 0.14);
		border-radius: 0.45rem;
		padding: 0.14rem 0.3rem;
		font-size: 0.72rem;
		font-weight: 600;
		color: #fff;
		width: 4.5rem;
		text-align: center;
		color-scheme: dark;
	}

	.time-input:focus {
		outline: none;
		border-color: var(--car-ev);
	}

	/* ================= PANEL 4: DRIVING ================= */
	.split-bar {
		display: flex;
		height: 0.5rem;
		border-radius: 99px;
		overflow: hidden;
		background: rgba(255, 255, 255, 0.08);
		margin: 0.25rem 0 0.3rem;
		flex-shrink: 0;
	}

	.split-bar i {
		display: block;
		height: 100%;
	}

	.split-bar .ev {
		background: linear-gradient(90deg, #2b9cff, #63dbff);
	}

	.split-bar .fuel {
		background: linear-gradient(90deg, #e08338, #f7bd72);
	}

	.split-legend {
		display: flex;
		justify-content: space-between;
		font-size: 0.7rem;
		color: var(--car-dim);
		margin-bottom: 0.35rem;
		flex-shrink: 0;
	}

	.split-legend span {
		display: inline-flex;
		align-items: center;
		gap: 0.2rem;
	}

	/* ================= PANEL 5: LOCATION ================= */
	.map-card {
		position: relative;
		display: block;
		width: 100%;
		height: 6.5rem;
		margin-bottom: 0.38rem;
		padding: 0;
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 0.8rem;
		overflow: hidden;
		background: linear-gradient(150deg, #1b313a 0%, #11222b 100%);
	}

	.map-cta {
		position: absolute;
		right: 0.45rem;
		bottom: 0.45rem;
		z-index: 2;
		font-size: 0.65rem;
		font-weight: 600;
		padding: 0.18rem 0.5rem;
		border-radius: 99px;
		background: rgba(10, 18, 26, 0.78);
		backdrop-filter: blur(6px);
		border: 1px solid rgba(255, 255, 255, 0.16);
		color: #fff;
	}

	/* ================= PANEL 6: SERVICE ================= */
	.health-pills {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.38rem;
		margin-bottom: 0.38rem;
		flex-shrink: 0;
	}

	.health-pill {
		background: rgba(0, 0, 0, 0.2);
		border: 1px solid rgba(255, 255, 255, 0.06);
		border-radius: 0.62rem;
		padding: 0.38rem 0.5rem;
	}

	.health-pill .top {
		display: flex;
		justify-content: space-between;
		gap: 0.3rem;
		font-size: 0.65rem;
		color: var(--car-dim);
		margin-bottom: 0.26rem;
		height: auto;
	}

	.health-pill .top b {
		color: var(--car-ok);
		font-weight: 650;
		white-space: nowrap;
	}

	.health-pill.warn .top b {
		color: var(--car-warn);
	}

	.health-pill.bad .top b {
		color: var(--car-bad);
	}

	.mini-bar {
		height: 4px;
		border-radius: 99px;
		background: rgba(255, 255, 255, 0.09);
		overflow: hidden;
	}

	.mini-bar > i {
		display: block;
		height: 100%;
		background: var(--car-ok);
		border-radius: 99px;
	}

	.health-pill.warn .mini-bar > i {
		background: var(--car-warn);
	}

	.health-pill.bad .mini-bar > i {
		background: var(--car-bad);
	}

	/* ================= FOOTER ================= */
	.foot {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		margin-top: 0.65rem;
		color: var(--car-muted);
		font-size: 0.69rem;
		flex-shrink: 0;
	}

	/* ================= COMPACT MINI MODE & POPUP ================= */
	.geely-card-shell.compact-card {
		padding: 0.78rem 0.88rem;
		gap: 0.55rem;
	}

	.compact-head {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		min-width: 0;
	}

	.compact-title-btn {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		flex: 1;
		min-width: 0;
		text-align: left;
		padding: 0;
	}

	.compact-title-btn h1 {
		margin: 0;
		font-size: 0.98rem;
		font-weight: 650;
		line-height: 1.15;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.car-emblem.sm {
		width: 1.95rem;
		height: 1.95rem;
		border-radius: 0.65rem;
	}

	.iconbtn.sm {
		width: 1.85rem;
		height: 1.85rem;
	}

	.compact-head-right {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		flex-shrink: 0;
	}

	.mini-alert {
		width: 1.7rem;
		height: 1.7rem;
		border-radius: 50%;
		display: grid;
		place-items: center;
		border: 1px solid var(--car-border);
	}

	.mini-alert.warn {
		background: var(--car-warn-soft);
		border-color: rgba(245, 190, 79, 0.45);
		color: var(--car-warn);
	}

	.mini-alert.bad {
		background: var(--car-bad-soft);
		border-color: rgba(255, 107, 107, 0.45);
		color: var(--car-bad);
	}

	.compact-body {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
		align-items: center;
		gap: 0.65rem;
		width: 100%;
		padding: 0.55rem 0.68rem;
		border-radius: 0.95rem;
		background:
			radial-gradient(
				ellipse 65% 65% at 28% 60%,
				var(--hero-glow, rgba(76, 201, 255, 0.2)),
				transparent 75%
			),
			var(--car-surface);
		border: 1px solid var(--car-border);
		text-align: left;
		transition: border-color 140ms ease;
	}

	.compact-body:hover {
		border-color: var(--car-border-hi);
	}

	.compact-car {
		height: 5.5rem;
		min-width: 0;
	}

	.compact-stats {
		display: flex;
		flex-direction: column;
		gap: 0.36rem;
		min-width: 0;
	}

	.compact-range {
		display: flex;
		align-items: baseline;
		gap: 0.22rem;
	}

	.compact-range .num {
		font-size: 1.55rem;
		font-weight: 300;
		letter-spacing: -0.03em;
		line-height: 1;
	}

	.compact-range .unit {
		font-size: 0.72rem;
		color: var(--car-dim);
	}

	.compact-bar-row {
		display: flex;
		flex-direction: column;
		gap: 0.16rem;
	}

	.compact-bar-lbl {
		display: flex;
		align-items: center;
		gap: 0.24rem;
		font-size: 0.7rem;
	}

	.compact-bar-lbl .dim {
		margin-left: auto;
	}

	.compact-dock {
		margin-top: 0;
	}

	.compact-qbtn {
		padding: 0.48rem 0.15rem;
		font-size: 0.65rem;
	}

	.compact-driving {
		margin-top: 0;
		padding: 0.5rem 0.7rem;
		font-size: 0.78rem;
	}

	.popup-backdrop {
		position: fixed;
		inset: 0;
		z-index: 9999;
		background: rgba(4, 9, 14, 0.78);
		backdrop-filter: blur(8px);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 1rem;
		overflow-y: auto;
	}

	.popup-studio {
		border-radius: var(--ha-card-border-radius, 18px);
	}

	.popup-dialog {
		width: min(1240px, 100%);
		max-height: calc(100dvh - 2rem);
		overflow-y: auto;
		box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65);
	}

	.nav-link {
		text-decoration: none;
	}

	.alerts-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-top: 0.5rem;
	}

	.alert-banner {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.36rem 0.68rem;
		border-radius: 0.65rem;
		font-size: 0.74rem;
		font-weight: 550;
		flex: 1 1 14rem;
	}

	.alert-banner.warn {
		background: var(--car-warn-soft);
		border: 1px solid rgba(245, 190, 79, 0.42);
		color: var(--car-warn);
	}

	.alert-banner.bad {
		background: var(--car-bad-soft);
		border: 1px solid rgba(255, 107, 107, 0.45);
		color: var(--car-bad);
	}

	.kpi-strip {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(7.5rem, 1fr));
		gap: 0.38rem;
		margin-bottom: 0.4rem;
		flex-shrink: 0;
	}

	.kpi-box {
		background: rgba(0, 0, 0, 0.2);
		border: 1px solid rgba(255, 255, 255, 0.06);
		border-radius: 0.62rem;
		padding: 0.38rem 0.5rem;
	}

	.kpi-box .lbl {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		font-size: 0.62rem;
		color: var(--car-dim);
	}

	.tariff-badge {
		display: inline-block;
		padding: 0.04rem 0.32rem;
		border-radius: 4px;
		font-size: 0.58rem;
		font-weight: 700;
		letter-spacing: 0.03em;
		background: rgba(255, 169, 77, 0.18);
		color: #ffb86c;
	}

	.tariff-badge.low {
		background: rgba(91, 224, 157, 0.18);
		color: var(--car-ok);
	}

	/* Climate Presets */
	.preset-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-top: 0.1rem;
	}

	.preset-btn {
		flex: 1 1 0;
		min-width: 0;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.35rem;
		padding: 0.36rem 0.55rem;
		border-radius: 0.55rem;
		border: 1px solid var(--car-border);
		background: rgba(255, 255, 255, 0.04);
		color: var(--car-dim);
		font-size: 0.72rem;
		font-weight: 600;
		cursor: pointer;
		transition: all 140ms ease;
	}

	.preset-btn:hover:not(:disabled) {
		border-color: var(--car-border-hi);
		color: inherit;
	}

	.preset-btn.active.heat {
		background: var(--car-heat-soft);
		border-color: rgba(255, 126, 71, 0.5);
		color: #ffb18d;
	}

	.preset-btn.active.cool {
		background: var(--car-cool-soft);
		border-color: var(--car-ev-border);
		color: var(--car-ev);
	}

	.preset-btn.active {
		background: var(--car-ev-soft);
		border-color: var(--car-ev-border);
		color: var(--car-ev);
	}

	.theme-light .preset-btn {
		background: rgba(255, 255, 255, 0.72);
		color: #0f172a;
	}

	.theme-light .preset-btn.active.heat {
		background: var(--car-heat-soft);
		color: var(--car-heat);
	}

	/* Charge & V2L Limit Sliders */
	.limit-ctrl {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		min-width: 0;
	}

	.limit-slider {
		width: 6.2rem;
		accent-color: var(--car-ev);
		cursor: pointer;
	}

	.kpi-box .val {
		font-size: 0.78rem;
		font-weight: 650;
		margin-top: 0.12rem;
		white-space: nowrap;
	}

	.kpi-box .val.ev {
		color: var(--car-ev);
	}

	/* ================= LIGHT THEME ================= */
	.geely-card-shell.theme-light {
		--car-ev: #0284c7;
		--car-ev-soft: rgba(2, 132, 199, 0.12);
		--car-ev-border: rgba(2, 132, 199, 0.35);
		--car-fuel: #d97706;
		--car-fuel-soft: rgba(217, 119, 6, 0.12);
		--car-ok: #059669;
		--car-ok-soft: rgba(5, 150, 105, 0.12);
		--car-warn: #b45309;
		--car-warn-soft: rgba(245, 158, 11, 0.14);
		--car-bad: #dc2626;
		--car-bad-soft: rgba(220, 38, 38, 0.12);
		--car-heat: #ea580c;
		--car-heat-soft: rgba(234, 88, 12, 0.16);
		--car-cool-soft: rgba(2, 132, 199, 0.16);
		--car-surface: rgba(15, 23, 42, 0.045);
		--car-surface-hover: rgba(15, 23, 42, 0.085);
		--car-border: rgba(15, 23, 42, 0.1);
		--car-border-hi: rgba(15, 23, 42, 0.2);
		--car-dim: rgba(15, 23, 42, 0.62);
		--car-muted: rgba(15, 23, 42, 0.45);
		background: linear-gradient(160deg, #f8fafc 0%, #eef2f6 100%);
		border-color: rgba(15, 23, 42, 0.12);
		color: #0f172a;
	}

	.theme-light .chip,
	.theme-light .quick-btn,
	.theme-light .tire-pill .p,
	.theme-light .gauge-top b,
	.theme-light .range-split-mini strong {
		color: #0f172a;
	}

	.theme-light .hero-badge-tl,
	.theme-light .plug-beacon {
		background: rgba(255, 255, 255, 0.86);
		color: #0f172a;
	}

	.theme-light .plug-beacon {
		color: var(--car-ev);
	}

	.theme-light .climate-hero,
	.theme-light .seat-card,
	.theme-light .tire-pill,
	.theme-light .kpi-box,
	.theme-light .health-pill {
		background: rgba(255, 255, 255, 0.72);
		border-color: rgba(15, 23, 42, 0.09);
	}

	.theme-light .seg-mini,
	.theme-light .cover-ctrl,
	.theme-light .time-input {
		background: rgba(15, 23, 42, 0.07);
		color: #0f172a;
		color-scheme: light;
	}

	.theme-light .seg-mini button.sel,
	.theme-light .cover-ctrl button.sel {
		background: #ffffff;
		color: #0f172a;
		box-shadow: 0 1px 2px rgba(15, 23, 42, 0.12);
	}

	.theme-light .seat-ctrl.heat .seg-mini button.sel.lvl {
		background: var(--car-heat-soft);
		color: var(--car-heat);
		box-shadow: inset 0 0 0 1px rgba(234, 88, 12, 0.45);
	}

	.theme-light .seat-ctrl.vent .seg-mini button.sel.lvl {
		background: var(--car-cool-soft);
		color: var(--car-ev);
		box-shadow: inset 0 0 0 1px rgba(2, 132, 199, 0.45);
	}

	.theme-light .tariff-badge {
		color: var(--car-warn);
	}

	.theme-light .bar,
	.theme-light .split-bar,
	.theme-light .mini-bar {
		background: rgba(15, 23, 42, 0.1);
	}

	.theme-light .kv {
		border-bottom-color: rgba(15, 23, 42, 0.08);
	}

	.theme-light .toggle {
		background: rgba(15, 23, 42, 0.22);
	}

	.theme-light .toggle.on {
		background: var(--car-ev);
	}

	.theme-light .toggle.heat.on {
		background: var(--car-heat);
	}

	/* ================= MODERN v2.0 GLASS STYLE ================= */
	@keyframes chargeShimmer {
		0% {
			transform: translateX(-120%);
		}
		100% {
			transform: translateX(220%);
		}
	}

	.bar i.ev.charging {
		position: relative;
		overflow: hidden;
	}

	.bar i.ev.charging::after {
		content: '';
		position: absolute;
		inset: 0;
		width: 55%;
		background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.55), transparent);
		animation: chargeShimmer 2s infinite linear;
	}

	.tire-pill {
		text-align: inherit;
		cursor: pointer;
		transition: border-color 140ms ease, transform 140ms ease;
	}

	.tire-pill:hover {
		border-color: var(--car-ev-border);
	}

	.spark-card {
		background: rgba(0, 0, 0, 0.22);
		border: 1px solid rgba(255, 255, 255, 0.06);
		border-radius: 0.78rem;
		padding: 0.45rem 0.6rem 0.35rem;
	}

	.theme-light .spark-card {
		background: rgba(255, 255, 255, 0.72);
		border-color: rgba(15, 23, 42, 0.09);
	}

	.spark-head {
		display: flex;
		justify-content: space-between;
		font-size: 0.66rem;
		color: var(--car-dim);
		margin-bottom: 0.25rem;
	}

	.spark-head .ev {
		color: var(--car-ev);
		font-weight: 650;
		font-variant-numeric: tabular-nums;
	}

	.spark-svg {
		display: block;
		width: 100%;
		height: 2.8rem;
		overflow: visible;
	}

	.geely-card-shell.style-modern {
		background:
			radial-gradient(750px 380px at 18% -8%, rgba(56, 189, 248, 0.14), transparent 60%),
			radial-gradient(620px 340px at 88% 0%, rgba(99, 102, 241, 0.11), transparent 55%),
			#070b11;
		border-radius: 1.65rem;
		padding: 1.05rem 1.15rem 1rem;
		border-color: rgba(255, 255, 255, 0.09);
		box-shadow: 0 22px 54px rgba(0, 0, 0, 0.42);
	}

	.geely-card-shell.style-modern.theme-light {
		background:
			radial-gradient(750px 380px at 18% -8%, rgba(2, 132, 199, 0.11), transparent 60%),
			radial-gradient(620px 340px at 88% 0%, rgba(99, 102, 241, 0.08), transparent 55%),
			#eef2f7;
		border-color: rgba(15, 23, 42, 0.1);
		box-shadow: 0 14px 36px rgba(15, 23, 42, 0.08);
	}

	.style-modern .layout {
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.style-modern .left {
		display: grid;
		grid-template-columns: minmax(17rem, 5fr) minmax(0, 7fr);
		gap: 0.9rem 1.25rem;
		align-items: center;
		padding: 1rem 1.2rem;
		border-radius: 1.4rem;
		background: rgba(15, 22, 33, 0.76);
		border: 1px solid var(--car-border);
		backdrop-filter: blur(18px);
		-webkit-backdrop-filter: blur(18px);
	}

	.style-modern.theme-light .left {
		background: rgba(255, 255, 255, 0.82);
	}

	.style-modern .energy-card {
		grid-column: 1;
		grid-row: 1;
		background: transparent;
		border: 0;
		padding: 0;
	}

	.style-modern .hero-stage {
		grid-column: 2;
		grid-row: 1;
		height: 14.5rem;
		max-height: none;
		border: 0;
		background:
			radial-gradient(ellipse 68% 36% at 50% 82%, var(--hero-glow, rgba(56, 189, 248, 0.28)), transparent 74%);
	}

	.style-modern .actions-dock {
		grid-column: 1 / -1;
		grid-template-columns: repeat(auto-fit, minmax(4.6rem, 1fr));
		gap: 0.45rem;
		padding-top: 0.25rem;
	}

	.style-modern .quick-btn {
		border-radius: 0.95rem;
		padding: 0.55rem 0.25rem;
	}

	.style-modern .quick-btn:hover:not(:disabled) {
		transform: translateY(-2px);
	}

	.style-modern .bento {
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 0.85rem;
	}

	.style-modern .panel {
		position: relative;
		border-radius: 1.35rem;
		padding: 0.9rem 0.95rem;
		background: rgba(15, 22, 33, 0.76);
		backdrop-filter: blur(18px);
		-webkit-backdrop-filter: blur(18px);
	}

	.style-modern.theme-light .panel {
		background: rgba(255, 255, 255, 0.84);
	}

	.style-modern .climate-panel {
		overflow: hidden;
	}

	.style-modern .climate-panel::before {
		content: '';
		position: absolute;
		top: -3.5rem;
		right: -3.5rem;
		width: 11rem;
		height: 11rem;
		border-radius: 50%;
		background: var(--climate-glow, transparent);
		filter: blur(36px);
		pointer-events: none;
		transition: background 450ms ease;
	}

	@container (max-width: 1080px) {
		.style-modern .bento {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@container (max-width: 760px) {
		.style-modern .left {
			display: flex;
			flex-direction: column;
			padding: 0.85rem;
		}

		.style-modern .hero-stage {
			width: 100%;
			height: 10.5rem;
		}

		.style-modern .actions-dock {
			width: 100%;
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.style-modern .bento {
			grid-template-columns: 1fr;
		}
	}

	/* ================= MEDIUM CONTAINER (2-col bento) ================= */
	@container (max-width: 1080px) {
		.layout {
			grid-template-columns: clamp(16.5rem, 34%, 22rem) 1fr;
			gap: 0.65rem;
		}

		.bento {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.55rem;
		}
	}

	/* ================= NARROW CONTAINER / PHONE ================= */
	@container (max-width: 760px) {
		.layout {
			display: flex;
			flex-direction: column;
		}

		.hero-stage {
			height: 10.5rem;
			max-height: none;
		}

		.bento {
			grid-template-columns: 1fr;
		}

		.map-card {
			height: 8rem;
		}

		.foot {
			flex-direction: column;
			gap: 0.2rem;
		}
	}
</style>
