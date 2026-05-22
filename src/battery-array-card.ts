import { LitElement, html, css, svg, TemplateResult, SVGTemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  ActionConfig,
  ActionHandlerEvent,
  HomeAssistant,
  LovelaceCard,
  LovelaceCardEditor,
  handleAction,
  hasAction,
} from "custom-card-helpers";
import { BatteryArrayCardConfig, BatteryConfig } from "./types";
import { CARD_NAME, CARD_VERSION, EDITOR_NAME } from "./const";
import {
  ICON_BATTERY_VIEWBOX,
  ICON_BATTERY_FULL_PATH,
  ICON_BATTERY_THREE_QUARTERS_PATH,
  ICON_BATTERY_HALF_PATH,
  ICON_BATTERY_QUARTER_PATH,
  ICON_BATTERY_EMPTY_PATH,
  ICON_BOLT_VIEWBOX,
  ICON_BOLT_PATH,
  ICON_ARROW_DOWN_VIEWBOX,
  ICON_ARROW_DOWN_PATH,
} from "./icons";
import { actionHandler } from "./utils/action-handler";

interface ActionTargetConfig {
  entity?: string;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

interface InteractiveTarget {
  config: ActionTargetConfig;
  hasHold: boolean;
  hasDouble: boolean;
}

import "./editor";

const OFFLINE_STATES = new Set(["unavailable", "unknown"]);

console.info(
  `%c BATTERY-ARRAY-CARD %c v${CARD_VERSION} `,
  "color: white; background: #16a34a; font-weight: 700;",
  "color: #16a34a; background: white; font-weight: 700;",
);

interface CustomCardEntry {
  type: string;
  name: string;
  description: string;
  preview?: boolean;
  documentationURL?: string;
}

const w = window as unknown as { customCards?: CustomCardEntry[] };
w.customCards = w.customCards || [];
w.customCards.push({
  type: CARD_NAME,
  name: "Battery Array Card",
  description: "Visualize battery banks: state-of-charge and charge/discharge power",
  preview: false,
});

const COLORS = {
  line: "var(--divider-color, #3a3a44)",
  dim: "var(--disabled-text-color, #7a7a85)",
  sub: "var(--secondary-text-color, #c4c4cc)",
  muted: "var(--secondary-text-color, #9a9aa3)",
  text: "var(--primary-text-color, #ffffff)",
  amber: "#fbbf24",
  green: "#22c55e",
  orange: "#f97316",
  red: "#ef4444",
};

const FONT_MONO =
  "ui-monospace, 'SF Mono', 'JetBrains Mono', Consolas, monospace";
const FONT_SANS = "-apple-system, 'Segoe UI', Roboto, sans-serif";

const VW = 560;
const PAD_X = 30;
const FOOTER_H = 24;
const ROW_H = 116;

// Battery icon box (within a row).
const ICON_W = 104;
const ICON_H = 60;
const ICON_TOP = (ROW_H - ICON_H) / 2;
const TEXT_X = PAD_X + ICON_W + 20;
const BAR_RIGHT = VW - PAD_X - 116;

// SOC → battery glyph thresholds (percent).
const SOC_FULL = 90;
const SOC_THREE_QUARTERS = 65;
const SOC_HALF = 40;
const SOC_QUARTER = 15;

@customElement(CARD_NAME)
export class BatteryArrayCard extends LitElement implements LovelaceCard {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @state() private _config?: BatteryArrayCardConfig;

  public static async getConfigElement(): Promise<LovelaceCardEditor> {
    return document.createElement(EDITOR_NAME) as LovelaceCardEditor;
  }

  public static getStubConfig(): Partial<BatteryArrayCardConfig> {
    return {
      batteries: [
        {
          name: "House Bank",
          soc_entity: "",
          charge_entity: "",
          discharge_entity: "",
        },
      ],
    };
  }

  public setConfig(config: BatteryArrayCardConfig): void {
    if (!config) {
      throw new Error("Invalid configuration");
    }
    if (!Array.isArray(config.batteries)) {
      throw new Error("`batteries` must be a list");
    }
    this._config = config;
  }

  public getCardSize(): number {
    const n = this._config?.batteries?.length ?? 1;
    return 1 + n * 2;
  }

  private _isOffline(entity?: string): boolean {
    if (!entity) return true;
    const stateObj = this.hass?.states[entity];
    if (!stateObj) return true;
    return OFFLINE_STATES.has(stateObj.state);
  }

