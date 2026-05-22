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
  batteries?: BatteryConfig[];
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}
