# Geely Connect Card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)

A Home Assistant Lovelace custom card for Geely vehicles using the **`geely_connect`** integration, extracted from `bastion-ha`.

## Features

- **Zero-config auto-discovery** — automatically detects your `geely_connect` device and maps all available entities (cars with fewer entities simply hide unavailable rows).
- **Hero & Energy overview** — total range, electric/fuel split, battery & fuel gauges, live AC/DC charging power, current, voltage, and estimated completion time.
- **Quick actions with safety lock** — lock/unlock, climate, defrost, seat heating, window ventilation, trunk, find car, and charging, with 2-tap confirmation for opening/unlocking and automatic lockout while driving.
- **Climate & Cabin** — inside/outside temperature, cabin humidity, target temperature stepper, driver/passenger seat heating & ventilation matrix, steering wheel heat, defrost, parking comfort, G-Clean, and scheduled trips.
- **Doors, Windows & Tires** — top-down vehicle view with live open door/trunk/hood/sunroof highlights, tire pressure & temperature pills with low/flat warnings, and window/sunroof/sunshade controls.
- **Charging & Battery** — live status, time to full, charging & scheduled charging switches, start/end schedule time pickers, battery temperature maintenance, and HV telemetry.
- **Driving & Consumption** — electric vs. fuel mileage bar, average & last trip consumption, Trip A/B, and average speed.
- **Location** — dark map preview centered on the vehicle (tap to open Home Assistant's native map dialog), zone, and altitude.
- **Diagnostics & Service** — engine oil health & 12 V battery health bars, service countdown, engine status/RPM/coolant, and driver seatbelt.
- **Exterior vehicle colors** — choose from all 6 official Geely Starray EM-i paint finishes (`white`, `silver`, `grey`, `black`, `blue`, `green`) applied to both side and top-down views, or supply custom image URLs.
- **Bilingual UI (English default)** — defaults to English (`en`), with Croatian (`hr`) and automatic Home Assistant language (`auto`) options.
- **Responsive container layout** — adapts smoothly across full-width panel views, grid sections, popups, tablets, and phones.

## Installation (HACS)

1. Open **HACS** in Home Assistant.
2. Go to **Frontend** (or **Dashboards**) → menu (`⋮`) → **Custom repositories**.
3. Add `https://github.com/slamek10/geely-connect-card` with category **Dashboard** (Lovelace).
4. Search for **Geely Connect Card** and click **Download**.
5. Reload your browser.

## Usage

### Minimal (auto-detected)

```yaml
type: custom:geely-connect-card
```

### Full configuration options

```yaml
type: custom:geely-connect-card
device_id: f26fa7c0geely # Optional: Home Assistant device_id (if you have multiple Geely cars)
entity_prefix: garaza_geely_starray_em_i # Optional: fallback prefix if entity registry lookup is unavailable
name: Geely Starray EM-i # Optional: custom vehicle title
color: white # Optional: 'white' (default) | 'silver' | 'grey' | 'black' | 'blue' | 'green'
language: en # Optional: 'en' (default) | 'hr' | 'auto'
image: /local/my-geely-side.webp # Optional: custom side-view image
top_image: /local/my-geely-top.webp # Optional: custom top-down image
show_header: true # Optional (default: true)
show_chips: true # Optional (default: true)
show_footer: true # Optional (default: true)
```

### Available Colors

| Config value | Paint name |
| --- | --- |
| `white` | Alpine White *(default)* |
| `silver` | Cloudveil Silver |
| `grey` | Volcanic Grey |
| `black` | Polar Black |
| `blue` | Glacier Blue |
| `green` | Jungle Green |

> **Tip:** For the best desktop/tablet experience, place this card in a **Panel** view, a full-width **Sections** row, or inside a popup (e.g. `browser_mod`).

## Development

```bash
npm install
npm test
npm run check
npm run build
```

The production single-file bundle is output to `dist/geely-connect-card.js` with car graphics inlined.
