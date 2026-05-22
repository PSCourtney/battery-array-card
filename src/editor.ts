import { LitElement, html, css, TemplateResult, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import {
  ActionConfig,
  HomeAssistant,
  LovelaceCardEditor,
} from "custom-card-helpers";
import { BatteryArrayCardConfig, BatteryConfig } from "./types";
import { EDITOR_NAME } from "./const";
import { loadHaForm } from "./utils/load-ha-form";

const isActiveAction = (a: ActionConfig | undefined): boolean =>
  !!a && typeof a === "object" && !!a.action && a.action !== "none";

const DEFAULT_COLOR = "#fbbf24";

const CARD_SCHEMA = [
  { name: "title", selector: { text: {} } },
  { name: "demo_mode", selector: { boolean: {} } },
  { name: "hide_idle", selector: { boolean: {} } },
  { name: "tap_action", selector: { ui_action: {} } },
  { name: "hold_action", selector: { ui_action: {} } },
  { name: "double_tap_action", selector: { ui_action: {} } },
] as const;

const BATTERY_SCHEMA = [
  { name: "name", selector: { text: {} } },
  { name: "soc_entity", selector: { entity: { domain: "sensor" } } },
  { name: "charge_entity", selector: { entity: { domain: "sensor" } } },
  { name: "discharge_entity", selector: { entity: { domain: "sensor" } } },
  { name: "tap_action", selector: { ui_action: {} } },
  { name: "hold_action", selector: { ui_action: {} } },
  { name: "double_tap_action", selector: { ui_action: {} } },
] as const;

interface BatteryFormData {
  name?: string;
  soc_entity?: string;
  charge_entity?: string;
  discharge_entity?: string;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

@customElement(EDITOR_NAME)
export class BatteryArrayCardEditor
  extends LitElement
  implements LovelaceCardEditor
{
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: BatteryArrayCardConfig;

  public connectedCallback(): void {
    super.connectedCallback();
    void loadHaForm();
  }

  public setConfig(config: BatteryArrayCardConfig): void {
    this._config = config;
  }

  protected render(): TemplateResult {
    if (!this._config) return html``;
    const batteries = this._config.batteries ?? [];
    const cardData = {
      title: this._config.title ?? "",
      demo_mode: this._config.demo_mode === true,
      hide_idle: this._config.hide_idle === true,
      tap_action: this._config.tap_action,
      hold_action: this._config.hold_action,
      double_tap_action: this._config.double_tap_action,
    };

    return html`
      <div class="root">
        <ha-form
          .hass=${this.hass}
          .data=${cardData}
          .schema=${CARD_SCHEMA}
          .computeLabel=${this._cardLabel}
          @value-changed=${this._cardFormChanged}
        ></ha-form>

        <div class="state-colors">
          ${this._renderStateColor("charging_color", "Charging color", "#22c55e")}
          ${this._renderStateColor("discharging_color", "Discharging color", "#f97316")}
          ${this._renderStateColor("idle_color", "Idle color", "#9a9aa3")}
        </div>

        ${batteries.length === 0
          ? html`<div class="hint">
              No batteries yet — click below to add one.
            </div>`
          : batteries.map((b, i) => this._renderBatteryPanel(b, i))}

        <button class="add" @click=${this._addBattery}>+ Add Battery</button>
      </div>
    `;
  }

  private _renderBatteryPanel(
    b: BatteryConfig,
    i: number,
  ): TemplateResult {
    const data: BatteryFormData = {
      name: b.name ?? "",
      soc_entity: b.soc_entity ?? "",
      charge_entity: b.charge_entity ?? "",
      discharge_entity: b.discharge_entity ?? "",
      tap_action: b.tap_action,
      hold_action: b.hold_action,
      double_tap_action: b.double_tap_action,
    };
    const headerText = b.name?.trim() || `Battery ${i + 1}`;
    const subtitle = b.soc_entity || "—";

    return html`
      <ha-expansion-panel outlined class="battery-expander">
        <div slot="header" class="exp-header">
          <span class="exp-title">${headerText}</span>
          <span class="exp-meta exp-entity">${subtitle}</span>
          <button
            class="remove icon"
            title="Remove battery"
            @click=${(e: Event) => this._removeBatteryClick(e, i)}
          >×</button>
        </div>

        <div class="exp-body">
          <ha-form
            .hass=${this.hass}
            .data=${data}
            .schema=${BATTERY_SCHEMA}
            .computeLabel=${this._batteryLabel}
            @value-changed=${(e: CustomEvent<{ value: BatteryFormData }>) =>
              this._batteryFormChanged(i, e.detail.value)}
          ></ha-form>

          <label class="color-row">
            <span>Color (active accent)</span>
            <input
              type="color"
              .value=${b.color ?? DEFAULT_COLOR}
              @change=${(e: Event) =>
                this._setBatteryColor(
                  i,
                  (e.target as HTMLInputElement).value,
                )}
            />
            ${b.color
              ? html`<button
                  class="clear"
                  title="Reset to default"
                  @click=${() => this._setBatteryColor(i, undefined)}
                >reset</button>`
              : nothing}
          </label>
        </div>
      </ha-expansion-panel>
    `;
  }

  private _batteryLabel = (s: { name: string }): string => {
    const labels: Record<string, string> = {
      name: "Battery name",
      soc_entity: "State-of-charge sensor (%)",
      charge_entity: "Charge power sensor (W) — optional",
      discharge_entity: "Discharge power sensor (W) — optional",
      tap_action: "Tap action",
      hold_action: "Hold action",
      double_tap_action: "Double-tap action",
    };
    return labels[s.name] ?? s.name;
  };

  // ── Mutations ────────────────────────────────────────────────────────

  private _save(config: BatteryArrayCardConfig): void {
    this._config = config;
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private _cardLabel = (s: { name: string }): string => {
    const labels: Record<string, string> = {
      title: "Title (optional)",
      demo_mode: "Demo mode (preview with fake values)",
      hide_idle: "Hide idle state label",
      tap_action: "Default tap action",
      hold_action: "Default hold action",
      double_tap_action: "Default double-tap action",
    };
    return labels[s.name] ?? s.name;
  };

  private _cardFormChanged = (
    e: CustomEvent<{
      value: {
        title?: string;
        demo_mode?: boolean;
        hide_idle?: boolean;
        tap_action?: ActionConfig;
        hold_action?: ActionConfig;
        double_tap_action?: ActionConfig;
      };
    }>,
  ) => {
    const v = e.detail.value;
    const next: BatteryArrayCardConfig = { ...this._config! };
    if (v.title && v.title.length > 0) {
      next.title = v.title;
    } else {
      delete next.title;
    }
    if (v.demo_mode === true) {
      next.demo_mode = true;
    } else {
      delete next.demo_mode;
    }
    if (v.hide_idle === true) {
      next.hide_idle = true;
    } else {
      delete next.hide_idle;
    }
    if (isActiveAction(v.tap_action)) next.tap_action = v.tap_action;
    else delete next.tap_action;
    if (isActiveAction(v.hold_action)) next.hold_action = v.hold_action;
    else delete next.hold_action;
    if (isActiveAction(v.double_tap_action))
      next.double_tap_action = v.double_tap_action;
    else delete next.double_tap_action;
    this._save(next);
  };

  private _addBattery = () => {
    const batteries = [...(this._config!.batteries ?? [])];
    batteries.push({ name: "New Battery", soc_entity: "" });
    this._save({ ...this._config!, batteries });
  };

  private _removeBatteryClick(e: Event, i: number): void {
    e.stopPropagation();
    const batteries = [...(this._config!.batteries ?? [])];
    batteries.splice(i, 1);
    this._save({ ...this._config!, batteries });
  }

  private _batteryFormChanged(i: number, value: BatteryFormData): void {
    const batteries = [...(this._config!.batteries ?? [])];
    const next: BatteryConfig = {
      ...batteries[i],
      soc_entity: value.soc_entity ?? "",
    };

    if (value.name && value.name.length > 0) next.name = value.name;
    else delete next.name;

    if (value.charge_entity && value.charge_entity.length > 0)
      next.charge_entity = value.charge_entity;
    else delete next.charge_entity;

    if (value.discharge_entity && value.discharge_entity.length > 0)
      next.discharge_entity = value.discharge_entity;
    else delete next.discharge_entity;

    if (isActiveAction(value.tap_action)) next.tap_action = value.tap_action;
    else delete next.tap_action;
    if (isActiveAction(value.hold_action))
      next.hold_action = value.hold_action;
    else delete next.hold_action;
    if (isActiveAction(value.double_tap_action))
      next.double_tap_action = value.double_tap_action;
    else delete next.double_tap_action;

    batteries[i] = next;
    this._save({ ...this._config!, batteries });
  }

  private _renderStateColor(
    key: "charging_color" | "discharging_color" | "idle_color",
    label: string,
    fallback: string,
  ): TemplateResult {
    const val = this._config?.[key];
    return html`
      <label class="color-row">
        <span>${label}</span>
        <input
          type="color"
          .value=${val ?? fallback}
          @change=${(e: Event) =>
            this._setCardColor(key, (e.target as HTMLInputElement).value)}
        />
        ${val
          ? html`<button
              class="clear"
              title="Reset to default (SOC / per-battery)"
              @click=${() => this._setCardColor(key, undefined)}
            >reset</button>`
          : nothing}
      </label>
    `;
  }

  private _setCardColor(
    key: "charging_color" | "discharging_color" | "idle_color",
    value: string | undefined,
  ): void {
    const next: BatteryArrayCardConfig = { ...this._config! };
    if (value === undefined || value === "") {
      delete next[key];
    } else {
      next[key] = value;
    }
    this._save(next);
  }

  private _setBatteryColor(i: number, value: string | undefined): void {
    const batteries = [...(this._config!.batteries ?? [])];
    const next = { ...batteries[i] };
    if (value === undefined || value === "") {
      delete next.color;
    } else {
      next.color = value;
    }
    batteries[i] = next;
    this._save({ ...this._config!, batteries });
  }

  static styles = css`
    :host {
      display: block;
    }
    .root {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding: 8px 0;
    }
    .hint {
      font-size: 13px;
      color: var(--secondary-text-color);
      padding: 4px 0;
    }
    ha-textfield {
      width: 100%;
    }
    ha-expansion-panel {
      border-radius: 8px;
      --expansion-panel-summary-padding: 0 12px;
      --expansion-panel-content-padding: 0 12px 12px;
    }
    .exp-header {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: 1 1 auto;
      min-width: 0;
    }
    .exp-title {
      flex: 0 0 auto;
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .exp-meta {
      flex: 1 1 auto;
      min-width: 0;
      color: var(--secondary-text-color);
      font-size: 12px;
      text-align: right;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .exp-entity {
      font-family: ui-monospace, "SF Mono", Consolas, monospace;
      font-size: 11px;
    }
    .remove.icon {
      flex: 0 0 auto;
      background: transparent;
      border: none;
      cursor: pointer;
      color: var(--secondary-text-color);
      font-size: 22px;
      line-height: 1;
      padding: 4px 8px;
      border-radius: 4px;
    }
    .remove.icon:hover {
      color: var(--error-color, #db4437);
      background: var(--secondary-background-color);
    }
    .exp-body {
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding-top: 8px;
    }
    .add {
      padding: 10px;
      cursor: pointer;
      background: transparent;
      border: 1px dashed var(--divider-color);
      border-radius: 6px;
      color: var(--primary-text-color);
      font: inherit;
      text-align: center;
    }
    .add:hover {
      background: var(--secondary-background-color);
    }
    .color-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .color-row span {
      font-size: 13px;
      color: var(--primary-text-color);
    }
    .color-row input[type="color"] {
      width: 48px;
      height: 36px;
      border: 1px solid var(--divider-color);
      border-radius: 4px;
      cursor: pointer;
      padding: 2px;
      background: transparent;
    }
    .clear {
      background: transparent;
      border: 1px solid var(--divider-color);
      border-radius: 4px;
      cursor: pointer;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 12px;
      padding: 4px 8px;
    }
    .clear:hover {
      color: var(--error-color, #db4437);
    }
  `;
}
