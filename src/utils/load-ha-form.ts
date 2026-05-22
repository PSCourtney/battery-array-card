// Force-register HA's editor components (ha-form, ha-entity-picker, mwc-list,
// ha-combo-box, ha-expansion-panel, etc.) by triggering a known card's
// getConfigElement, which has the side effect of pulling in those components.
//
// Pattern adapted from power-flow-card-plus
// (https://github.com/flixlix/power-flow-card-plus, MIT). Without this call
// the bare custom elements may exist in the page but their dependent sub-
// elements aren't registered, which causes dropdowns to render but never
// open and entity pickers to silently no-op on click.

type CardElementWithConfig = {
  getConfigElement?: () => HTMLElement;
};

type WindowWithCardHelpers = Window & {
  loadCardHelpers?: () => Promise<unknown>;
};

export const loadHaForm = async (): Promise<void> => {
  if (
    customElements.get("ha-form") &&
    customElements.get("ha-entity-picker") &&
    customElements.get("ha-expansion-panel")
  ) {
    return;
  }

  try {
    if (!customElements.get("ha-form")) {
      (
        customElements.get("hui-button-card") as
          | CardElementWithConfig
          | undefined
      )?.getConfigElement?.();
    }
    if (!customElements.get("ha-entity-picker")) {
      (
        customElements.get("hui-entities-card") as
          | CardElementWithConfig
          | undefined
      )?.getConfigElement?.();
    }
  } catch {
    // swallow — best-effort registration
  }

  if (customElements.get("ha-form")) return;

  try {
    await (window as WindowWithCardHelpers).loadCardHelpers?.();
  } catch {
    // swallow
  }
};
