<script lang="ts" module>
	/* Shadow roots ignore @property and @font-face, so both go on the document once */
	const ROOM_VARS = { '--gs-wall': '#7fa9c4', '--gs-glow': '#d3e6f0', '--gs-floor': '#a9c8da' };
	const FONT =
		'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..800&display=swap';
	let ready = false;

	function prepareDocument() {
		if (ready) return;
		ready = true;
		for (const [name, initialValue] of Object.entries(ROOM_VARS)) {
			try {
				CSS.registerProperty({ name, syntax: '<color>', inherits: true, initialValue });
			} catch {
				/* registered already, or unsupported: colours then change without a fade */
			}
		}
		const link = document.createElement('link');
		link.rel = 'stylesheet';
		link.href = FONT;
		document.head.append(link);
	}
</script>

<script lang="ts">
	/**
	 * The Studio layout: the car stands in a room lit in its own paint, with one
	 * giant number behind it and seven views in a dock. GeelyCard owns the data
	 * and the service calls; this only draws them.
	 */
	import { onMount, tick } from 'svelte';
	import {
		OPENING_NAMES,
		openParts,
		type CarKey,
		type CarModel,
		type CarSelect,
		type Opening,
		type OpenPart,
		type Tire
	} from '../carModel';
	import type { CarAction, CarActionCall } from '../carActions';
	import type { CarColorId, CarModelId } from '../carColors';
	import type { ChargingCostResult } from '../tariff';
	import type { LangCode } from '../i18n';
	import type { SmartAlert } from '../alerts';
	import type { GeelyCardConfig, PanelId } from '../types';
	import type { ResolvedUnits } from '../units';
	import { bodyOf, climateRoom, customBody, studioColors, studioPaint, type Body } from '../studio/look';
	import { studioTranslator, type StudioKey } from '../studio/strings';

	export interface StudioFormat {
		num: (v: number | undefined, digits?: number) => string;
		dist: (v: number | undefined, key: CarKey, digits?: number) => string;
		speed: (v: number | undefined, key: CarKey) => string;
		temp: (v: number | undefined, key: CarKey, digits?: number) => string;
		press: (v: number | undefined, key: CarKey) => string;
		alt: (v: number | undefined) => string;
		vol: (v: number | undefined) => string;
		money: (v: number, currency: string) => string;
		clock: (ms: number | undefined) => string;
		duration: (minutes: number | undefined) => string;
		ago: (ms: number | undefined) => string;
	}

	export interface StudioActions {
		tap: (key: CarAction) => Promise<boolean>;
		toggle: (key: CarKey) => Promise<boolean>;
		seat: (seat: CarSelect, option: string) => void;
		cover: (key: 'all_windows' | 'sunroof' | 'sunshade', open: boolean) => void;
		time: (key: 'scheduled_charging_start' | 'scheduled_charging_end', value: string) => void;
		preset: (preset: string) => void;
		presetLabel: (preset: string) => string;
		target: (value: number, commit: boolean) => void;
		limit: (kind: 'charge' | 'discharge', entityId: string | undefined, value: number) => void;
		refresh: () => Promise<boolean>;
		moreInfo: (key: CarKey) => void;
		setup: () => void;
		look: (prefs: Pick<GeelyCardConfig, 'color' | 'theme'>) => void;
		close?: () => void;
	}

	let {
		car,
		config,
		model,
		lang,
		t,
		units,
		night,
		locked,
		actions,
		actionOrder,
		actionLabel,
		pending,
		busy,
		alerts,
		error,
		targetTemp,
		tempRange,
		cost,
		doneAt,
		zoneName,
		address,
		navigateUrl,
		split,
		scheduledTrip,
		packText,
		fmt,
		act,
		showHeader = true,
		showStatus = true,
		preview = false
	}: {
		car: CarModel;
		config: GeelyCardConfig;
		model: CarModelId;
		lang: LangCode;
		t: (key: string) => string;
		units: ResolvedUnits;
		night: boolean;
		locked: boolean;
		actions: Partial<Record<CarAction, CarActionCall>>;
		actionOrder: readonly CarAction[];
		actionLabel: (key: CarAction) => string;
		pending: CarAction | undefined;
		busy: Record<string, boolean>;
		alerts: SmartAlert[];
		error: string | undefined;
		targetTemp: number;
		tempRange: { min: number; max: number; step: number };
		cost: ChargingCostResult | undefined;
		doneAt: number | undefined;
		zoneName: string | undefined;
		address: string | undefined;
		navigateUrl: string | undefined;
		split: { battery: number; fuel: number; share: number } | undefined;
		scheduledTrip: string | undefined;
		packText: string | undefined;
		fmt: StudioFormat;
		act: StudioActions;
		showHeader?: boolean;
		showStatus?: boolean;
		/** A still picture for the Setup Wizard: no entrance, no input */
		preview?: boolean;
	} = $props();

	type View = 'overview' | PanelId;

	// prettier-ignore
	const ICONS = {
		car: '<path d="M3 15v-3l2.5-1L8 7h7l4 4 2 1v3h-2M9 15h6M3 15h2"/><circle cx="7" cy="15.5" r="2"/><circle cx="17" cy="15.5" r="2"/>',
		temp: '<path d="M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0zM12 9v8"/>',
		bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
		door: '<path d="M5 20V11l6-7h8v16zM5 12h14M14 15.5h2"/>',
		road: '<path d="M8 4 4 20M16 4l4 16M12 5v2M12 11v2M12 17v2"/>',
		pin: '<path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
		tool: '<path d="M15 4a5 5 0 0 0-5 6.500L4 16.500 7.500 20l6-6A5 5 0 0 0 20 9l-3 2-3-3z"/>',
		lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
		open: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.600-1.700"/>',
		fan: '<circle cx="12" cy="12" r="1.600"/><path d="M12 10.400C10 7 11 4 14 4c2 0 2 3-2 6.400M13.600 12c3.400-2 6.400-1 6.400 2 0 2-3 2-6.400-2M12 13.600c2 3.400 1 6.400-2 6.400-2 0-2-3 2-6.400M10.400 12C7 14 4 13 4 10c0-2 3-2 6.400 2"/>',
		def: '<path d="M3 13C5 5 19 5 21 13zM8 16c-1 1.500 1 2.500 0 4M12 16c-1 1.500 1 2.500 0 4M16 16c-1 1.500 1 2.500 0 4"/>',
		seat: '<path d="M7 4c-1 4 1 6 1 10h8a2 2 0 0 1 2 2v3H8M8 14v5M13 4c-1 1.500 1 2.500 0 4M17 4c-1 1.500 1 2.500 0 4"/>',
		wind: '<path d="M3 9h11a2.500 2.500 0 1 0-2.500-2.500M3 13h15a2.500 2.500 0 1 1-2.500 2.500M3 17h7"/>',
		trunk: '<path d="M3 17v-4l3-1 3-4h6l5-5M20 12v5M3 17h17"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/>',
		find: '<path d="M4 10v4h3l5 4V6L7 10zM16 9c1.300 1.500 1.300 4.500 0 6M19 6.500c3 3 3 8 0 11"/>',
		ref: '<path d="M20 12a8 8 0 1 1-2.500-5.800M20 3v4.500h-4.500"/>',
		sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600 7 7M17 17l1.400 1.400M5.600 18.400 7 17M17 7l1.400-1.400"/>',
		moon: '<path d="M20 14A8.500 8.500 0 0 1 10 4a8.500 8.500 0 1 0 10 10z"/>',
		tune: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
		close: '<path d="M6 6l12 12M18 6 6 18"/>'
	} as const;
	type Icon = keyof typeof ICONS;

	const ACTION_ICONS: Record<CarAction, Icon> = {
		lock: 'open', climate: 'fan', defrost: 'def', seat: 'seat', ventilate: 'wind',
		trunk: 'trunk', frunk: 'car', find: 'find', charging: 'bolt'
	};

	const still = () =>
		preview || (window.matchMedia?.('(prefers-reduced-motion:reduce)').matches ?? false);

	let s = $derived(studioTranslator(lang));
	/** Lower case mid-sentence, except in German, whose nouns keep their capital */
	const low = (text: string) => (lang === 'de' ? text : text.charAt(0).toLocaleLowerCase(lang) + text.slice(1));
	const cap = (text: string) => text.charAt(0).toLocaleUpperCase(lang) + text.slice(1);
	const fixed = (v: number, digits: number) =>
		new Intl.NumberFormat(lang, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);
	const join = (parts: (string | false | undefined)[], by = ', ') => parts.filter(Boolean).join(by);
	const dist = (v: number | undefined, key: CarKey, digits = 0) =>
		v === undefined ? '' : `${fmt.dist(v, key, digits)} ${units.distance}`;
	const deg = (v: number | undefined, key: CarKey, digits = 0) =>
		v === undefined ? '' : `${fmt.temp(v, key, digits)}°`;

	/* views: only those with something to show */
	let has = $derived<Record<PanelId, boolean>>({
		climate: Boolean(car.ids.climate) || car.inside !== undefined || car.outside !== undefined,
		charging: car.battery !== undefined,
		body: true,
		driving: split !== undefined || car.averageConsumption !== undefined || car.fuelConsumption !== undefined || car.tripA !== undefined,
		location: car.lat !== undefined || zoneName !== undefined,
		service: [car.daysToService, car.distanceToService, car.oilHealth, car.battery12v, car.voltage12v, car.totalKm].some((v) => v !== undefined)
	});
	const VIEWS: readonly [View, StudioKey, Icon][] = [
		['overview', 'overview', 'car'],
		['climate', 'climate', 'temp'],
		['charging', 'charging', 'bolt'],
		['body', 'doors', 'door'],
		['driving', 'driving', 'road'],
		['location', 'map', 'pin'],
		['service', 'service', 'tool']
	];
	let views = $derived(
		VIEWS.filter(([id]) => id === 'overview' || (has[id] && !config.hidden_panels?.includes(id)))
	);
	let chosen = $state<View>('overview');
	let view = $derived<View>(views.some(([id]) => id === chosen) ? chosen : 'overview');

	/* the car and its room */
	let paint = $derived(studioPaint(model, config.color));
	let colors = $derived(studioColors(model));
	let side = $derived(config.image || paint.side);
	let top = $derived(config.top_image || paint.top);
	let ownBody = $state<Body | undefined>();
	let body = $derived<Body>(config.image && ownBody ? ownBody : bodyOf(model));
	let wheels = $derived(config.image ? undefined : body.wheels);
	let wheelSkin = $derived(
		wheels &&
			`width:${(wheels.r / 3.6).toFixed(3)}%;background-size:${(36000 / wheels.r).toFixed(2)}% auto;background-position:${(((wheels.front[0] - wheels.r) / (720 - 2 * wheels.r)) * 100).toFixed(2)}% ${(((wheels.front[1] - wheels.r) / (body.h - 2 * wheels.r)) * 100).toFixed(2)}%`
	);
	const wheelAt = ([x, y]: readonly [number, number], r: number) =>
		`left:${(((x - r) / 720) * 100).toFixed(2)}%;top:${(((y - r) / body.floor) * 100).toFixed(2)}%`;

	let celsius = $derived(tempRange.max > 45 ? ((targetTemp - 32) * 5) / 9 : targetTemp);
	let room = $derived(view === 'climate' ? climateRoom(celsius, night) : night ? paint.night : paint.day);
	let pale = $derived(!night && view !== 'climate' && Boolean(paint.pale));
	let slow = $state(false);
	let finding = $state(false);
	let entering = $state(false);

	/* the giant number */
	let big = $derived.by((): { value: string; unit: string } => {
		switch (view) {
			case 'overview':
				return car.totalRange !== undefined
					? { value: fmt.dist(car.totalRange, 'combined_range'), unit: `${units.distance}\n${s('total')}` }
					: car.battery !== undefined
						? { value: fmt.num(car.battery), unit: `%\n${s('battery')}` }
						: { value: '', unit: '' };
			case 'climate':
				return car.ids.climate
					? { value: `${fixed(targetTemp, 1)}°`, unit: '' }
					: { value: deg(car.inside, 'interior_temperature', 1), unit: '' };
			case 'charging':
				return { value: fmt.num(car.battery), unit: `%\n${s('battery')}` };
			case 'driving':
				return car.averageConsumption !== undefined
					? { value: fmt.num(car.averageConsumption, 1), unit: `kWh\n${s('per100')}` }
					: car.fuelConsumption !== undefined
						? { value: fmt.num(car.fuelConsumption, 1), unit: `l\n${s('per100')}` }
						: { value: '', unit: '' };
			case 'service':
				return car.daysToService !== undefined
					? { value: fmt.num(car.daysToService), unit: s('days_to') }
					: car.distanceToService !== undefined
						? { value: fmt.dist(car.distanceToService, 'distance_to_service'), unit: `${units.distance}\n${s('to_service')}` }
						: { value: '', unit: '' };
			default:
				return { value: '', unit: '' };
		}
	});
	/** In the charging view the second digit is a little smaller */
	let digits = $derived(
		view === 'charging' && big.value.length > 1 ? [big.value[0], big.value.slice(1)] : [big.value, '']
	);

	let app = $state<HTMLElement>()!;
	let stage = $state<HTMLElement>()!;
	let num = $state<HTMLElement>()!;
	let numUnit = $state<HTMLElement>()!;
	let carEl = $state<HTMLElement>()!;
	let sideEl = $state<HTMLImageElement>()!;
	let panelEl = $state<HTMLElement>()!;
	let width = $state(0);
	let height = $state(0);
	let stageH = $state(0);
	let fonts = $state(0);
	let pinY = $state(0);
	let small = $derived(width > 0 && width < 1000);
	let huge = $derived(width >= 1700 && height >= 900);

	const shift = () => parseFloat(getComputedStyle(app).getPropertyValue('--sh'));

	/** Sizes the car to the stage, and the number to what is left above it */
	function fit() {
		const w = stage.clientWidth;
		const h = stage.clientHeight;
		if (!w || !h) return;
		const ratio = body.floor / 720;
		const W = Math.min(w * (small ? 0.92 : 0.56), (h * (small ? 1.75 : 1.34) * 258) / body.floor, 900);
		const ch = W * ratio;
		const th = small ? h - 34 : Math.min(h + 44, 640);
		stage.style.setProperty('--W', `${W}px`);
		stage.style.setProperty('--th', `${th}px`);
		stage.style.setProperty('--tw', `${(th * 257) / 533 / 2}px`);
		const decimal = /[.,]/.test(big.value);
		const above = decimal || view === 'service';
		const tail = decimal ? 0.17 : above ? 0.03 : 0;
		const edge = h - 22 - ch + ch * (above ? 0.03 : 0.25);
		num.style.fontSize = '100px';
		numUnit.style.fontSize = '9px';
		const nw = num.offsetWidth || 1;
		const lim = small ? w - 36 : view === 'overview' ? Math.min(w * 0.84, 1180) : (w - 2 * shift() - 40) / 0.92;
		const f = Math.max(40, Math.min((lim / nw) * 100, (edge - 6) / (0.7 + tail)));
		const u = Math.max(13, f * 0.085);
		num.style.fontSize = `${f}px`;
		numUnit.style.fontSize = `${u}px`;
		numUnit.style.setProperty('--um', `${(f * 0.13) / u}em`);
		num.style.top = `${edge - (tail + 0.834) * f}px`;
		app.style.setProperty('--hz', `${stage.offsetTop + h - 22 - ch * 0.16}px`);
		pinY = small ? stage.offsetTop + h * 0.5 : app.clientHeight * 0.46;
	}
	$effect(() => {
		void [big.value, big.unit, view, width, height, stageH, fonts, body, huge, showHeader];
		fit();
	});

	function rise() {
		if (still()) return;
		num.animate(
			[
				{ transform: 'translate(-50%,46%)', opacity: 0 },
				{ transform: 'translate(-50%,0)', opacity: 1 }
			],
			{ duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' }
		);
	}

	onMount(() => {
		prepareDocument();
		void document.fonts?.load('640 100px Archivo').then(() => fonts++, () => {});
		void document.fonts?.ready.then(() => fonts++);
		const loaded = () => fonts++;
		document.fonts?.addEventListener('loadingdone', loaded);
		if (!still()) {
			entering = true;
			rise();
			carEl
				.animate([{ transform: `translateX(${app.clientWidth}px)` }, { transform: 'none' }], {
					duration: 1500,
					easing: 'cubic-bezier(.12,.75,.2,1)'
				})
				.finished.catch(() => {})
				.finally(() => (entering = false));
		}
		return () => document.fonts?.removeEventListener('loadingdone', loaded);
	});

	async function go(next: View) {
		if (next === view) return;
		slow = true;
		chosen = next;
		await tick();
		panelEl.scrollTop = 0;
		rise();
	}

	/** The new colour floods the room from the tapped point */
	function wash(e: MouseEvent, prefs: Pick<GeelyCardConfig, 'color' | 'theme'>) {
		slow = false;
		if (!document.startViewTransition || still()) return act.look(prefs);
		const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
		const x = r.x + r.width / 2;
		const y = r.y + r.height / 2;
		const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
		const css = document.createElement('style');
		css.textContent =
			'::view-transition-old(root),::view-transition-new(root){animation:none;mix-blend-mode:normal}';
		document.head.append(css);
		const vt = document.startViewTransition(async () => {
			act.look(prefs);
			await tick();
			await sideEl.decode().catch(() => {});
		});
		vt.ready
			.then(() =>
				document.documentElement.animate(
					{ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] },
					{ duration: 850, easing: 'cubic-bezier(.6,0,.2,1)', pseudoElement: '::view-transition-new(root)' }
				)
			)
			.catch(() => {});
		void vt.finished.finally(() => css.remove());
	}

	/* what was just sent, or what went wrong */
	let note = $state('');
	let noteTimer: ReturnType<typeof setTimeout> | undefined;
	function sent(ok: boolean) {
		if (!ok) return;
		note = s('sent');
		clearTimeout(noteTimer);
		noteTimer = setTimeout(() => (note = ''), 2200);
	}
	let toast = $derived(error ?? note);

	let findTimer: ReturnType<typeof setTimeout> | undefined;
	async function tap(key: CarAction) {
		const ok = await act.tap(key);
		sent(ok);
		if (ok && key === 'find') {
			finding = true;
			clearTimeout(findTimer);
			findTimer = setTimeout(() => (finding = false), 2800);
		}
	}
	const toggle = async (key: CarKey) => sent(await act.toggle(key));

	/* sentences */
	let zone = $derived(
		zoneName === undefined ? '' : car.zone === 'home' || car.zone === 'not_home' ? low(zoneName) : zoneName
	);
	let openNames = $derived(car.openings.map((key) => t(OPENING_NAMES[key])));
	const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);
	let status = $derived(
		[
			car.connected === false ? t('car_offline') : '',
			car.driving
				? `${t('car_driving')}${car.speed !== undefined ? `, ${fmt.speed(car.speed, 'speed')} ${units.speed}` : ''}`
				: cap(join([car.locked === undefined ? '' : car.allLocked ? t('car_locked') : t('car_unlocked'), zone])),
			locked ? t('car_driving_hint') : '',
			openNames.length ? `${t('car_open')}: ${openNames.join(', ')}` : '',
			car.charging
				? doneAt !== undefined
					? s('charging_until', fmt.clock(doneAt))
					: t('car_charging_now')
				: car.plugged
					? t('car_plugged')
					: car.chargeConnection !== undefined
						? s('not_charging')
						: '',
			car.climateOn ? `${s('climate')} ${fixed(targetTemp, 1)}°` : '',
			car.lowTire !== 'ok' ? t('car_low_tire') : '',
			...alerts.map((a) => t(a.messageKey))
		]
			.filter(Boolean)
			.map(sentence)
			.join(' ')
	);

	/* charging */
	let limitDraft = $state<number | undefined>();
	let v2lDraft = $state<number | undefined>();
	let limit = $derived(limitDraft ?? car.chargeLimit?.value);
	let kwhLeft = $derived(
		car.charging && car.chargePower !== undefined && car.timeToFull !== undefined
			? (car.chargePower * car.timeToFull) / 60
			: undefined
	);
	const fill = (v: number, min: number, max: number) => `--f:${((v - min) / (max - min || 1)) * 100}%`;

	/* top view: leaves hinge at the body's edge, in a 100 x 208 box */
	const DOORS: readonly [Extract<OpenPart, 'fl' | 'fr' | 'rl' | 'rr'>, boolean, number, number, number, Opening][] = [
		['fl', false, 64, 49, 36, 'door_driver'],
		['fr', true, 64, 49, 36, 'door_passenger'],
		['rl', false, 114, 45, 30, 'door_rear_left'],
		['rr', true, 114, 45, 30, 'door_rear_right']
	];
	let open = $derived(new Set(openParts(car)));
	const hitKey = (key: CarKey) => ({
		onclick: () => act.moreInfo(key),
		onkeydown: (e: KeyboardEvent) => {
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				act.moreInfo(key);
			}
		}
	});
	const TYRES: readonly [Tire['position'], string, StudioKey][] = [
		['fl', 'a f', 'tyre_fl'],
		['fr', 'b f', 'tyre_fr'],
		['rl', 'a k', 'tyre_rl'],
		['rr', 'b k', 'tyre_rr']
	];

	/* the map: the same Esri street tiles as the other layouts, filling the room */
	let tiles = $derived.by(() => {
		if (view !== 'location' || car.lat === undefined || car.lon === undefined || !width) return [];
		const z = 16;
		const n = 2 ** z;
		const cx = small ? width / 2 : width / 2 - (huge ? 266 : 212);
		const la = (car.lat * Math.PI) / 180;
		const X = ((car.lon + 180) / 360) * n;
		const Y = ((1 - Math.asinh(Math.tan(la)) / Math.PI) / 2) * n;
		const out: { key: string; style: string; src: string }[] = [];
		for (let x = Math.floor(X - cx / 256); x <= X + (width - cx) / 256; x++)
			for (let y = Math.floor(Y - pinY / 256); y <= Y + (height - pinY) / 256; y++)
				out.push({
					key: `${x}/${y}`,
					style: `left:${cx + (x - X) * 256}px;top:${pinY + (y - Y) * 256}px`,
					src: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${z}/${y}/${((x % n) + n) % n}`
				});
		return out;
	});

	/* service callouts, sized to their words */
	let callouts = $derived.by(() => {
		const texts = [
			car.oilHealth !== undefined ? `${s('oil')} ${fmt.num(car.oilHealth)} %` : '',
			car.battery12v !== undefined ? `12 V ${fmt.num(car.battery12v)} %` : ''
		];
		let x = 44;
		return texts.flatMap((text, i) => {
			if (!text) return [];
			const w = Math.round(14 + 9.6 * text.length);
			const at = { text, x, w, dot: Math.max(x + 20, i ? 206 : 112), y: (i ? 90 : 106) + body.light[1] - 117 };
			x += w + 6;
			return [at];
		});
	});
	let cable = $derived.by(() => {
		const [x, y] = body.port;
		const g = body.floor + 18;
		return `M${x} ${y}C${x + 86} ${y - 8} 700 ${g} 800 ${g}S1100 ${g - 4} 1700 ${g}`;
	});
	let serviceFine = $derived(
		!alerts.length &&
			car.lowTire === 'ok' &&
			(car.oilHealth ?? 100) >= 25 &&
			(car.battery12v ?? 100) >= 50 &&
			(car.daysToService ?? 1) > 0
	);
	let serviceDue = $derived.by(() => {
		const days = car.daysToService === undefined ? '' : `${fmt.num(car.daysToService)} ${t('car_days')}`;
		const far = dist(car.distanceToService, 'distance_to_service');
		return days && far ? s('or_first', days, far) : days || far;
	});
</script>

{#snippet icon(name: Icon)}
	<svg class="i" viewBox="0 0 24 24" aria-hidden="true">{@html ICONS[name]}</svg>
{/snippet}

{#snippet row(label: string, value: string | undefined)}
	{#if value}<div class="row"><span>{label}</span><b>{value}</b></div>{/if}
{/snippet}

{#snippet sw(label: string, key: CarKey)}
	{#if car.ids[key] && car.switches[key] !== undefined}
		<button class="row tg" role="switch" aria-checked={car.switches[key]} disabled={locked || busy[key]} onclick={() => toggle(key)}>
			<span>{label}</span><i></i>
		</button>
	{/if}
{/snippet}

{#snippet seg(label: string, seat: CarSelect | undefined)}
	{#if seat}
		<div class="row">
			<span>{label}</span>
			<div class="seg">
				{#each seat.options as option, n (option)}
					<button aria-pressed={seat.value === option} aria-label="{label}: {n || t('car_off')}" disabled={locked || busy[`seat-${seat.entity_id}`]} onclick={() => act.seat(seat, option)}>{n}</button>
				{/each}
			</div>
		</div>
	{/if}
{/snippet}

{#snippet cover(label: string, key: 'all_windows' | 'sunroof' | 'sunshade', state: string | undefined)}
	{#if car.ids[key] && state !== undefined}
		<div class="row">
			<span>{label}</span>
			<div class="seg w">
				<button aria-pressed={state === 'closed'} disabled={locked || busy[`cover-${key}`]} onclick={() => act.cover(key, false)}>{t('car_closed')}</button>
				<button aria-pressed={state !== 'closed'} disabled={locked || busy[`cover-${key}`]} onclick={() => act.cover(key, true)}>{t('car_open')}</button>
			</div>
		</div>
	{/if}
{/snippet}

{#snippet meter(value: number, label: string)}
	<div>
		<b class="lg">{fmt.num(value)} %</b>
		<div class="bar"><i style:width="{Math.min(100, Math.max(0, value))}%"></i></div>
		{label}
	</div>
{/snippet}

<div
	class="app"
	class:small
	class:wide={!small}
	class:mid={!small && width <= 1280}
	class:tiny={small && width <= 600}
	class:huge
	class:slow
	class:pale
	class:still={preview}
	class:enter={entering}
	class:find={finding}
	class:chg={car.plugged}
	class:flowing={car.charging}
	class:clim={car.climateOn}
	class:bare={!showHeader}
	data-view={view}
	data-time={night ? 'night' : 'day'}
	style:--gs-wall={room[0]}
	style:--gs-glow={room[1]}
	style:--gs-floor={room[2]}
	style:--paint={paint.panel}
	style:--vw="{width / 100}px"
	bind:this={app}
	bind:clientWidth={width}
	bind:clientHeight={height}
>
	<div class="scene"></div>
	<div class="map">
		<div class="tiles">
			{#each tiles as tile (tile.key)}
				<img alt="" style={tile.style} src={tile.src} onerror={(e) => ((e.currentTarget as HTMLElement).hidden = true)} />
			{/each}
		</div>
		{#if car.lat !== undefined}
			<div class="pin" style:top="{pinY}px"><b></b><b></b><img src={top} alt="" /></div>
		{/if}
	</div>

	{#if showHeader}
		<header>
			<div>
				<h1>{car.name}</h1>
				{#if showStatus}<div class="say" aria-live="polite">{status}</div>{/if}
			</div>
			<div class="tools">
				{#if !config.image}
					{#each colors as c (c.id)}
						<button class="sw" aria-pressed={c.id === paint.option.id} aria-label="{s('paint')} {c.name}" title={c.name} style:--c={c.dot} onclick={(e) => wash(e, { color: c.id as CarColorId })}><i></i></button>
					{/each}
				{/if}
				<button class="ic first" aria-label={s(night ? 'day' : 'night')} title={s(night ? 'day' : 'night')} onclick={(e) => wash(e, { theme: night ? 'light' : 'dark' })}>{@render icon(night ? 'sun' : 'moon')}</button>
				{#if car.ids.refresh_data}
					<button class="ic" class:spin={busy.refresh} aria-label={t('car_refresh')} title={join([t('car_refresh'), car.reportedAt !== undefined && `${low(t('car_reported'))} ${fmt.ago(car.reportedAt)}`])} onclick={async () => sent(await act.refresh())}>{@render icon('ref')}</button>
				{/if}
				<button class="ic" aria-label={s('setup')} title={s('setup')} onclick={act.setup}>{@render icon('tune')}</button>
				{#if act.close}
					<button class="ic" aria-label={t('car_close')} title={t('car_close')} onclick={act.close}>{@render icon('close')}</button>
				{/if}
			</div>
		</header>
	{/if}

	<div class="stage" bind:this={stage} bind:clientHeight={stageH}>
		<div class="road">
			{#each [[62, 0.4, 120, 0.8], [74, 0.3, 200, 1.1], [93, 0.5, 260, 0.55], [99, 0.7, 180, 0.4]] as [y, o, a, d] (y)}
				<i style="top:{y}%;--o:{o};--a:{a}px;--d:{d}s;--c:#fff"></i>
			{/each}
		</div>
		<div class="num" bind:this={num}>
			<span>{digits[0]}{#if digits[1]}<span class="d2">{digits[1]}</span>{/if}</span><small bind:this={numUnit}>{big.unit}</small>
		</div>
		<div class="car" bind:this={carEl} style:--img="url({side})" style:--pct="{car.battery ?? 100}%" style:--box="720/{body.floor}" style:--pic="720/{body.h}">
			<div class="shadow"></div>
			<img class="refl" src={side} alt="" />
			<img
				src={side}
				alt={car.name}
				bind:this={sideEl}
				onload={(e) => {
					const im = e.currentTarget as HTMLImageElement;
					if (config.image && im.naturalWidth) ownBody = customBody(im.naturalWidth, im.naturalHeight);
				}}
			/>
			{#if wheels}
				<div class="whl" style="{wheelSkin};{wheelAt(wheels.front, wheels.r)}"></div>
				<div class="whl" style="{wheelSkin};{wheelAt(wheels.rear, wheels.r)}"></div>
			{/if}
			<div class="dim"></div>
			<svg class="ov" viewBox="0 0 720 {body.h}" aria-hidden="true">
				<defs><linearGradient id="gs-beam" x1="1" x2="0"><stop stop-color="#fffbe6" stop-opacity=".95" /><stop offset="1" stop-color="#fffbe6" stop-opacity="0" /></linearGradient></defs>
				<g class="g-beam"><g transform="translate({body.light[0] - 66} {body.light[1] - 117})"><path d="M62 112 L-420 40 L-420 270 L62 122Z" fill="url(#gs-beam)" /><ellipse cx="66" cy="117" rx="34" ry="9" fill="#fff" /></g></g>
				<g class="g-cable" fill="none" stroke-linecap="round"><path d={cable} stroke="#0a1822" stroke-width="7" /><path class="flow" d={cable} stroke="#fff" stroke-width="3" /><circle cx={body.port[0]} cy={body.port[1] - 1} r="11" fill="#0a1822" stroke="#fff" stroke-width="3" /></g>
				<g class="g-air" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M286 78C330 40 380 66 430 44S520 40 566 60" /><path d="M296 82C340 58 390 78 440 60S530 54 572 66" style="animation-delay:-.8s" /><path d="M316 60C360 30 400 48 450 32S520 28 548 48" style="animation-delay:-1.6s" /></g>
				<g class="g-lim">
					{#if limit !== undefined}
						<line x1={limit * 7.2} x2={limit * 7.2} y1="-14" y2={body.floor + 4} stroke="var(--ink)" stroke-width="2" stroke-dasharray="3 6" />
						<g class="lg-pill" transform="translate({limit * 7.2} 0)"><rect class="pill" x="-33" y="-42" width="66" height="29" rx="14.5" /><text class="pt" y="-21.5">{fmt.num(limit)} %</text></g>
					{/if}
					{#if car.battery !== undefined}
						<line x1={car.battery * 7.2} x2={car.battery * 7.2} y1="6" y2={body.floor + 4} stroke="#fff" stroke-width="3" />
					{/if}
				</g>
				<g class="g-call">
					{#each callouts as c (c.text)}
						<path d="M{c.dot} 52V{c.y - 2}" stroke="var(--on)" stroke-width="2" /><circle cx={c.dot} cy={c.y} r="5" fill="var(--on)" /><rect class="pill" x={c.x} y="24" width={c.w} height="29" rx="14.5" /><text class="pt" x={c.x + c.w / 2} y="44.5">{c.text}</text>
					{/each}
				</g>
			</svg>
		</div>

		<div class="top">
			<div class="tv">
				<img src={top} alt={openNames.length ? `${t('car_open')}: ${openNames.join(', ')}` : s('all_closed')} />
				<svg viewBox="0 0 100 208">
					<defs><linearGradient id="gs-sheen" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".22" /><stop offset=".55" stop-color="#fff" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity=".25" /></linearGradient></defs>
					{#each DOORS as [k, right, y, L, a, key] (k)}
						<g transform="{right ? 'translate(100 0) scale(-1 1) ' : ''}translate(8 {y})">
							<g class="leaf" class:open={open.has(k)}>
								<path class="bay" d="M.2 1.500H4.500L5 {L - 1}H.2z" /><path class="sill" d="M4.600 2V{L - 2}" />
								<g class="swing" style="--r:{a}deg">
									<path d="M1 2C0 {L * 0.3} 0 {L * 0.7} 2 {L + 1}L8 {L - 1}V6z" fill="#000" opacity=".22" transform="translate(1.500 2.500)" />
									<path class="gl" d="M3.600 7L7.600 14V{L - 5}L3.800 {L - 1.5}z" />
									<path class="pn" d="M0 0C-1.300 {L * 0.3} -1.300 {L * 0.72} .3 {L}Q2.500 {L + 1} 4.200 {L - 1}L4.400 3Q3 .2 0 0z" />
								</g>
							</g>
							{#if car.ids[key]}
								<rect class="hit" tabindex="0" role="button" aria-label={t(OPENING_NAMES[key])} x="-14" y="0" width="28" height={L} rx="4" {...hitKey(key)} />
							{/if}
						</g>
					{/each}
					<g class="leaf" class:open={open.has('hood')}>
						<path class="bay" d="M14.500 32C16 18 26 8.500 36 7 45 5.500 55 5.500 64 7 74 8.500 84 18 85.500 32z" /><rect x="35" y="10.500" width="30" height="10" rx="2.500" fill="#2a333a" /><path d="M39 13.500H61M39 17H61" stroke="#46525b" stroke-width="1" /><rect x="23.500" y="15" width="8.500" height="7" rx="1.500" fill="#212930" /><circle cx="72" cy="17.500" r="3.300" fill="#212930" stroke="#46525b" stroke-width=".7" />
						<g class="lift" style="--s:1.700;transform-origin:50px 56px"><path d="M13 56C11.500 42 13.500 31 20 27 32 21.500 68 21.500 80 27 86.500 31 88.500 42 87 56 78 51 64 48.500 50 48.500S22 51 13 56z" class="pn" /><path class="sh" d="M13 56C11.500 42 13.500 31 20 27 32 21.500 68 21.500 80 27 86.500 31 88.500 42 87 56 78 51 64 48.500 50 48.500S22 51 13 56z" /><path d="M28 28.500C29 36 27 44 23 50.500M72 28.500C71 36 73 44 77 50.500" fill="none" stroke="#000" stroke-opacity=".18" stroke-width=".8" /></g>
					</g>
					{#if car.ids.hood}
						<rect class="hit" tabindex="0" role="button" aria-label={t('car_hood')} x="14" y="5" width="72" height="44" rx="14" {...hitKey('hood')} />
					{/if}
					<g class="leaf" class:open={open.has('trunk')}>
						<g class="lift" style="--s:.6;transform-origin:50px 178px"><path d="M20 184C16 192 13 202 13 211 13 219 17 223 24 224.500 40 227.500 60 227.500 76 224.500 83 223 87 219 87 211 87 202 84 192 80 184z" fill="#000" opacity=".28" /><path class="pn" d="M21.500 178.500C17.500 186 13.500 196 13 206 13 213.500 17 217.500 24 219 40 222 60 222 76 219 83 217.500 87 213.500 87 206 86.500 196 82.500 186 78.500 178.500 60 177 40 177 21.500 178.500z" /><path class="sh" d="M21.500 178.500C17.500 186 13.500 196 13 206 13 213.500 17 217.500 24 219 40 222 60 222 76 219 83 217.500 87 213.500 87 206 86.500 196 82.500 186 78.500 178.500 60 177 40 177 21.500 178.500z" /><path class="gl" d="M22 191C34 194 66 194 78 191 80.500 195 82 200 82 204.500 66 208.500 34 208.500 18 204.500 18 200 19.500 195 22 191z" /><path d="M18.500 210.500C34 215 66 215 81.500 210.500" fill="none" stroke="#e23a3a" stroke-width="1.700" stroke-linecap="round" /></g>
					</g>
					{#if car.ids.trunk}
						<rect class="hit" tabindex="0" role="button" aria-label={t('car_trunk')} x="12" y="178" width="76" height="29" rx="10" {...hitKey('trunk')} />
					{/if}
					<g class="leaf" class:open={open.has('sunroof')}><rect x="29.500" y="97" width="41.500" height="33" rx="3" fill="#2b3137" /><rect x="33" y="107" width="15.500" height="20" rx="4" fill="#8f969c" /><rect x="52" y="107" width="15.500" height="20" rx="4" fill="#8f969c" /><rect x="36.500" y="121" width="8.500" height="6.500" rx="2.500" fill="#b3b9be" /><rect x="55.500" y="121" width="8.500" height="6.500" rx="2.500" fill="#b3b9be" /><rect x="29.500" y="97" width="41.500" height="33" rx="3" fill="none" stroke="var(--hot)" stroke-width="1.300" /><rect x="29" y="130" width="42.500" height="32.500" rx="3" fill="#0f1418" stroke="#59636b" stroke-width=".8" /></g>
				</svg>
			</div>
			{#each TYRES as [position, cls, label] (position)}
				{@const tyre = car.tires.find((x) => x.position === position)}
				{#if tyre}
					<button class="ty {cls}" class:warn={tyre.level !== 'ok'} onclick={() => act.moreInfo(`tire_pressure_${position}`)}>
						<b>{fmt.press(tyre.pressure, `tire_pressure_${position}`) || '–'}</b>
						<span>{units.pressure}<br />{join([s(label), deg(tyre.temperature, `tire_temperature_${position}`)])}</span>
					</button>
				{/if}
			{/each}
		</div>
	</div>

	<div class="flanks">
		{#if car.battery !== undefined}
			<div class="fl l">
				<b>{fmt.num(car.battery)} %</b>
				<span>{car.electricRange !== undefined ? s('on_battery', dist(car.electricRange, 'electric_range')) : s('battery')}</span>
				<div class="bar"><i style:width="{Math.min(100, car.battery)}%"></i></div>
			</div>
		{/if}
		{#if car.fuelLiters !== undefined || car.fuelPercent !== undefined}
			<div class="fl r">
				<b>{car.fuelLiters !== undefined ? `${fmt.vol(car.fuelLiters)} ${units.volume === 'L' ? 'l' : units.volume}` : `${fmt.num(car.fuelPercent)} %`}</b>
				<span>{car.fuelRange !== undefined ? s('on_fuel', dist(car.fuelRange, 'fuel_range')) : t('car_fuel')}</span>
				{#if car.fuelPercent !== undefined}<div class="bar"><i style:width="{Math.min(100, car.fuelPercent)}%"></i></div>{/if}
			</div>
		{/if}
	</div>

	<div class="acts">
		{#each actionOrder as key (key)}
			{@const action = actions[key]}
			{#if action}
				<button class="act" class:ask={pending === key} aria-pressed={action.active} disabled={locked || busy[key]} onclick={() => tap(key)}>
					{@render icon(key === 'lock' && car.locked ? 'lock' : ACTION_ICONS[key])}
					<span>{pending === key ? t('car_sure') : key === 'ventilate' ? s('ventilate') : actionLabel(key)}</span>
				</button>
			{/if}
		{/each}
	</div>

	<section class="panel" bind:this={panelEl}>
		{#if view === 'climate'}
			<h2>{car.climateOn === undefined ? s('climate') : s(car.climateOn ? 'clim_on' : 'clim_off')}</h2>
			<p>
				{sentence(cap(join([
					car.inside !== undefined && s('cabin', deg(car.inside, 'interior_temperature', 1)) + (car.cabinHumidity !== undefined ? s('humidity', fmt.num(car.cabinHumidity)) : ''),
					car.outside !== undefined && s('outside', deg(car.outside, 'exterior_temperature'))
				])))}
			</p>
			{#if car.ids.climate}
				<input class="temp" type="range" min={tempRange.min} max={tempRange.max} step={tempRange.step} value={targetTemp} disabled={locked} aria-label={s('target')}
					oninput={(e) => { slow = false; act.target(Number(e.currentTarget.value), false); }}
					onchange={(e) => act.target(Number(e.currentTarget.value), true)} />
				{@const presets = car.climatePresets.filter((p) => p.toLowerCase() !== 'none')}
				{#if presets.length}
					<div class="two">
						{#each presets as preset (preset)}
							<button class="btn" class:on={car.climatePreset === preset} disabled={locked || busy[`preset-${preset}`]} onclick={() => act.preset(preset)}>{act.presetLabel(preset)}</button>
						{/each}
					</div>
				{/if}
				{#if car.climateOn !== undefined}
					<button class="row tg" role="switch" aria-checked={car.climateOn} disabled={locked || busy.climate} onclick={() => tap('climate')}><span>{s('climate')}</span><i></i></button>
				{/if}
			{/if}
			{@render seg(`${s('heating')}, ${low(t('car_driver'))}`, car.seatHeatDriver)}
			{@render seg(`${s('heating')}, ${low(t('car_passenger'))}`, car.seatHeatPassenger)}
			{@render seg(`${s('venting')}, ${low(t('car_driver'))}`, car.seatVentDriver)}
			{@render seg(`${s('venting')}, ${low(t('car_passenger'))}`, car.seatVentPassenger)}
			{@render sw(t('car_steering_heat'), 'steering_wheel_heat')}
			{@render sw(t('car_defrost'), 'defrost')}
			{@render sw(t('car_parking_comfort'), 'parking_comfort')}
			{@render sw(t('car_g_clean'), 'g_clean')}
			{@render row(t('car_scheduled_trip'), scheduledTrip)}
		{:else if view === 'charging'}
			<h2>
				{#if car.charging}
					{doneAt === undefined ? t('car_charging_now') : limit !== undefined ? s('until', fmt.num(limit), fmt.clock(doneAt)) : `${t('car_full_at')} ${fmt.clock(doneAt)}`}
				{:else}{car.plugged ? s('stopped') : t('car_unplugged')}{/if}
			</h2>
			<p>
				{#if car.charging && car.timeToFull !== undefined}
					{s('left', fmt.duration(car.timeToFull))}{kwhLeft !== undefined ? s('about', fixed(kwhLeft, 1)) : ''}.
				{:else if car.plugged}{sentence(car.scheduledCharging && car.scheduleStart ? `${t('car_scheduled')} ${car.scheduleStart}` : t('car_plugged'))}{/if}
			</p>
			{#if car.chargeLimit && limit !== undefined}
				{@const lim = car.chargeLimit}
				{#if lim.editable}
					<label class="sl">
						<div><span>{t('car_charge_limit')}</span><b>{fmt.num(limit)} %</b></div>
						<input type="range" min={lim.min} max={lim.max} step={lim.step} value={limit} style={fill(limit, lim.min, lim.max)} disabled={locked || busy['num-charge']}
							oninput={(e) => (limitDraft = Number(e.currentTarget.value))}
							onchange={(e) => { act.limit('charge', lim.entity_id, Number(e.currentTarget.value)); limitDraft = undefined; }} />
					</label>
				{:else}{@render row(t('car_charge_limit'), `${fmt.num(limit)} %`)}{/if}
			{/if}
			{#if actions.charging}
				<button class="btn on gap" disabled={locked || busy.charging} onclick={() => tap('charging')}>{@render icon('bolt')}{s(actions.charging.active ? 'stop' : 'resume')}</button>
			{/if}
			{@render row(t('car_power'), car.chargePower === undefined ? undefined : `${fmt.num(car.chargePower, 2)} kW${car.charging ? (car.dc ? ' DC' : ' AC') : ''}`)}
			{@render row(s('current'), join([car.chargeCurrent !== undefined && `${fmt.num(car.chargeCurrent, 1)} A`, car.chargeVoltage !== undefined && `${fmt.num(car.chargeVoltage)} V`]))}
			{#if cost?.estRemainingCost !== undefined}{@render row(join([t('car_est_cost'), cost.activeTariff && t(cost.activeTariff === 'low' ? 'car_tariff_low' : 'car_tariff_high')]), fmt.money(cost.estRemainingCost, cost.currency))}{/if}
			{#if cost?.meterKwh !== undefined}{@render row(t('car_meter_energy'), join([`${fmt.num(cost.meterKwh, 1)} kWh`, cost.meterCost !== undefined && fmt.money(cost.meterCost, cost.currency)]))}{/if}
			{@render sw(t('car_scheduled_charging'), 'scheduled_charging')}
			{#if car.ids.scheduled_charging_start || car.ids.scheduled_charging_end}
				<div class="row">
					<span>{s('from_to')}</span>
					<div class="seg">
						{#if car.ids.scheduled_charging_start}<input type="time" value={car.scheduleStart ?? ''} disabled={locked || busy['time-scheduled_charging_start']} aria-label={t('car_schedule_start')} onchange={(e) => act.time('scheduled_charging_start', e.currentTarget.value)} />{/if}
						{#if car.ids.scheduled_charging_end}<input type="time" value={car.scheduleEnd ?? ''} disabled={locked || busy['time-scheduled_charging_end']} aria-label={t('car_schedule_end')} onchange={(e) => act.time('scheduled_charging_end', e.currentTarget.value)} />{/if}
					</div>
				</div>
			{/if}
			{#if car.dischargeLimit}
				{@const v2l = car.dischargeLimit}
				{#if v2l.editable}
					<label class="sl v2l">
						<div><span>{t('car_v2l_limit')}</span><b>{fmt.num(v2lDraft ?? v2l.value)} %</b></div>
						<input type="range" min={v2l.min} max={v2l.max} step={v2l.step} value={v2lDraft ?? v2l.value} style={fill(v2lDraft ?? v2l.value, v2l.min, v2l.max)} disabled={locked || busy['num-discharge']}
							oninput={(e) => (v2lDraft = Number(e.currentTarget.value))}
							onchange={(e) => { act.limit('discharge', v2l.entity_id, Number(e.currentTarget.value)); v2lDraft = undefined; }} />
					</label>
				{:else}{@render row(t('car_v2l_limit'), `${fmt.num(v2l.value)} %`)}{/if}
			{/if}
			{@render row(t('car_v2l_discharge'), car.v2lPowerKw === undefined ? undefined : `${fmt.num(car.v2lPowerKw, 2)} kW`)}
			{@render row(t('car_full_battery_range'), dist(car.fullChargeRange, 'range_at_full_charge'))}
			{@render row(t('car_battery_temp_maint'), car.batteryTempMaintenance === undefined ? undefined : t(car.batteryTempMaintenance ? 'car_active' : 'car_standby'))}
			{@render row(t('car_hv_telemetry'), packText)}
		{:else if view === 'body'}
			<h2>{openNames.length > 2 ? s('open_n', openNames.length) : openNames.length ? `${t('car_open')}: ${openNames.join(', ')}` : s('all_closed')}</h2>
			<p>{car.tires.length ? (car.lowTire === 'ok' ? s('tyres_ok') : sentence(t('car_low_tire'))) : ''} {s('tap_hint')}</p>
			{#if actions.lock && car.locked !== undefined}
				<button class="btn gap" class:on={car.locked} class:ask={pending === 'lock'} disabled={locked || busy.lock} onclick={() => tap('lock')}>
					{@render icon(car.locked ? 'lock' : 'open')}{pending === 'lock' ? t('car_sure') : `${t(car.locked ? 'car_locked' : 'car_unlocked')}, ${low(t(car.locked ? 'car_unlock' : 'car_lock'))}`}
				</button>
			{/if}
			{@render cover(t('car_windows'), 'all_windows', car.windows)}
			{@render cover(t('car_sunroof_label'), 'sunroof', car.sunroof)}
			{@render cover(t('car_sunshade'), 'sunshade', car.sunshade)}
			{#if car.ids.fuel_flap}{@render row(cap(t('car_fuel_flap')), t(car.openings.includes('fuel_flap') ? 'car_open' : 'car_closed'))}{/if}
		{:else if view === 'driving'}
			<h2>{split ? s('split', fmt.num(split.share)) : t('car_driving_panel')}</h2>
			<p>
				{sentence(join([
					split && s('total_x', dist(split.battery + split.fuel, 'mileage_on_battery', 1)),
					car.averageSpeed !== undefined && s('average_x', `${fmt.speed(car.averageSpeed, 'average_speed')} ${units.speed}`),
					car.tripInProgress && low(t('car_trip_in_progress'))
				]) || t('car_driving_panel'))}
			</p>
			{#if split}
				<div class="split">
					<div style:width="{split.share}%">{split.share > 18 ? dist(split.battery, 'mileage_on_battery', 1) : ''}</div>
					<div style:flex="1">{split.share < 82 ? dist(split.fuel, 'mileage_on_fuel', 1) : ''}</div>
				</div>
				<div class="key"><span>{s('electricity')}</span><span>{t('car_fuel')}</span></div>
			{/if}
			{#each [[s('average'), car.averageConsumption, car.fuelConsumption], [t('car_last_trip'), car.tripConsumption, car.tripFuelConsumption]] as [string, number | undefined, number | undefined][] as [label, kwh, fuel] (label)}
				{@render row(`${label}, ${low(s('electricity'))}`, kwh === undefined ? undefined : `${fmt.num(kwh, 1)} kWh/100 km`)}
				{@render row(`${label}, ${low(t('car_fuel'))}`, fuel === undefined ? undefined : `${fmt.num(fuel, 1)} l/100 km`)}
			{/each}
			{@render row(s('trip', 'A'), dist(car.tripA, 'trip_meter', 1))}
			{@render row(s('trip', 'B'), dist(car.tripB, 'trip_meter_2', 1))}
		{:else if view === 'location'}
			<h2>{car.driving ? t('car_driving') : zone ? `${s('parked')}${car.zone === 'home' ? ' ' : ', '}${zone}` : s('parked')}</h2>
			<p>{sentence(address ?? (car.reportedAt !== undefined ? `${t('car_reported')} ${fmt.ago(car.reportedAt)}` : t('car_location')))}</p>
			{#if navigateUrl}<a class="btn on gap" href={navigateUrl} target="_blank" rel="noopener noreferrer">{@render icon('pin')}{s('navigate')}</a>{/if}
			{#if car.ids.location}<button class="btn gap" onclick={() => act.moreInfo('location')}>{@render icon('car')}{t('car_open_map')}</button>{/if}
			{#if actions.find}<button class="btn gap" disabled={locked || busy.find} onclick={() => tap('find')}>{@render icon('find')}{s('find')}</button>{/if}
			{@render row(t('car_where'), zoneName)}
			{@render row(t('car_altitude'), car.altitude === undefined ? undefined : `${fmt.alt(car.altitude)} ${units.altitude}`)}
			{@render row(t('car_park_brake'), car.parkBrake === undefined ? undefined : s(car.parkBrake ? 'brake_on' : 'brake_off'))}
		{:else if view === 'service'}
			<h2>{serviceFine ? s('fine') : alerts[0] ? t(alerts[0].messageKey) : car.lowTire !== 'ok' ? t('car_low_tire') : t('car_service_panel')}</h2>
			<p>{serviceDue ? sentence(s('service_in', serviceDue)) : ''}</p>
			{#if car.oilHealth !== undefined || car.battery12v !== undefined}
				<div class="two">
					{#if car.oilHealth !== undefined}{@render meter(car.oilHealth, t('car_oil'))}{/if}
					{#if car.battery12v !== undefined}{@render meter(car.battery12v, t('car_12v'))}{/if}
				</div>
			{/if}
			{@render row(s('volt'), car.voltage12v === undefined ? undefined : `${fmt.num(car.voltage12v, 2)} V`)}
			{@render row(t('car_engine'), join([car.engineOn !== undefined && t(car.engineOn ? 'car_engine_on' : 'car_engine_off'), car.engineSpeed !== undefined && `${fmt.num(car.engineSpeed)} ${s('rpm')}`]))}
			{@render row(s('coolant'), deg(car.coolant, 'engine_coolant_temperature'))}
			{@render row(t('car_engine_service'), car.engineHoursToService === undefined ? undefined : `${fmt.num(car.engineHoursToService)} h`)}
			{@render row(t('car_seatbelt'), car.driverSeatbelt === undefined ? undefined : t(car.driverSeatbelt ? 'car_seatbelt_fastened' : 'car_seatbelt_unfastened'))}
			{@render row(s('odometer'), dist(car.totalKm, 'total_mileage'))}
		{/if}
	</section>

	{#if views.length > 1}
		<nav class="dock" aria-label={s('views')}>
			{#each views as [id, label, name] (id)}
				<button aria-current={id === view} onclick={() => go(id)}>{@render icon(name)}<span>{s(label)}</span></button>
			{/each}
		</nav>
	{/if}
	<div class="toast" class:show={Boolean(toast)} class:bad={Boolean(error)} role="status">{toast}</div>
</div>

<style>
	.app,.app *{box-sizing:border-box;min-width:0}
	h1,h2,p{margin:0}
	button,input{font:inherit;color:inherit}
	button{border:0;background:none;cursor:pointer;touch-action:manipulation}
	:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
	svg.i{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex:none;display:block}

	.app{--ink:#0a1822;--soft:color-mix(in srgb,var(--ink) 72%,transparent);--line:color-mix(in srgb,var(--ink) 16%,transparent);--num:#fff;--pane:color-mix(in srgb,#fff 38%,var(--gs-glow));--key:rgba(255,255,255,.5);--on:var(--ink);--onT:#fff;--hot:#e2461c;
	 font:500 16px/1.45 Archivo,"Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums;
	 position:relative;height:clamp(680px,calc(100dvh - var(--header-height,56px) - 24px),1080px);border-radius:var(--ha-card-border-radius,18px);overflow:hidden;color:var(--ink);isolation:isolate}
	.app.slow{transition:--gs-wall 1.1s,--gs-glow 1.1s,--gs-floor 1.1s}
	.app[data-time=night]{--ink:#f2f7fa;--num:#fff;--pane:color-mix(in srgb,#fff 7%,var(--gs-wall));--key:rgba(255,255,255,.1);--on:#f2f7fa;--onT:#0b141a;--hot:#ff8a5c}

	.app.pale{--num:#0a1822}
	.app{--sh:212px}
	/* studio */
	.scene{position:absolute;inset:0;z-index:-1;background:
	 radial-gradient(ellipse 58% 62% at var(--cx,50%) calc(var(--hz)*.72),var(--gs-glow),transparent),
	 linear-gradient(var(--gs-wall),var(--gs-wall) calc(var(--hz) - 40px),var(--gs-floor) calc(var(--hz) + 34px),color-mix(in srgb,var(--gs-floor),var(--gs-wall) 60%))}
	.map{position:absolute;inset:0;z-index:-1;opacity:0;transition:opacity .7s;overflow:hidden;pointer-events:none}
	.map img{position:absolute;width:256px;height:256px;max-width:none}
	[data-view=location] .map{opacity:1}
	[data-time=night] .map .tiles{filter:invert(1) hue-rotate(180deg) brightness(.85) contrast(.9) saturate(.5)}
	.map::after{content:"";position:absolute;inset:0;background:linear-gradient(var(--gs-wall),transparent 190px,transparent calc(100% - 220px),var(--gs-wall)),radial-gradient(circle at var(--cx,50%) 50%,transparent 32%,color-mix(in srgb,var(--gs-wall) 70%,transparent))}
	.pin{position:absolute;left:var(--cx,50%);top:46%;width:0;height:0;z-index:1}
	.pin b{position:absolute;width:260px;height:260px;left:-130px;top:-130px;border-radius:50%;border:2px solid var(--ink);opacity:0}
	[data-view=location] .pin b{animation:ping 3s infinite ease-out}.pin b+b{animation-delay:1.5s!important}
	.pin img{width:52px;height:auto;left:-26px;top:-54px;transform:rotate(28deg);filter:drop-shadow(0 8px 10px rgba(0,0,0,.4))}
	@keyframes ping{from{transform:scale(.15);opacity:.8}to{transform:scale(1);opacity:0}}

	/* header */
	header{position:absolute;inset:0 0 auto;z-index:5;padding:24px 36px;display:flex;align-items:flex-start;gap:20px}
	h1{font-size:19px;font-weight:650;font-stretch:112%;line-height:1.2}
	.say{margin-top:4px;color:var(--soft);font-size:15px;max-width:52ch}
	.tools{margin-left:auto;display:flex;align-items:center;gap:2px}
	.sw{width:36px;height:44px;display:grid;place-items:center}
	.sw i{width:22px;height:22px;border-radius:50%;background:var(--c);box-shadow:inset 0 0 0 1px rgba(0,0,0,.22);transition:transform .25s}
	.sw[aria-pressed=true] i{transform:scale(.82);outline:2px solid var(--ink);outline-offset:4px}
	.ic{width:44px;height:44px;display:grid;place-items:center;border-radius:50%}
	.ic:hover{background:var(--key)}
	.spin{animation:rot .9s ease}

	/* stage */
	.stage{position:absolute;inset:78px 0 204px;transition:transform 1s cubic-bezier(.7,0,.15,1);transform-origin:50% 100%}
	.num{position:absolute;left:50%;width:max-content;white-space:nowrap;line-height:1;font-weight:640;font-stretch:125%;letter-spacing:-.055em;color:var(--num);transform:translateX(-50%);display:flex;align-items:flex-start}
	.d2{display:inline-block;line-height:1;font-size:.92em;transform:translateY(-.06em)}
	.num small{font-weight:600;font-stretch:108%;letter-spacing:0;line-height:1.15;color:var(--ink);white-space:pre;margin:var(--um,0) 0 0 .6em}
	.car{position:absolute;left:50%;bottom:22px;width:var(--W);aspect-ratio:var(--box);margin-left:calc(var(--W)/-2);transition:transform 1s cubic-bezier(.7,0,.15,1),opacity .45s}
	.car>img,.dim{position:absolute;left:0;top:0;width:100%;aspect-ratio:var(--pic)}
	.refl{top:auto!important;bottom:-105.5%;transform:scaleY(-1);opacity:.26;-webkit-mask:linear-gradient(transparent 52%,#000);mask:linear-gradient(transparent 52%,#000)}
	.shadow{position:absolute;left:3%;right:1%;bottom:-6%;height:13%;background:radial-gradient(closest-side,rgba(0,8,16,.72),rgba(0,8,16,.38) 55%,transparent)}
	.dim{background:var(--gs-wall);opacity:0;transition:opacity .5s;-webkit-mask:var(--img) 0 0/100% 100%;mask:var(--img) 0 0/100% 100%;overflow:hidden}
	[data-view=charging] .dim{opacity:.8}
	.dim{clip-path:inset(0 0 0 var(--pct))}
	.ov{position:absolute;left:0;top:0;width:100%;aspect-ratio:var(--pic);overflow:visible;pointer-events:none}
	.ov g{opacity:0;transition:opacity .6s}
	.ov .pill{fill:var(--on)}.ov .pt{font:600 18px Archivo,Arial,sans-serif;fill:var(--onT);text-anchor:middle}
	[data-view=charging] .g-lim,[data-view=service] .g-call,.find .g-beam,[data-view=climate].clim .g-air,.chg .g-cable{opacity:1!important}
	[data-view=location] .g-cable,[data-view=driving] .g-cable,[data-view=service] .g-cable{opacity:0!important}
	.flow{stroke-dasharray:4 22;animation:flow 1s linear infinite}
	@keyframes flow{to{stroke-dashoffset:-26}}
	.enter .g-cable{opacity:0!important}.enter .whl{opacity:1;animation:rot .6s linear infinite reverse}
	.g-air path{stroke-dasharray:30 90;animation:air 2.4s linear infinite}
	@keyframes air{to{stroke-dashoffset:-120}}
	.find .g-beam{animation:blink .45s 6 alternate}
	@keyframes blink{from{opacity:0}to{opacity:1}}
	.whl{position:absolute;aspect-ratio:1;border-radius:50%;background-image:var(--img);opacity:0}
	[data-view=driving] .whl{opacity:1;animation:rot .75s linear infinite reverse}
	@keyframes rot{to{transform:rotate(360deg)}}
	.road{position:absolute;left:-60%;right:-60%;bottom:0;height:100%;opacity:0;transition:opacity .6s;pointer-events:none;overflow:hidden}
	[data-view=driving] .road{opacity:1}
	.road i{position:absolute;left:-600px;right:0;height:3px;background:repeating-linear-gradient(90deg,var(--c) 0 var(--a),transparent var(--a) 600px);opacity:var(--o)}
	[data-view=driving] .road i{animation:road var(--d) linear infinite}
	@keyframes road{to{transform:translateX(600px)}}
	[data-view=body] .car,[data-view=location] .car{opacity:0;transform:scale(.8);pointer-events:none}
	[data-view=climate] .car{transform:scale(1.1)}

	/* flanks */
	.fl{position:absolute;bottom:230px;width:200px;transition:opacity .4s}
	.fl.l{left:36px}.fl.r{right:36px}
	.fl b{display:block;font-size:44px;line-height:1;font-weight:600;font-stretch:112%;letter-spacing:-.03em}
	.fl span{display:block;color:var(--soft);font-size:15px;margin-top:6px}
	.bar{height:6px;border-radius:3px;background:var(--line);margin-top:12px;overflow:hidden}
	.bar i{display:block;height:100%;background:var(--ink);border-radius:3px;transition:width .8s}
	.app:not([data-view=overview]) .fl{opacity:0;pointer-events:none}

	/* top view */
	.top{position:absolute;inset:0;opacity:0;pointer-events:none;transform:scale(.9);transition:opacity .5s,transform .9s cubic-bezier(.2,.8,.2,1)}
	[data-view=body] .top{opacity:1;transform:none;pointer-events:auto}
	.tv{position:absolute;left:50%;top:0;height:var(--th);aspect-ratio:257/533;transform:translateX(-50%)}
	.tv img{width:100%;height:100%;display:block;filter:drop-shadow(0 26px 22px rgba(0,10,20,.42))}
	.tv svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
	.tv .hit{fill:transparent;cursor:pointer}.tv .hit:hover{fill:rgba(255,255,255,.22)}
	.tv .leaf{opacity:0;transition:opacity .22s .3s;pointer-events:none}
	.tv .swing{transition:transform .65s cubic-bezier(.3,.9,.3,1)}
	.tv .open .swing{transform:rotate(var(--r))}
	.tv .lift{transition:transform .6s cubic-bezier(.2,.9,.3,1);transform:scaleY(var(--s))}.tv .open .lift{transform:none}
	.tv .pn{fill:var(--paint);stroke:var(--hot);stroke-width:1.3;stroke-linejoin:round}.tv .gl{fill:#10161b}.tv .bay{fill:#0c1115}.tv .sill{fill:none;stroke:var(--hot);stroke-width:1.5;stroke-linecap:round}.tv .sh{fill:url(#gs-sheen)}
	.tv .leaf.open{opacity:1;transition-delay:0s}
	.ty{position:absolute;width:150px}
	.ty b{display:block;font-size:46px;font-weight:600;font-stretch:112%;letter-spacing:-.04em;line-height:1}
	.ty span{font-size:14px;color:var(--soft)}
	.ty.a{right:calc(50% + var(--tw) + 26px);text-align:right}.ty.b{left:calc(50% + var(--tw) + 26px)}
	.ty.f{top:calc(var(--th)*.09)}.ty.k{top:calc(var(--th)*.77)}

	/* bottom */
	.acts{position:absolute;left:0;right:0;bottom:108px;display:flex;justify-content:center;gap:10px;padding:0 24px;transition:opacity .35s,transform .6s}
	.app:not([data-view=overview]) .acts{opacity:0;pointer-events:none;transform:translateY(16px);visibility:hidden}
	.act{width:112px;height:76px;border-radius:20px;background:var(--key);display:flex;flex-direction:column;justify-content:space-between;align-items:flex-start;padding:12px 13px 10px;font-size:14px;font-weight:600;line-height:1;transition:background .25s,color .25s,transform .15s;text-align:left}
	.act:active,.dock button:active{transform:scale(.96)}
	.act[aria-pressed=true]{background:var(--on);color:var(--onT)}
	.act.ask{background:var(--hot);color:#fff}[data-time=night] .act.ask{color:#1b0800}
	.dock{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);display:flex;gap:2px;padding:5px;border-radius:32px;background:var(--on);color:var(--onT);z-index:6}
	.dock button{height:52px;padding:0 17px;border-radius:26px;display:flex;align-items:center;gap:9px;font-size:15px;font-weight:600;opacity:.72;transition:background .3s,opacity .3s,color .3s}
	.dock button:hover{opacity:1}
	.dock button[aria-current=true]{background:var(--gs-glow);color:#0a1822;opacity:1}
	[data-time=night] .dock button[aria-current=true]{background:#0b141a;color:#fff}

	/* panel */
	.panel{position:absolute;right:36px;top:92px;max-height:calc(100% - 200px);width:388px;padding:26px 26px 0;border-radius:30px;background:var(--pane);overflow:auto;scrollbar-width:none;transition:transform .8s cubic-bezier(.2,.8,.2,1),opacity .4s;z-index:4}
	.panel{--key:color-mix(in srgb,var(--ink) 9%,transparent)}
	.panel::after{content:"";display:block;position:sticky;bottom:0;height:30px;margin:0 -26px;background:linear-gradient(transparent,var(--pane));pointer-events:none}
	[data-view=location] .panel{--pane:color-mix(in srgb,var(--gs-glow),#fff 25%)}
	[data-time=night][data-view=location] .panel{--pane:color-mix(in srgb,var(--gs-wall),#fff 4%)}
	[data-view=overview] .panel{transform:translateX(60px);opacity:0;pointer-events:none;visibility:hidden}
	h2{font-size:29px;line-height:1.08;font-weight:620;font-stretch:108%;letter-spacing:-.02em;margin-bottom:6px;text-wrap:balance}
	.panel p{color:var(--soft);font-size:15px;margin-bottom:16px}
	.row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:46px;border-top:1px solid var(--line);font-size:15px}
	.row>span{color:var(--soft)}.row>b{font-weight:620;text-align:right}
	.tg{width:100%;padding:0;text-align:left}
	.tg i{width:46px;height:28px;border-radius:14px;background:var(--line);position:relative;transition:background .25s;flex:none}
	.tg i::after{content:"";position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.35);transition:transform .25s}
	.tg[aria-checked=true] i{background:var(--on)}.tg[aria-checked=true] i::after{transform:translateX(18px)}
	.tg[aria-checked=true]>span{color:var(--ink)}
	[data-time=night] .tg[aria-checked=true] i::after{background:#0b141a}
	.sl{display:block;margin:4px 0 18px;font-size:15px}
	.sl div{display:flex;justify-content:space-between;color:var(--soft)}.sl b{color:var(--ink)}
	input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:48px;margin-top:8px;border-radius:16px;cursor:pointer;display:block;background:linear-gradient(90deg,var(--on) var(--f),var(--key) var(--f));overflow:hidden}
	input.temp{background:linear-gradient(90deg,#3f8fd0,#9cc7dd 40%,#f3c08a 65%,#e2521c)}
	input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:8px;height:32px;border-radius:4px;background:#fff;box-shadow:0 0 0 2px rgba(0,0,0,.28);cursor:grab}
	input[type=range]::-moz-range-thumb{width:8px;height:32px;border:0;border-radius:4px;background:#fff;box-shadow:0 0 0 2px rgba(0,0,0,.28)}
	.two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px}
	.btn{min-height:50px;border-radius:16px;background:var(--key);font-weight:620;font-size:15px;padding:0 14px;display:flex;align-items:center;justify-content:center;gap:8px;width:100%;transition:background .25s,color .25s;text-decoration:none;color:inherit}
	.btn.on{background:var(--on);color:var(--onT)}
	.seg{display:flex;gap:3px}
	.row:has(.seg){min-height:52px}.seg button{width:40px;height:42px;border-radius:12px;font-weight:620;font-size:15px}
	.seg button[aria-pressed=true]{background:var(--on);color:var(--onT)}
	.seg.w button{width:auto;padding:0 13px}
	.split{display:flex;height:64px;border-radius:16px;overflow:hidden;margin-bottom:8px;font-weight:650;font-size:20px}
	.split div{display:flex;align-items:center;padding:0 16px}
	.split div:first-child{background:var(--on);color:var(--onT)}.split div+div{background:var(--hot);color:#fff}[data-time=night] .split div+div{color:#1b0800}
	.key{display:flex;justify-content:space-between;font-size:14px;color:var(--soft);margin-bottom:16px}
	input[type=time]{background:var(--key);border:0;border-radius:12px;height:44px;padding:0 10px;width:104px;font-weight:600}
	[data-time=night] input[type=time]{color-scheme:dark}
	.toast{position:absolute;left:50%;bottom:204px;transform:translate(-50%,12px);background:var(--on);color:var(--onT);padding:12px 20px;border-radius:24px;font-weight:600;font-size:15px;opacity:0;transition:.3s;pointer-events:none;z-index:9;white-space:nowrap;max-width:92vw}
	.toast.show{opacity:1;transform:translate(-50%,0)}

	/* wide */
	.app.wide:not([data-view=overview]) .stage{transform:translateX(calc(-1*var(--sh))) scale(.9)}
	.app.wide:not([data-view=overview]){--cx:calc(50% - var(--sh))}
	/* mid */
	.app.mid .act{width:104px}
	.app.mid .fl{width:160px}
	/* huge */
	.app.huge{--sh:266px}
	.app.huge header,.app.huge .panel,.app.huge .acts,.app.huge .dock,.app.huge .fl{zoom:1.25}
	.app.huge .stage{inset:96px 0 262px}
	.app.huge .ty{zoom:1.2}
	/* small */
	.app.small{height:auto;min-height:0;padding-bottom:12px;overflow:clip}
	.app.small header{position:relative;padding:18px 18px 0;flex-wrap:wrap;gap:4px 12px}
	.app.small header>div:first-child{flex:1 1 220px}
	.app.small .tools{margin-left:-7px;width:100%}
	.app.small .tools .ic.first{margin-left:auto}
	.app.small .stage{position:relative;inset:auto;height:clamp(270px,calc(58*var(--vw)),440px);margin-top:6px}
	.app.small[data-view=body] .stage{height:430px}
	.app.small .ty b{font-size:clamp(27px,calc(7.4*var(--vw)),44px)}
	.app.small .ty{width:calc(50*var(--vw) - 122px);max-width:150px}
	.app.small .ty.a{right:calc(50% + var(--tw) + 14px)}
	.app.small .ty.b{left:calc(50% + var(--tw) + 14px)}
	.app.small .ty span{font-size:13px;line-height:1.3;display:block;margin-top:4px}
	.app.small .fl{position:relative;bottom:auto;left:auto!important;right:auto!important;width:auto}
	.app.small .flanks{display:grid;grid-template-columns:1fr 1fr;gap:24px;padding:26px 18px 22px}
	.app.small:not([data-view=overview]) :is(.flanks,.acts){display:none}
	.app.small .acts{position:relative;bottom:auto;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:0 18px}
	.app.small .act{width:auto;height:82px;padding:12px 10px 11px;font-size:13px;border-radius:18px}
	.app.small .panel{position:relative;inset:auto;width:auto;margin:30px 12px 0;padding:24px 20px 12px;overflow:visible}
	.app.small[data-view=overview] .panel{display:none}
	.app.small[data-view=body] .panel{margin-top:14px}
	.app.small .dock{position:sticky;bottom:max(12px,env(safe-area-inset-bottom));left:auto;transform:none;justify-content:space-between;gap:0;border-radius:26px;max-width:560px;width:calc(100% - 20px);margin:22px auto 0}
	.app.small .dock button{flex:1 1 auto;padding:0 3px;height:56px;letter-spacing:-.01em;flex-direction:column;justify-content:center;gap:3px;font-size:11.5px;border-radius:21px}
	.app.small .dock svg{width:22px;height:22px}
	.app.small .toast{position:fixed;bottom:92px}

	/* tiny */
	.app.tiny .g-call{display:none}
	.app.tiny .ov .pt{font-size:26px}
	.app.tiny .lg-pill .pill{width:88px;height:38px;x:-44px;y:-48px;rx:19px}
	@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
	/* what only the real card needs */
	button:disabled,input:disabled{cursor:not-allowed}
	.acts button:disabled,.panel :is(button,input):disabled{opacity:.5}
	.ty{padding:0;font:inherit;line-height:1.45}.ty.b{text-align:left}.ty.warn b{color:var(--hot)}
	.lg{font-size:34px;line-height:1.1}.two .bar{margin:6px 0}.gap{margin-bottom:16px}.temp{margin-bottom:10px}
	.btn.ask{background:var(--hot);color:#fff}[data-time=night] .btn.ask{color:#1b0800}
	.lg-pill{opacity:1!important}.app:not(.flowing) .flow{opacity:0}
	.sl.v2l{border-top:1px solid var(--line);margin:0 0 12px;padding-top:12px}
	.toast.bad{background:var(--hot);color:#fff}[data-time=night] .toast.bad{color:#1b0800}
	.spin{animation:rot .9s linear infinite}
	.app.wide .say{max-width:78ch}
	.app.wide.bare .stage{top:24px}
	.app.still{height:100%;min-height:0;border-radius:0}
	.app.still,.app.still *{animation:none!important;transition:none!important}
</style>
