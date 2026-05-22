import type { ActionConfig, LovelaceCardConfig } from "custom-card-helpers";

export interface BatteryConfig {
  name?: string;
  // State-of-charge sensor (reports a percentage, 0–100).
  soc_entity: string;
  // Optional separate power sensors (watts). Whichever reads > 0 sets the
  // charge/discharge direction; charging shows the bolt, discharging the arrow.
  charge_entity?: string;
  discharge_entity?: string;
  // Active accent colour (hex). Defaults to amber.
  color?: string;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

export interface BatteryArrayCardConfig extends LovelaceCardConfig {
  type: string;
  title?: string;
  demo_mode?: boolean;
  // Hide the "IDLE" state label when a battery has no active charge/discharge
  // flow. Useful when no charge/discharge sensors are configured. Other states
  // (charging/discharging/offline) are unaffected.
  hide_idle?: boolean;
  // Global per-state accent colours applied to every battery in that state
  // (whole row: glyph, fill bar, SOC %, badge, label, and wattage). An explicit
  // per-battery `color` still wins; SOC traffic-light is the fallback when
  // neither is set.
  charging_color?: string;
  discharging_color?: string;
  idle_color?: string;
  batteries?: BatteryConfig[];
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}
