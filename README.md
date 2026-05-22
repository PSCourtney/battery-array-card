<div align="center">

<img src="logo.svg" alt="Battery Array Card" width="128" height="128" />
</br>
<img src="https://i.ibb.co/Xkk66y4W/Screenshot-2026-05-22-161934.jpg" alt="Battery Array Card"  />


# Battery Array Card

A Home Assistant custom Lovelace card that visualizes one or more battery banks. Each battery becomes a row showing its state-of-charge as a Font Awesome battery glyph (level chosen by SOC %), a fill bar, the active charge/discharge wattage, and a bolt (charging) or down-arrow (discharging) overlay.

[![HACS Custom][hacs-shield]][hacs-url]
[![License][license-shield]](LICENSE)

</div>

[hacs-shield]: https://img.shields.io/badge/HACS-Custom-41BDF5?style=flat-square
[hacs-url]: https://github.com/hacs/integration
[license-shield]: https://img.shields.io/badge/license-MIT-blue?style=flat-square

## Features

- **Per-battery SVG layout** — each bank becomes a full-width row: battery icon, name, SOC % + fill bar, and the active power read-out.
- **SOC-driven icon** — the glyph steps through full / three-quarters / half / quarter / empty as state-of-charge falls.
- **Charge / discharge direction** — a ⚡ bolt overlay marks charging, a ↓ down-arrow marks discharging, derived from separate charge and discharge power sensors.
- **Visual GUI editor** — full `ha-form` editor with a collapsible section per battery, a colour picker, and a demo-mode toggle for previewing with fake values.
- **Automatic SOC colour** — the accent is derived from charge level (green high → amber → orange → red), or set a fixed `color` per battery to override. Offline collapses to grey.
- **Offline state** — when the SOC sensor is `unavailable`/`unknown`, the row shows a slashed battery glyph and a `—` read-out.

## Installation

### HACS

1. Open HACS → three-dot menu → **Custom repositories**.
2. Add this repository with category **Dashboard**.
3. Install **Battery Array Card** and refresh your browser.

### Manual

1. Download `battery-array-card.js` from the latest release.
2. Copy it to `<config>/www/community/battery-array-card/battery-array-card.js`.
3. In **Settings → Dashboards → Resources**, add:
   - URL: `/local/community/battery-array-card/battery-array-card.js`
   - Type: **JavaScript Module**
4. Refresh your browser.

## Usage

The card has a built-in visual editor — add it to your dashboard and the GUI form will guide you through batteries. The YAML below is what the editor produces under the hood.

```yaml
type: custom:battery-array-card
title: Batteries          # optional header
batteries:
  - name: House Bank
    soc_entity: sensor.house_battery_soc
    charge_entity: sensor.house_battery_charge_power
    discharge_entity: sensor.house_battery_discharge_power
    color: "#fbbf24"      # amber (default — omit to use the global default)

  - name: Garage Bank
    soc_entity: sensor.garage_battery_soc
    charge_entity: sensor.garage_battery_charge_power
    discharge_entity: sensor.garage_battery_discharge_power
    color: "#10b981"      # emerald
```

## Configuration

### Card

| Key                 | Type    | Required | Default | Description                                                                |
| ------------------- | ------- | -------- | ------- | -------------------------------------------------------------------------- |
| `type`              | string  | yes      | —       | `custom:battery-array-card`                                                |
| `title`             | string  | no       | —       | Optional card header text.                                                 |
| `demo_mode`         | boolean | no       | `false` | Render seeded fake values for previewing. Toggle off before going live.    |
| `hide_idle`         | boolean | no       | `false` | Hide the `IDLE` state label when a battery has no charge/discharge flow. Useful when no charge/discharge sensors are configured. Other states are unaffected. |
| `charging_color`    | string  | no       | auto    | Accent applied to **every** battery while charging (glyph, fill bar, SOC %, badge, label, wattage). A per-battery `color` still overrides; omit to use the SOC traffic-light. |
| `discharging_color` | string  | no       | auto    | As `charging_color`, applied while discharging.                            |
| `idle_color`        | string  | no       | auto    | As `charging_color`, applied while idle (no charge/discharge flow).        |
| `tap_action`        | object  | no       | —       | Default tap action applied to battery rows.                                |
| `hold_action`       | object  | no       | —       | Default hold action.                                                       |
| `double_tap_action` | object  | no       | —       | Default double-tap action.                                                 |
| `batteries`         | list    | yes      | —       | One or more batteries (see below).                                         |

### Battery

| Key                 | Type   | Required | Default      | Description                                                                                          |
| ------------------- | ------ | -------- | ------------ | ---------------------------------------------------------------------------------------------------- |
| `name`              | string | no       | —            | Display name shown on the row.                                                                       |
| `soc_entity`        | string | yes      | —            | Sensor reporting state-of-charge as a percentage (0–100). Drives the icon level and fill bar.        |
| `charge_entity`     | string | no       | —            | Sensor reporting charge power in watts. When > 0 (and ≥ discharge), the bolt overlay shows.          |
| `discharge_entity`  | string | no       | —            | Sensor reporting discharge power in watts. When > 0 (and > charge), the down-arrow overlay shows.    |
| `color`             | string | no       | auto (SOC)   | Any CSS colour. Overrides the automatic SOC-based accent for this battery's icon, fill bar, and SOC %. Omit to colour by charge level (green ≥65, amber ≥40, orange ≥15, red <15). |
| `tap_action`        | object | no       | `more-info`* | Standard HA action for the row. Defaults to `more-info` on `soc_entity`.                              |
| `hold_action`       | object | no       | —            | Standard HA action (long-press).                                                                     |
| `double_tap_action` | object | no       | —            | Standard HA action (double-tap).                                                                     |

\* When `soc_entity` is set but no explicit `tap_action` is given, tapping opens its more-info dialog. Set `tap_action: { action: "none" }` to disable.

## Visual states

| SOC %   | Glyph                 |
| ------- | --------------------- |
| ≥ 90    | battery-full          |
| ≥ 65    | battery-three-quarters|
| ≥ 40    | battery-half          |
| ≥ 15    | battery-quarter       |
| < 15    | battery-empty         |

| State       | When                                              | Visual                                            |
| ----------- | ------------------------------------------------- | ------------------------------------------------- |
| Charging    | `charge_entity` > 0 (and ≥ discharge)             | Accent-coloured glyph + ⚡ bolt overlay.          |
| Discharging | `discharge_entity` > 0 (and > charge)             | Accent-coloured glyph + ↓ down-arrow overlay.     |
| Idle        | No power flow                                     | Dim grey glyph, no overlay, watts hidden.         |
| Offline     | `soc_entity` is `unavailable`/`unknown`           | Slashed battery glyph, `—` read-out.              |

## Demo mode

Set `demo_mode: true` (or tick the box in the editor) to render the card with seeded fake values — useful for previewing layouts and screenshots without real sensors. Switch it off before saving the dashboard.

## Development

```bash
npm install
npm run watch   # rebuilds dist/battery-array-card.js on change
```

Copy `dist/battery-array-card.js` into `<config>/www/` (or point a Lovelace resource at a dev server) to test in HA.

## License

[MIT](LICENSE)
