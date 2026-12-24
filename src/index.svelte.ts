import { mount, unmount } from 'svelte';
import GeelyCard from './components/GeelyCard.svelte';
import GeelyCardEditor from './components/GeelyCardEditor.svelte';
import { newSetupId } from './setupPrefs';
import type { GeelyCardConfig, HomeAssistant } from './types';

const CARD_TAG = 'geely-connect-card';
const EDITOR_TAG = 'geely-connect-card-editor';

interface CardProps {
	hass: HomeAssistant | undefined;
	config: GeelyCardConfig;
	editing: boolean;
	onMoreInfo: (entityId: string) => void;
}

class GeelyConnectCardElement extends HTMLElement {
	private _shadow: ShadowRoot;
	private _mounted: Record<string, unknown> | undefined;
	private _props: CardProps;

	constructor() {
		super();
		this._shadow = this.attachShadow({ mode: 'open' });
		this._props = $state<CardProps>({
			hass: undefined,
			config: { type: `custom:${CARD_TAG}` },
			editing: false,
			onMoreInfo: (entityId: string) => {
				this.dispatchEvent(
					new CustomEvent('hass-more-info', {
						bubbles: true,
						composed: true,
						detail: { entityId }
					})
				);
			}
		});
	}

	connectedCallback() {
		if (!this._mounted) {
			this._mounted = mount(GeelyCard, {
				target: this._shadow,
				props: this._props
			});
		}
	}

	disconnectedCallback() {
		if (this._mounted) {
			void unmount(this._mounted);
			this._mounted = undefined;
		}
	}

	setConfig(config: GeelyCardConfig) {
		if (!config) {
			throw new Error('Invalid configuration for geely-connect-card');
		}
		this._props.config = { ...config };
	}

	set hass(hass: HomeAssistant) {
		this._props.hass = hass;
	}

	/** Set by Home Assistant while the dashboard, or this card's dialog, is being edited */
	set preview(value: boolean) {
		this._props.editing = Boolean(value);
	}

	getCardSize(): number {
		return this._props.config.mode === 'compact' ? 4 : 8;
	}

	getGridOptions() {
		if (this._props.config.mode === 'compact') {
			return {
				columns: 6,
				min_columns: 4,
				rows: 'auto'
			};
		}
		return {
			columns: 12,
			min_columns: 6,
			rows: 'auto'
		};
	}

	static getStubConfig(): GeelyCardConfig {
		return {
			type: `custom:${CARD_TAG}`,
			setup_id: newSetupId()
		};
	}

	static getConfigElement() {
		return document.createElement(EDITOR_TAG);
	}
}

interface EditorProps {
	hass: HomeAssistant | undefined;
	config: GeelyCardConfig;
	onConfigChange: (next: GeelyCardConfig) => void;
}

class GeelyConnectCardEditorElement extends HTMLElement {
	private _shadow: ShadowRoot;
	private _mounted: Record<string, unknown> | undefined;
	private _props: EditorProps;

	constructor() {
		super();
		this._shadow = this.attachShadow({ mode: 'open' });
		this._props = $state<EditorProps>({
			hass: undefined,
			config: { type: `custom:${CARD_TAG}` },
			onConfigChange: (next: GeelyCardConfig) => {
				this._props.config = next;
				this.dispatchEvent(
					new CustomEvent('config-changed', {
						bubbles: true,
						composed: true,
						detail: { config: next }
					})
				);
			}
		});
	}

	connectedCallback() {
		if (!this._mounted) {
			this._mounted = mount(GeelyCardEditor, {
				target: this._shadow,
				props: this._props
			});
		}
	}

	disconnectedCallback() {
		if (this._mounted) {
			void unmount(this._mounted);
			this._mounted = undefined;
		}
	}

	setConfig(config: GeelyCardConfig) {
		this._props.config = { ...config };
	}

	set hass(hass: HomeAssistant) {
		this._props.hass = hass;
	}
}

if (!customElements.get(CARD_TAG)) {
	customElements.define(CARD_TAG, GeelyConnectCardElement);
}
if (!customElements.get(EDITOR_TAG)) {
	customElements.define(EDITOR_TAG, GeelyConnectCardEditorElement);
}

declare global {
	interface Window {
		customCards?: Array<{
			type: string;
			name: string;
			description: string;
			preview?: boolean;
			documentationURL?: string;
		}>;
	}
}

window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === CARD_TAG)) {
	window.customCards.push({
		type: CARD_TAG,
		name: 'Geely Connect Card',
		description:
			'Full-featured vehicle dashboard card for Geely cars using the geely_connect integration.',
		preview: false,
		documentationURL: 'https://github.com/slamek10/geely-connect-card'
	});
}