  private _num(entity?: string): number {
    if (!entity) return 0;
    const stateObj = this.hass?.states[entity];
    if (!stateObj || OFFLINE_STATES.has(stateObj.state)) return 0;
    const v = parseFloat(stateObj.state);
    return Number.isFinite(v) ? v : 0;
  }

  private _actionTarget(
    source: ActionTargetConfig | undefined,
    fallbackEntity?: string,
  ): InteractiveTarget | null {
    const tap = source?.tap_action;
    const hold = source?.hold_action;
    const dbl = source?.double_tap_action;
    const entity = source?.entity || fallbackEntity;

    let resolvedTap = tap;
    if (!resolvedTap && entity) {
      resolvedTap = { action: "more-info" } as ActionConfig;
    }

    if (!resolvedTap && !hasAction(hold) && !hasAction(dbl)) {
      return null;
    }

    return {
      config: {
        entity,
        tap_action: resolvedTap,
        hold_action: hold,
        double_tap_action: dbl,
      },
      hasHold: hasAction(hold),
      hasDouble: hasAction(dbl),
    };
  }

  private _handleAction(ev: ActionHandlerEvent, config: ActionTargetConfig) {
    if (!this.hass || !ev.detail?.action) return;
    handleAction(this, this.hass, config, ev.detail.action);
  }

  // Pseudo-random 0..99 derived from a small integer key. Same key always
  // yields the same value — demo readings stay stable across re-renders.
  private _demoHash(key: number): number {
    return ((key * 2654435761) >>> 0) % 100;
  }

  // Demo reading for a battery: stable SOC plus a charge/discharge/idle mood.
  private _demoBattery(i: number): {
    soc: number;
    charging: boolean;
    discharging: boolean;
    watts: number;
  } {
    const soc = this._demoHash(i * 137 + 7);
    const mood = this._demoHash(i * 271 + 13);
    const watts = 80 + this._demoHash(i * 53 + 29) * 30;
    if (mood < 40) return { soc, charging: true, discharging: false, watts };
    if (mood < 75) return { soc, charging: false, discharging: true, watts };
    return { soc, charging: false, discharging: false, watts: 0 };
  }

  private _batteryState(b: BatteryConfig, i: number): {
    soc: number;
    charging: boolean;
    discharging: boolean;
    watts: number;
    offline: boolean;
  } {
    if (this._config?.demo_mode === true) {
      return { ...this._demoBattery(i), offline: false };
    }
    const offline = this._isOffline(b.soc_entity);
    const soc = this._num(b.soc_entity);
    const chargeW = this._num(b.charge_entity);
    const dischargeW = this._num(b.discharge_entity);
    const charging = chargeW > 0 && chargeW >= dischargeW;
    const discharging = dischargeW > 0 && dischargeW > chargeW;
    const watts = charging ? chargeW : discharging ? dischargeW : 0;
    return { soc, charging, discharging, watts, offline };
  }

  // Automatic accent from SOC (traffic-light): green high, amber mid, orange
  // low, red critical. Used when a battery has no explicit `color` override.
  private _socColor(soc: number): string {
    if (soc >= SOC_THREE_QUARTERS) return COLORS.green;
    if (soc >= SOC_HALF) return COLORS.amber;
    if (soc >= SOC_QUARTER) return COLORS.orange;
    return COLORS.red;
  }

  private _socIconPath(soc: number): string {
    if (soc >= SOC_FULL) return ICON_BATTERY_FULL_PATH;
    if (soc >= SOC_THREE_QUARTERS) return ICON_BATTERY_THREE_QUARTERS_PATH;
    if (soc >= SOC_HALF) return ICON_BATTERY_HALF_PATH;
    if (soc >= SOC_QUARTER) return ICON_BATTERY_QUARTER_PATH;
    return ICON_BATTERY_EMPTY_PATH;
  }

  protected render(): TemplateResult {
    if (!this._config || !this.hass) return html``;
    const batteries = this._config.batteries ?? [];
    const title = this._config.title?.trim();
    const titleH = title ? 56 : 16;

    const VH = titleH + (batteries.length || 1) * ROW_H + FOOTER_H;

    return html`
      <ha-card>
        <svg
          viewBox="0 0 ${VW} ${VH}"
          preserveAspectRatio="xMidYMid meet"
          xmlns="http://www.w3.org/2000/svg"
        >
          ${title ? this._renderTitle(title) : svg``}
          ${batteries.length === 0
            ? this._renderEmpty(VH)
            : batteries.map((b, i) =>
                this._renderBattery(b, i, titleH + i * ROW_H),
              )}
        </svg>
      </ha-card>
    `;
  }

