# Geely Connect Card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/islamek)

A sleek, full-featured **Home Assistant Lovelace custom card** for Geely vehicles connected via the **`geely_connect`** integration. Designed to work out-of-the-box with zero manual entity mapping, adapting automatically to whatever sensors and controls your Geely model exposes.

---

## Three Layouts, One Card

Pick the look you like in the Setup Wizard, in the Visual Card Editor, or with `layout_style` in YAML. You can switch at any time; all three show the same car and the same controls.

### Studio v3.0 — `layout_style: studio` *(new)*

The car stands in a room lit in its own paint color, with one giant number and seven full-screen views: **Overview, Climate, Charging, Doors, Driving, Map** and **Service**. Change the paint color or switch between day and night right in the header.

![Studio v3.0 — Overview (Glacier Blue, day)](docs/screenshots/studio-overview.webp)

| Climate: the room warms or cools with the temperature you set | Charging: the car fills up with the battery |
| --- | --- |
| ![Studio v3.0 — Climate](docs/screenshots/studio-climate.webp) | ![Studio v3.0 — Charging](docs/screenshots/studio-charging.webp) |
| **Doors: open parts and low tires stand out** | **Driving: electricity vs. fuel and consumption** |
| ![Studio v3.0 — Doors](docs/screenshots/studio-doors.webp) | ![Studio v3.0 — Driving](docs/screenshots/studio-driving.webp) |

<p align="center">
  <img src="docs/screenshots/studio-mobile.webp" alt="Studio v3.0 — Overview on a phone" width="300" />
  &nbsp;&nbsp;
  <img src="docs/screenshots/studio-mobile-climate.webp" alt="Studio v3.0 — Climate on a phone" width="300" />
</p>

### Classic v2.0 — `layout_style: classic2` *(new)*

Full-width studio hero, frosted glass panels, 24-hour battery sparkline and a thermal glow while the climate is on.

![Classic v2.0](docs/screenshots/classic-v2.webp)

### Classic v1.0 — `layout_style: classic1` *(default)*

The original compact layout: vehicle dock on the left, 3×2 bento grid on the right.

![Classic v1.0](docs/screenshots/classic-v1.webp)

### Setup Wizard *(new)*

Opens when you add the card and shows a live preview of every layout with your own car.

![Setup Wizard](docs/screenshots/setup-wizard.webp)

---

## What It Does

The card brings your entire vehicle into a single responsive dashboard (or popup):

- **Three layouts** — **Studio v3.0**, **Classic v2.0** and **Classic v1.0**, switchable at any time.
- **Interactive Setup Wizard** — four short steps (layout, vehicle, units, panels) each time you add the card; reopen it with the settings icon on the card.
- **Zero-config entity discovery** — automatically finds your `geely_connect` device in Home Assistant and maps all supported entities. Models with fewer entities gracefully hide unavailable rows.
- **Hero & Energy overview** — vehicle side profile with dynamic ambient glow (charging / climate / open door / ready), combined EV + fuel range, battery & fuel progress bars, and live AC/DC charging power, current, voltage, and estimated completion time.
- **Quick Actions with Driving Safety Lock** — one-tap buttons for **Lock/Unlock**, **Climate**, **Defrost**, **Driver Seat Heat**, **Window Ventilation**, **Trunk**, **Frunk** *(on supported EVs like EX2)*, **Find Car**, and **Charging**:
  - Sensitive actions (**Unlock**, **Ventilate**, **Trunk**) require a **2-tap confirmation** (`Sure?`) within 4 seconds.
  - All remote controls automatically lock out when the vehicle is driving (speed > 0, engine running, or park brake released).
