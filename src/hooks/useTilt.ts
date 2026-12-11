import { useEffect } from "react";
import type { RefObject } from "react";

export interface TiltOptions {
  /**
   * Maximum rotation in degrees
   * @default 6
   */
  max?: number;
  /**
   * Scale while hovered
   * @default 1.02
   */
  scale?: number;
  /**
   * Lift in pixels while hovered
   * @default 0
   */
  lift?: number;
  /**
   * Perspective distance in pixels
   * @default 800
   */
  perspective?: number;
  /**
   * Turn the tilt on or off
   * @default true
   */
  enabled?: boolean;
}

/**
 * useTilt - 3D hover tilt written straight to the element
 *
 * Features:
 * - No React state, so moving the pointer never re-renders
 * - Updates once per animation frame
 * - Skipped on touch devices and for reduced motion
 * - Sets --x and --y to the pointer position
 */
export function useTilt<T extends HTMLElement>(
  ref: RefObject<T | null>,
  {
    max = 6,
    scale = 1.02,
    lift = 0,
    perspective = 800,
    enabled = true,
  }: TiltOptions = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let rect: DOMRect | null = null;
    let pointerX = 0;
    let pointerY = 0;

    const apply = () => {
      raf = 0;
      if (!rect) return;

      const x = pointerX - rect.left;
      const y = pointerY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -max;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * max;

      el.style.setProperty("--x", `${x}px`);
      el.style.setProperty("--y", `${y}px`);
      el.style.transform = `perspective(${perspective}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(${-lift}px) scale(${scale})`;
    };

    const onEnter = () => {
      rect = el.getBoundingClientRect();
      el.style.willChange = "transform";
    };

    const onMove = (e: MouseEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      rect = null;
      el.style.transform = "";
      el.style.willChange = "";
    };

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
      el.style.transform = "";
      el.style.willChange = "";
    };
  }, [ref, enabled, max, scale, lift, perspective]);
}

export default useTilt;