  private _renderTitle(title: string): SVGTemplateResult {
    return svg`
      <text
        x=${PAD_X}
        y="38"
        style="fill: ${COLORS.text}"
        font-family=${FONT_SANS}
        font-size="22"
        letter-spacing="3"
        font-weight="700"
      >${title.toUpperCase()}</text>
      <line
        x1=${PAD_X}
        y1="50"
        x2=${VW - PAD_X}
        y2="50"
        style="stroke: ${COLORS.line}"
        stroke-width="1.25"
      />
    `;
  }

  private _renderBattery(
    b: BatteryConfig,
    i: number,
    y0: number,
  ): SVGTemplateResult {
    const { soc, charging, discharging, watts, offline } = this._batteryState(
      b,
      i,
    );
    // Explicit per-battery colour wins; otherwise the accent is derived from
    // SOC. Idle batteries keep the SOC colour (just slightly dimmed) so charge
    // level still reads at a glance; only offline collapses to grey.
    // Card-level per-state accent overrides (charging/discharging/idle). When
    // set they colour the whole row for batteries in that state; an explicit
    // per-battery `color` still wins, and SOC traffic-light remains the
    // fallback when neither is configured.
    const stateAccent = offline
      ? undefined
      : charging
        ? this._config?.charging_color || undefined
        : discharging
          ? this._config?.discharging_color || undefined
          : this._config?.idle_color || undefined;
    const accent = b.color ?? stateAccent ?? this._socColor(soc);
    const active = !offline && (charging || discharging);
    const iconColor = offline ? COLORS.dim : accent;
    const iconOpacity = offline ? 0.6 : active ? 1 : 0.82;

    const iconY = y0 + ICON_TOP;
    // The battery glyph (viewBox 576×512) is height-fit into the icon box, so it
    // renders centred horizontally. Place the charge/discharge badge on the
    // body's top-left corner so it reads like a corner badge rather than sitting
    // across the middle of the glyph.
    const battScale = ICON_H / 512;
    const battLeft = PAD_X + (ICON_W - 576 * battScale) / 2;
    const badgeCx = battLeft;
    const badgeCy = iconY + 96 * battScale;

    const nameColor = offline ? COLORS.sub : COLORS.text;
    const stateLabel = offline
      ? "OFFLINE"
      : charging
        ? "CHARGING"
        : discharging
          ? "DISCHARGING"
          : "IDLE";
    const stateColor = offline
      ? COLORS.muted
      : active
        ? accent
        : stateAccent ?? COLORS.muted;
    // Idle batteries can opt out of the state label entirely (e.g. when no
    // charge/discharge sensors exist). Only the idle case is hidden.
    const idle = !offline && !charging && !discharging;
    const showState = !(idle && this._config?.hide_idle === true);

    const socColor = offline ? COLORS.muted : accent;
    const socText = offline ? "—" : String(Math.round(soc));
    const fillRatio = offline ? 0 : Math.min(1, Math.max(0, soc / 100));

    const showKW = watts >= 1000;
    const wattsValue = showKW ? (watts / 1000).toFixed(2) : String(Math.round(watts));
    const wattsUnit = showKW ? " kW" : " W";

    const interactive = this._actionTarget(b, b.soc_entity);

    const content = svg`
      <svg
        class="batt-icon"
        x=${PAD_X}
        y=${iconY}
        width=${ICON_W}
        height=${ICON_H}
        viewBox=${ICON_BATTERY_VIEWBOX}
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d=${this._socIconPath(soc)}
          style="fill: ${iconColor}"
          opacity=${iconOpacity}
        />
      </svg>

      ${
        offline
          ? svg`
              <line
                x1=${PAD_X + 12}
                y1=${iconY + 8}
                x2=${PAD_X + ICON_W - 12}
                y2=${iconY + ICON_H - 8}
                style="stroke: ${COLORS.muted}"
                stroke-width="5"
                stroke-linecap="round"
              />
            `
          : svg``
      }

      ${
        !offline && charging
          ? this._renderOverlay(
              ICON_BOLT_VIEWBOX,
              ICON_BOLT_PATH,
              badgeCx,
              badgeCy,
              accent,
            )
          : svg``
      }
      ${
        !offline && discharging
          ? this._renderOverlay(
              ICON_ARROW_DOWN_VIEWBOX,
              ICON_ARROW_DOWN_PATH,
              badgeCx,
              badgeCy,
              accent,
            )
          : svg``
      }

      <text
        x=${TEXT_X}
        y=${y0 + 44}
        style="fill: ${nameColor}"
        font-family=${FONT_SANS}
        font-size="22"
        letter-spacing="3"
        font-weight="700"
      >${(b.name ?? "").toUpperCase()}</text>
      ${
        showState
          ? svg`
              <text
                x=${TEXT_X}
                y=${y0 + 66}
                style="fill: ${stateColor}"
                font-family=${FONT_SANS}
                font-size="13"
                letter-spacing="2"
                font-weight="600"
              >${stateLabel}</text>
            `
          : svg``
      }

      ${
        offline
          ? svg``
          : svg`
              <rect
                x=${TEXT_X}
                y=${y0 + 80}
                width=${BAR_RIGHT - TEXT_X}
                height="6"
                rx="3"
                style="fill: ${COLORS.line}"
              />
              ${
                fillRatio > 0.01
                  ? svg`
                      <rect
                        x=${TEXT_X}
                        y=${y0 + 80}
                        width=${fillRatio * (BAR_RIGHT - TEXT_X)}
                        height="6"
                        rx="3"
                        style="fill: ${accent}"
                      />
                    `
                  : svg``
              }
            `
      }

      <text
        x=${VW - PAD_X}
        y=${y0 + 50}
        text-anchor="end"
        style="fill: ${socColor}"
        font-family=${FONT_MONO}
        font-size="36"
        font-weight="600"
        letter-spacing="-0.5"
      >${socText}<tspan
          font-size="18"
          style="fill: ${COLORS.muted}"
          letter-spacing="0"
          font-weight="500"
        > %</tspan></text>

      ${
        offline || watts <= 0
          ? svg``
          : svg`
              <text
                x=${VW - PAD_X}
                y=${y0 + 82}
                text-anchor="end"
                style="fill: ${accent}"
                font-family=${FONT_MONO}
                font-size="22"
                font-weight="600"
                letter-spacing="-0.5"
              >${wattsValue}<tspan
                  font-size="14"
                  style="fill: ${COLORS.muted}"
                  letter-spacing="0"
                  font-weight="500"
                >${wattsUnit}</tspan></text>
            `
      }
    `;

    const divider = svg`
      <line
        x1=${PAD_X}
        y1=${y0 + ROW_H}
        x2=${VW - PAD_X}
        y2=${y0 + ROW_H}
        style="stroke: ${COLORS.line}"
        stroke-width="1.25"
      />
    `;

    return svg`
      ${
        interactive
          ? svg`
              <g
                class="batt-row interactive"
                @action=${(e: ActionHandlerEvent) =>
                  this._handleAction(e, interactive.config)}
                .actionHandler=${actionHandler({
                  hasHold: interactive.hasHold,
                  hasDoubleClick: interactive.hasDouble,
                })}
              >
                <rect
                  x=${PAD_X}
                  y=${y0 + 4}
                  width=${VW - 2 * PAD_X}
                  height=${ROW_H - 8}
                  fill="transparent"
                />
                ${content}
              </g>
            `
          : content
      }
      ${divider}
    `;
  }

