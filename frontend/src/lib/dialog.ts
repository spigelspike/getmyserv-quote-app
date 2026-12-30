/**
 * Helpers for native <dialog> top-layer exit animation and light-dismiss
 * fallbacks for browsers missing `overlay`, discrete `display` transitions,
 * or `closedBy`.
 */

let supportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (
    typeof window === "undefined" ||
    !window.CSS?.supports?.("transition-behavior", "allow-discrete") ||
    !document.body
  ) {
    return false;
  }

  const probe = document.createElement("div");
  probe.style.cssText =
    "transition: display 1s allow-discrete !important; display: block;";
  document.body.appendChild(probe);
  // Force style flush so the browser evaluates the transition start state
  void getComputedStyle(probe).display;
  probe.style.display = "none";
  supportsDisplayTransition = getComputedStyle(probe).display === "block";
  probe.remove();
  return supportsDisplayTransition;
}

export function supportsTopLayerExit(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(
    window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay()
  );
}

export async function closeDialogSmoothly(
  dialog: HTMLDialogElement | null
): Promise<void> {
  if (!dialog || !dialog.open) return;

  if (!supportsTopLayerExit()) {
    dialog.setAttribute("data-closing", "");
    const animations =
      typeof dialog.getAnimations === "function"
        ? dialog.getAnimations({ subtree: true })
        : [];
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 400)),
      ]);
    }
    if (!dialog.hasAttribute("data-closing")) return;
    dialog.removeAttribute("data-closing");
  }

  if (dialog.open) {
    dialog.close();
  }
}

export function supportsClosedBy(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof HTMLDialogElement !== "undefined" &&
    "closedBy" in HTMLDialogElement.prototype
  );
}

export function isPointOutsideRect(
  clientX: number,
  clientY: number,
  rect: DOMRect
): boolean {
  return (
    clientX < rect.left ||
    clientX > rect.right ||
    clientY < rect.top ||
    clientY > rect.bottom
  );
}

/**
 * Attaches the pointerdown/pointerup outside-rect fallback for browsers
 * without native `closedby="any"` support, plus intercepts `cancel` events
 * so Escape and light-dismiss animate out smoothly in Firefox/Safari.
 */
export function attachDialogLightDismiss(
  dialog: HTMLDialogElement,
  onRequestClose: () => void
): () => void {
  let pressedOutside = false;

  const handlePointerDown = (event: PointerEvent) => {
    if (supportsClosedBy()) return;
    if (event.target !== dialog) {
      pressedOutside = false;
      return;
    }
    pressedOutside = isPointOutsideRect(
      event.clientX,
      event.clientY,
      dialog.getBoundingClientRect()
    );
  };

  const handlePointerUp = (event: PointerEvent) => {
    if (supportsClosedBy()) return;
    if (!pressedOutside || event.target !== dialog) {
      pressedOutside = false;
      return;
    }
    const releasedOutside = isPointOutsideRect(
      event.clientX,
      event.clientY,
      dialog.getBoundingClientRect()
    );
    pressedOutside = false;
    if (releasedOutside) {
      onRequestClose();
    }
  };

  const handleCancel = (event: Event) => {
    if (!supportsTopLayerExit()) {
      event.preventDefault();
      onRequestClose();
    }
  };

  dialog.addEventListener("pointerdown", handlePointerDown);
  dialog.addEventListener("pointerup", handlePointerUp);
  dialog.addEventListener("cancel", handleCancel);

  return () => {
    dialog.removeEventListener("pointerdown", handlePointerDown);
    dialog.removeEventListener("pointerup", handlePointerUp);
    dialog.removeEventListener("cancel", handleCancel);
  };
}
