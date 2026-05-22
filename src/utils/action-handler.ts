import { noChange } from "lit";
import {
  AttributePart,
  Directive,
  DirectiveParameters,
  directive,
  PartInfo,
  PartType,
} from "lit/directive.js";

export interface ActionHandlerOptions {
  hasHold?: boolean;
  hasDoubleClick?: boolean;
  disabled?: boolean;
}

interface BoundElement extends Element {
  __ahCleanup?: () => void;
  __ahKey?: string;
}

const HOLD_MS = 500;
const DOUBLE_TAP_MS = 250;

const fire = (el: Element, action: "tap" | "hold" | "double_tap") => {
  el.dispatchEvent(
    new CustomEvent("action", {
      bubbles: true,
      composed: true,
      detail: { action },
    }),
  );
};

const bind = (el: BoundElement, options: ActionHandlerOptions) => {
  const key = `${options.disabled ? "d" : ""}${options.hasHold ? "h" : ""}${
    options.hasDoubleClick ? "x" : ""
  }`;
  if (el.__ahKey === key) return;
  el.__ahCleanup?.();

  if (options.disabled) {
    el.__ahKey = key;
    el.__ahCleanup = () => {
      delete el.__ahCleanup;
      delete el.__ahKey;
    };
    return;
  }

  let holdTimer: number | undefined;
  let suppressClick = false;
  let lastTap = 0;
  let pendingTap: number | undefined;

  const onPointerDown = () => {
    suppressClick = false;
    if (options.hasHold) {
      holdTimer = window.setTimeout(() => {
        suppressClick = true;
        holdTimer = undefined;
        fire(el, "hold");
      }, HOLD_MS);
    }
  };
  const cancelHold = () => {
    if (holdTimer !== undefined) {
      clearTimeout(holdTimer);
      holdTimer = undefined;
    }
  };
  const onClick = (ev: Event) => {
    ev.stopPropagation();
    if (suppressClick) {
      suppressClick = false;
      return;
    }
    if (options.hasDoubleClick) {
      const now = Date.now();
      if (now - lastTap < DOUBLE_TAP_MS) {
        lastTap = 0;
        if (pendingTap !== undefined) {
          clearTimeout(pendingTap);
          pendingTap = undefined;
        }
        fire(el, "double_tap");
      } else {
        lastTap = now;
        pendingTap = window.setTimeout(() => {
          pendingTap = undefined;
          lastTap = 0;
          fire(el, "tap");
        }, DOUBLE_TAP_MS);
      }
    } else {
      fire(el, "tap");
    }
  };

  el.addEventListener("pointerdown", onPointerDown);
  el.addEventListener("pointerup", cancelHold);
  el.addEventListener("pointercancel", cancelHold);
  el.addEventListener("click", onClick);

  el.__ahKey = key;
  el.__ahCleanup = () => {
    el.removeEventListener("pointerdown", onPointerDown);
    el.removeEventListener("pointerup", cancelHold);
    el.removeEventListener("pointercancel", cancelHold);
    el.removeEventListener("click", onClick);
    if (holdTimer !== undefined) clearTimeout(holdTimer);
    if (pendingTap !== undefined) clearTimeout(pendingTap);
    delete el.__ahCleanup;
    delete el.__ahKey;
  };
};

class ActionHandlerDirective extends Directive {
  constructor(partInfo: PartInfo) {
    super(partInfo);
    if (partInfo.type !== PartType.PROPERTY) {
      throw new Error(
        "actionHandler must be used as a property binding (.actionHandler=...)",
      );
    }
  }
  update(part: AttributePart, [options]: DirectiveParameters<this>) {
    bind(part.element as BoundElement, options ?? {});
    return noChange;
  }
  render(_options: ActionHandlerOptions) {}
}

export const actionHandler = directive(ActionHandlerDirective);