  // Small charging/discharging badge pinned to the battery glyph's top-left
  // corner. Drawn over a dark backing disc so it stays legible against the
  // (accent-coloured) battery.
  private _renderOverlay(
    viewBox: string,
    path: string,
    cx: number,
    cy: number,
    accent: string,
  ): SVGTemplateResult {
    const r = 9;
    const inner = 11;
    return svg`
      <circle cx=${cx} cy=${cy} r=${r} style="fill: ${COLORS.text}" />
      <svg
        x=${cx - inner / 2}
        y=${cy - inner / 2}
        width=${inner}
        height=${inner}
        viewBox=${viewBox}
        preserveAspectRatio="xMidYMid meet"
      >
        <path d=${path} style="fill: ${accent}" />
      </svg>
    `;
  }

  private _renderEmpty(vh: number): SVGTemplateResult {
    return svg`
      <text
        x=${VW / 2}
        y=${vh / 2}
        text-anchor="middle"
        style="fill: ${COLORS.sub}"
        font-family=${FONT_SANS}
        font-size="20"
        letter-spacing="3"
        font-weight="600"
      >NO BATTERIES CONFIGURED</text>
    `;
  }

  static styles = css`
    :host {
      display: block;
    }
    ha-card {
      padding: 0;
      overflow: hidden;
    }
    svg {
      width: 100%;
      height: auto;
      display: block;
    }
    .batt-icon {
      transition: opacity 0.18s ease;
    }
    .batt-row.interactive {
      cursor: pointer;
    }
    .batt-row.interactive:hover .batt-icon {
      opacity: 0.82;
    }
  `;
}
