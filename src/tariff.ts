/**
 * Electricity tariff helpers (Single & Dual-tariff VT/NT meters).
 */

export type TariffMode = 'single' | 'dual';
export type ActiveTariff = 'high' | 'low';

export const DEFAULT_LOW_TARIFF_START = '22:00';
export const DEFAULT_LOW_TARIFF_END = '08:00';

/** Parse "HH:MM" into minutes since midnight [0..1439], or undefined if invalid. */
export function parseTimeMinutes(hhmm: string | undefined): number | undefined {
	if (!hhmm) return undefined;
	const m = /^(\d{1,2}):(\d{2})$/.exec(hhmm.trim());
	if (!m) return undefined;
	const h = Number(m[1]);
	const min = Number(m[2]);
	if (!Number.isInteger(h) || !Number.isInteger(min) || h < 0 || h > 23 || min < 0 || min > 59) {
		return undefined;
	}
	return h * 60 + min;
}

/** Determine whether a given minute-of-day falls inside the low-tariff window. */
export function isMinuteInLowTariff(
	minuteOfDay: number,
	startMin: number,
	endMin: number
): boolean {
	const m = ((minuteOfDay % 1440) + 1440) % 1440;
	if (startMin === endMin) return false;
	if (startMin < endMin) {
		return m >= startMin && m < endMin;
	}
	// Overnight range (e.g. 22:00 -> 08:00)
	return m >= startMin || m < endMin;
}

/** Return the active tariff ('high' | 'low') for a timestamp in ms. */
export function getActiveTariff(
	timestampMs: number,
	lowStart = DEFAULT_LOW_TARIFF_START,
	lowEnd = DEFAULT_LOW_TARIFF_END
): ActiveTariff {
	const startMin = parseTimeMinutes(lowStart) ?? parseTimeMinutes(DEFAULT_LOW_TARIFF_START)!;
	const endMin = parseTimeMinutes(lowEnd) ?? parseTimeMinutes(DEFAULT_LOW_TARIFF_END)!;
	const d = new Date(timestampMs);
	const minuteOfDay = d.getHours() * 60 + d.getMinutes();
	return isMinuteInLowTariff(minuteOfDay, startMin, endMin) ? 'low' : 'high';
}

export interface ChargingCostInput {
	tariffMode: TariffMode;
	nowMs: number;
	priceHigh?: number;
	priceLow?: number;
	lowStart?: string;
	lowEnd?: string;
	currency: string;
	/** Energy in kWh from primary / High-tariff meter */
	meterHighKwh?: number;
	/** Energy in kWh from optional Low-tariff meter (dual-tariff utility meter) */
	meterLowKwh?: number;
	/** Current charging power in kW (only when charging) */
	chargePowerKw?: number;
	/** Remaining minutes to full (only when charging) */
	timeToFullMin?: number;
}

export interface ChargingCostResult {
	meterKwh?: number;
	meterCost?: number;
	estRemainingCost?: number;
	currency: string;
	activeTariff?: ActiveTariff;
}

/**
 * Compute meter total energy, meter cost, and estimated remaining charging cost.
 * In dual-tariff mode, splits remaining charging minutes across High (VT) and Low (NT) windows.
 */
export function computeChargingCost(input: ChargingCostInput): ChargingCostResult | undefined {
	const isDual = input.tariffMode === 'dual';
	const pHigh =
		typeof input.priceHigh === 'number' && Number.isFinite(input.priceHigh)
			? input.priceHigh
			: undefined;
	const pLow =
		typeof input.priceLow === 'number' && Number.isFinite(input.priceLow)
			? input.priceLow
			: undefined;

	const startMin =
		parseTimeMinutes(input.lowStart) ?? parseTimeMinutes(DEFAULT_LOW_TARIFF_START)!;
	const endMin = parseTimeMinutes(input.lowEnd) ?? parseTimeMinutes(DEFAULT_LOW_TARIFF_END)!;

	const activeTariff: ActiveTariff | undefined = isDual
		? getActiveTariff(input.nowMs, input.lowStart, input.lowEnd)
		: undefined;

	const effectiveHigh = pHigh ?? pLow;
	const effectiveLow = pLow ?? pHigh;
	const currentPrice = isDual
		? activeTariff === 'low'
			? effectiveLow
			: effectiveHigh
		: pHigh;

	// Meter energy & cost
	const hasHigh = input.meterHighKwh !== undefined && Number.isFinite(input.meterHighKwh);
	const hasLow = isDual && input.meterLowKwh !== undefined && Number.isFinite(input.meterLowKwh);

	let meterKwh: number | undefined;
	let meterCost: number | undefined;

	if (hasHigh && hasLow) {
		const hKwh = input.meterHighKwh!;
		const lKwh = input.meterLowKwh!;
		meterKwh = hKwh + lKwh;
		if (effectiveHigh !== undefined && effectiveLow !== undefined) {
			meterCost = hKwh * effectiveHigh + lKwh * effectiveLow;
		}
	} else if (hasHigh) {
		meterKwh = input.meterHighKwh!;
		if (currentPrice !== undefined) {
			meterCost = meterKwh * currentPrice;
		}
	} else if (hasLow) {
		meterKwh = input.meterLowKwh!;
		if (effectiveLow !== undefined) {
			meterCost = meterKwh * effectiveLow;
		}
	}

	// Estimated remaining cost to full
	let estRemainingCost: number | undefined;
	if (
		input.chargePowerKw !== undefined &&
		input.chargePowerKw > 0 &&
		input.timeToFullMin !== undefined &&
		input.timeToFullMin > 0
	) {
		const totalMin = Math.round(input.timeToFullMin);
		if (!isDual) {
			if (pHigh !== undefined) {
				estRemainingCost = ((input.chargePowerKw * totalMin) / 60) * pHigh;
			}
		} else if (effectiveHigh !== undefined && effectiveLow !== undefined) {
			const d = new Date(input.nowMs);
			const startMinuteOfDay = d.getHours() * 60 + d.getMinutes();
			const capped = Math.min(totalMin, 48 * 60);
			let lowMins = 0;
			let highMins = 0;
			for (let i = 0; i < capped; i++) {
				if (isMinuteInLowTariff(startMinuteOfDay + i, startMin, endMin)) {
					lowMins++;
				} else {
					highMins++;
				}
			}
			const scale = totalMin / capped;
			estRemainingCost =
				((input.chargePowerKw * highMins * scale) / 60) * effectiveHigh +
				((input.chargePowerKw * lowMins * scale) / 60) * effectiveLow;
		}
	}

	if (meterKwh === undefined && estRemainingCost === undefined) return undefined;
	return {
		meterKwh,
		meterCost,
		estRemainingCost,
		currency: input.currency || '€',
		activeTariff
	};
}
