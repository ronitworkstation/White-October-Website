"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

// Vercel-style tab indicators for the desktop nav (after the "vercel-tabs" component, rebuilt for this site):
// a grey pill slides to whichever link is hovered or focused, and an orange underline slides to the link for
// the current page or section. Items are real links/buttons marked with data-nav-tab="<key>"; this only draws.
// Motion: transform (translate + scaleX on a 100px base) and opacity only; no movement under reduced motion.

type Box = { x: number; w: number };
const BASE = 100;

function measure(container: HTMLElement, key: string): Box | null {
  const el = container.querySelector<HTMLElement>(`[data-nav-tab="${CSS.escape(key)}"]`);
  if (!el) return null;
  const c = container.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  return { x: r.left - c.left, w: r.width };
}

export function useNavTabs(containerRef: RefObject<HTMLElement | null>, activeKey: string | null) {
  const [hover, setHover] = useState<Box | null>(null);
  const [active, setActive] = useState<Box | null>(null);

  const remeasure = useCallback(() => {
    const c = containerRef.current;
    if (!c) return;
    setActive(activeKey ? measure(c, activeKey) : null);
  }, [containerRef, activeKey]);

  useLayoutEffect(() => {
    remeasure();
  }, [remeasure]);

  useEffect(() => {
    window.addEventListener("resize", remeasure);
    document.fonts?.ready.then(remeasure);
    return () => window.removeEventListener("resize", remeasure);
  }, [remeasure]);

  // Pointer or keyboard focus on any marked item moves the pill; leaving the container hides it.
  useEffect(() => {
    const c = containerRef.current;
    if (!c) return;
    const onEnter = (e: Event) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-nav-tab]");
      if (t && c.contains(t)) setHover(measure(c, t.dataset.navTab!));
    };
    const onLeave = () => setHover(null);
    const onFocusOut = (e: FocusEvent) => {
      if (!c.contains(e.relatedTarget as Node)) setHover(null);
    };
    c.addEventListener("pointerover", onEnter);
    c.addEventListener("focusin", onEnter);
    c.addEventListener("pointerleave", onLeave);
    c.addEventListener("focusout", onFocusOut);
    return () => {
      c.removeEventListener("pointerover", onEnter);
      c.removeEventListener("focusin", onEnter);
      c.removeEventListener("pointerleave", onLeave);
      c.removeEventListener("focusout", onFocusOut);
    };
  }, [containerRef]);

  return { hover, active };
}

const move = (b: Box | null) => ({
  width: BASE,
  transform: b ? `translateX(${b.x}px) scaleX(${b.w / BASE})` : undefined,
  opacity: b ? 1 : 0,
});

// Draw these as the first children of the (relative) container, behind the items.
export function NavTabsIndicators({ hover, active }: { hover: Box | null; active: Box | null }) {
  // The first time a box appears, jump there instead of sliding in from the left edge.
  const seenHover = useRef(false);
  const seenActive = useRef(false);
  const hoverSlide = seenHover.current;
  const activeSlide = seenActive.current;
  useEffect(() => {
    seenHover.current = !!hover;
  }, [hover]);
  useEffect(() => {
    if (active) seenActive.current = true;
  }, [active]);

  const anim = "transition-[transform,opacity] duration-300 ease-out-expo reduced:transition-none";
  return (
    <>
      <span
        aria-hidden
        className={`pointer-events-none absolute left-0 top-1/2 -mt-5 h-10 origin-left rounded-full bg-panel ${hoverSlide ? anim : "transition-opacity duration-200"}`}
        style={move(hover)}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute -bottom-1 left-0 h-[2px] origin-left rounded-full bg-orange ${activeSlide ? anim : "transition-opacity duration-300"}`}
        style={move(active)}
      />
    </>
  );
}