- **Climate & Cabin** — interior/exterior temperatures, cabin humidity, target temperature stepper (`-` / `+`), **Rapid Warm / Rapid Cool** climate presets *(when supported)*, 4-level driver & passenger seat heating/ventilation controls, steering wheel heat, defrost, parking comfort, G-Clean air purification, scheduled trips, and a quick `HA` button to open Home Assistant's native climate dialog.
- **Doors, Windows & Tires** — top-down vehicle view with live red/amber highlights for open doors, hood, trunk, and sunroof, 4-corner tire pressure & temperature pills (amber < 1.9 bar, red < 1.0 bar), and Open/Close controls for windows, sunroof, and sunshade.
- **Charging & Battery** — live AC/DC status, time to full, Charging & Scheduled Charging toggles, start/end schedule time pickers, **Charge Limit (%)** & **V2L Discharge Limit (%)** sliders + live V2L power *(when supported)*, battery temperature maintenance status, HV pack telemetry, and optional **charging cost tracking** (supports both **single-tariff** and **dual-tariff VT/NT** meters with customizable low-tariff hours).
- **Driving & Consumption** — electric vs. fuel mileage split bar, average & last trip consumption, Trip A/B, and average speed.
- **Location & Navigation** — Esri street map preview centered on the vehicle's GPS coordinates (tap to open Home Assistant's native interactive map dialog), one-tap **Navigate** button (Google Maps directions), optional street **Address** sensor, current zone, and altitude.
- **Diagnostics & Service** — engine oil health and 12 V battery health bars, service countdown (days & km), engine status/RPM/coolant temperature, engine hours to service, and driver seatbelt status.
- **Smart Alerts** — automatic warning banners for **rain while windows/sunroof are open** (via any HA `weather.*` entity), **vehicle unlocked away from Home**, and **low 12 V battery**.
- **Light, Dark & Auto Themes** — choose between `dark` (default), `light`, or `auto` (follows your Home Assistant theme), including matching light/dark map tiles.
- **Customizable Panels & Quick Actions** — hide any bento panel (`hidden_panels`) and pick which quick actions appear (`quick_actions`) directly from the Visual Card Editor with searchable dropdowns.
- **5 Official Geely Models & 28 Exterior Colors** — official studio renders with automatic model detection from Home Assistant:
  - **Geely Starray EM-i** (*Alpine White, Cloudveil Silver, Volcanic Grey, Polar Black, Glacier Blue, Jungle Green*)
  - **Geely EX5 / Galaxy E5** (*Snowy White, Moonlight Silver, Ash Grey, Carbon Black, Turquoise Green, Jungle Green*)
  - **Geely Monjaro EM-i** (*Cloud White, Lunar Grey, Night Black, Sky Blue, Sunlight Gold*)
  - **Geely EX2** (*Moon White, Star Silver, Comet Grey, Aurora Green, Nebula Beige, Nova Pink*)
  - **Geely Emgrand L EM-i** (*Alpine White, Cloudveil Silver, Volcanic Grey, Polar Black, Glacier Blue*)
- **Compact "Mini" Mode (`mode: compact`)** — space-saving card for your main dashboard with vehicle image, range, battery/fuel gauges, status alerts, and 4 quick actions. Tapping the card opens a **built-in full-screen popup** (no `browser_mod` required!) or navigates to a custom `tap_path`.
- **Automatic & Manual Units** — follows your Home Assistant unit system (`auto`), or switch manually between `metric` (`km`, `km/h`, `°C`, `bar`, `m`, `L`) and `imperial` (`mi`, `mph`, `°F`, `psi`, `ft`, `gal`), plus independent tire pressure unit (`bar`, `psi`, `kPa`).
- **7 European Languages + Auto** — defaults to **English (`en`)**, with **Croatian (`hr`)**, **German (`de`)**, **Slovenian (`sl`)**, **Polish (`pl`)**, **Spanish (`es`)**, **French (`fr`)**, and **`auto`** (follows your Home Assistant UI language).

---

## Prerequisites — What You Need for It to Work

Before installing this card, make sure you have:

1. **Home Assistant** (2024.x or newer recommended).
2. **[HACS](https://hacs.xyz/)** installed in Home Assistant (for easiest installation & updates).
3. The **`geely_connect`** custom integration installed, configured, and authenticated with your Geely account so that your vehicle appears as a device under **Settings → Devices & Services → Geely Connect**.
   - The card automatically detects entities belonging to the `geely_connect` platform.
   - If your entities use a different integration or you don't have entity registry metadata exposed, you can still use the card by setting `entity_prefix` in the card config (see below).

---

## How-To: Installation & Setup

### Step 1 — Install via HACS (Recommended)

1. Open **HACS** in Home Assistant.
2. Go to **Frontend** (or **Dashboards**) and click the top-right menu (`⋮`) → **Custom repositories**.
3. Paste the repository URL:
   ```text
   https://github.com/slamek10/geely-connect-card
   ```
   and select Category: **Dashboard** (Lovelace).
4. Click **Add**, then search for **Geely Connect Card** in HACS and click **Download**.
5. Reload your browser (hard refresh: `Ctrl+Shift+R` / `Cmd+Shift+R`) so Home Assistant loads `geely-connect-card.js`.

<details>
<summary>Alternative: Manual installation without HACS</summary>

1. Download [`dist/geely-connect-card.js`](dist/geely-connect-card.js) from this repository.
2. Copy it to `<your-ha-config>/www/geely-connect-card.js`.
3. In Home Assistant, go to **Settings → Dashboards → `⋮` → Resources → Add Resource**:
   - **URL**: `/local/geely-connect-card.js`
   - **Resource type**: **JavaScript Module**
4. Reload your browser.

</details>

### Step 2 — Add the Card to a Dashboard

1. Open any Lovelace dashboard and click **Edit Dashboard** (pencil icon).
2. Click **+ Add Card**, search for **Geely Connect Card**, and select it — or switch to **Show Code Editor** and paste:
   ```yaml
   type: custom:geely-connect-card
   ```
3. In most setups, **nothing else is required** — your Geely vehicle is detected automatically.

### Step 3 — Choose Your Look in the Setup Wizard

When you add the card from the card picker, the **Setup Wizard** opens and takes you through four steps:

1. **Layout** — live previews of all three layouts
2. **Vehicle** — model and exterior color
3. **Units** — theme, language, units and electricity tariff
4. **Panels** — which panels and card sections to show

Good to know:

- **Skip** keeps the current settings. Reopen the wizard any time with the settings icon on the card (not shown on the compact card).
- Your choices are saved **in the browser you make them in**, so the wizard opens once on each device. For the same look everywhere, set the options in the Visual Card Editor or YAML.
- If you change the same setting in both the wizard and the card configuration, **the latest change wins**.
- Set `skip_setup: true` if you never want the wizard to open by itself.

### Recommended Layouts

- **Sections Dashboard (HA 2024+)**: Place the card in a full-width section (12 columns) for the full 2-column + 3×2 bento layout.
- **Panel View**: Create a dedicated "Car" view with **View type → Panel (1 card)** for a clean full-screen vehicle dashboard.
- **Popup (`browser_mod` / Bubble Card)**: Trigger `custom:geely-connect-card` inside a wide popup from a compact status button on your main dashboard.

---

## Configuration Options

All options can be configured either through the **Visual Card Editor** in Home Assistant or via YAML:

```yaml
type: custom:geely-connect-card
device_id: f26fa7c0geely # Optional: HA device_id (only needed if you have multiple Geely cars)
entity_prefix: garaza_geely_starray_em_i # Optional: fallback entity_id prefix if auto-discovery doesn't match
name: Geely Starray EM-i # Optional: custom display title
model: starray_em_i # Optional: auto-detected | 'starray_em_i' | 'ex5' | 'monjaro_em_i' | 'ex2' | 'emgrand_l_em_i'
color: white # Optional: official paint color for the selected model (default: 'white')
layout_style: studio # Optional: 'classic1' (default) | 'classic2' | 'studio'
skip_setup: false # Optional: true = never open the Setup Wizard by itself (default: false)
mode: full # Optional: 'full' (default) | 'compact' (mini card with built-in full-screen popup)
tap_path: /lovelace/car # Optional (compact mode): navigate to a HA view instead of opening built-in popup
theme: dark # Optional: 'dark' (default) | 'light' | 'auto' (follows Home Assistant theme)
unit_system: auto # Optional: 'auto' (default, follows HA) | 'metric' | 'imperial'
pressure_unit: auto # Optional: 'auto' (default) | 'bar' | 'psi' | 'kPa'
language: en # Optional: 'en' (default) | 'hr' | 'de' | 'sl' | 'pl' | 'es' | 'fr' | 'auto'
weather_entity: weather.forecast_home # Optional: weather entity for rain + open windows alert
address_entity: sensor.car_address # Optional: sensor holding street address for Location panel
tariff_mode: single # Optional: 'single' (default) | 'dual' (2-tariff High VT / Low NT)
charger_energy_entity: sensor.wallbox_energy # Optional: charger kWh sensor (High / VT in dual mode)
charger_energy_entity_low: sensor.wallbox_energy_nt # Optional: Low / NT kWh sensor in dual mode
electricity_price: 0.16 # Optional: price per kWh (High / VT price in dual mode)
electricity_price_low: 0.08 # Optional: Low / NT price per kWh in dual mode
low_tariff_start: '22:00' # Optional: Low / NT tariff start time (default: '22:00')
low_tariff_end: '08:00' # Optional: Low / NT tariff end time (default: '08:00')
currency: '€' # Optional: currency symbol (default: '€')
hidden_panels: [] # Optional: hide any of ['climate', 'body', 'charging', 'driving', 'location', 'service']
quick_actions: [] # Optional: custom subset of ['lock', 'climate', 'defrost', 'seat', 'ventilate', 'trunk', 'find', 'charging']
image: /local/my-geely-side.webp # Optional: custom side-view image URL
top_image: /local/my-geely-top.webp # Optional: custom top-down image URL
show_header: true # Optional (default: true)
show_chips: true # Optional (default: true)
show_footer: true # Optional (default: true)
```

### Supported Models & Exterior Colors

| Model (`model`) | Available `color` values |
| --- | --- |
| `starray_em_i` *(default)* | `white`, `silver`, `grey`, `black`, `blue`, `green` |
| `ex5` | `white`, `silver`, `grey`, `black`, `turquoise`, `green` |
| `monjaro_em_i` | `white`, `grey`, `black`, `blue`, `gold` |
| `ex2` | `white`, `silver`, `grey`, `green`, `beige`, `pink` |
| `emgrand_l_em_i` | `white`, `silver`, `grey`, `black`, `blue` |

### Languages

| Config value | Behavior |
| --- | --- |
| `en` | English *(default)* |
| `hr` | Croatian (Hrvatski) |
| `de` | German (Deutsch) |
| `sl` | Slovenian (Slovenščina) |
| `pl` | Polish (Polski) |
| `es` | Spanish (Español) |
| `fr` | French (Français) |
| `auto` | Follows your Home Assistant user profile language |

---

## Troubleshooting

- **"No Geely Connect vehicle found"**:
  1. Verify the `geely_connect` integration is installed and its entities are not all `unavailable`.
  2. If you have multiple vehicles or a custom entity setup, set `entity_prefix` in the card config (for example, if your battery sensor is `sensor.my_geely_battery`, set `entity_prefix: my_geely`).
- **Card doesn't appear after HACS download**:
  - Clear browser cache / hard refresh, and check **Settings → Dashboards → Resources** to confirm `/hacsfiles/geely-connect-card/geely-connect-card.js` is listed as a JavaScript Module.
- **The new layouts or the Setup Wizard don't show up after an update**:
  - Hard refresh the browser (`Ctrl+Shift+R` / `Cmd+Shift+R`). Cards added before v0.5.0 keep their look; use the settings icon on the card to open the wizard.
- **Remote controls are disabled**:
  - For safety, controls are automatically locked while `speed > 0`, `engine_state` is running, or the parking brake is released.

---

## Development

```bash
npm install
npm run dev      # Local preview with mock Geely Starray EM-i states
npm test         # Run Vitest unit tests
npm run check    # Run svelte-check & TypeScript validation
npm run build    # Build single-file HACS bundle -> dist/geely-connect-card.js
```

---

## Support

If this card is useful to you, consider supporting future updates and more Geely models:

<a href="https://buymeacoffee.com/islamek" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="44" /></a>
