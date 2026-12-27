import React, { useEffect, useRef } from "react";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export interface ReadingProgressProps {
  /**
   * Element to measure, as a ref or a CSS selector
   * Without it the bar follows the whole page
   */
  target?: React.RefObject<HTMLElement | null> | string;
  /**
   * Bar thickness in pixels
   * @default 3
   */
  height?: number;
  /**
   * Fill color or gradient, any CSS background value
   * @default "var(--gradient-primary)"
   */
  color?: string;
  /**
   * Soft glow under the fill
   * @default true
   */
  glow?: boolean;
  /**
   * Edge of the screen
   * @default "top"
   */
  position?: "top" | "bottom";
  /**
   * Stacking order
   * @default 60
   */
  zIndex?: number;
  /**
   * Callback with the progress from 0 to 1
   */
  onProgress?: (progress: number) => void;
  /**
   * Additional className
   */
  className?: string;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/**
 * Dara UI ReadingProgress - Thin bar that fills while an article is read
 *
 * Features:
 * - Follows the whole page or one article element
 * - Fills from the inline-start side, so it mirrors in RTL
 * - Hides itself while the article is out of view
 * - Updates through requestAnimationFrame and direct style writes, no re-renders
 * - Gradient or solid color with an optional glow
 * - Top or bottom of the screen
 * - Exposes progressbar semantics and an optional callback
 */
export const ReadingProgress: React.FC<ReadingProgressProps> = ({
  target,
  height = 3,
  color = "var(--gradient-primary)",
  glow = true,
  position = "top",
  zIndex = 60,
  onProgress,
  className = "",
}) => {
  const { t } = useI18n();
  const barRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const callbackRef = useRef(onProgress);
  callbackRef.current = onProgress;

  useEffect(() => {
    const bar = barRef.current;
    const fill = fillRef.current;
    if (!bar || !fill) return;

    let raf = 0;
    let last = -1;

    const resolve = (): HTMLElement | null => {
      if (!target) return null;
      if (typeof target === "string") {
        return document.querySelector<HTMLElement>(target);
      }
      return target.current;
    };

    const measure = () => {
      raf = 0;
      const viewport = window.innerHeight;
      const el = resolve();
      let progress = 0;
      let visible = true;

      if (el) {
        const rect = el.getBoundingClientRect();
        const span = rect.height - viewport;
        progress =
          span > 0 ? -rect.top / span : rect.bottom <= viewport ? 1 : 0;
        visible = rect.top < viewport && rect.bottom > 0;
      } else {
        const span = document.documentElement.scrollHeight - viewport;
        progress = span > 0 ? window.scrollY / span : 0;
        visible = window.scrollY > 0;
      }

      progress = clamp(progress, 0, 1);

      fill.style.transform = `scaleX(${progress})`;
      fill.style.transformOrigin =
        document.documentElement.dir === "rtl" ? "right center" : "left center";
      bar.style.opacity = visible && progress > 0 ? "1" : "0";
      bar.setAttribute("aria-valuenow", String(Math.round(progress * 100)));

      if (progress !== last) {
        last = progress;
        callbackRef.current?.(progress);
      }
    };

    const request = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [target]);

  return (
    <div
      ref={barRef}
      role="progressbar"
      aria-label={t("readingProgress.label")}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
      className={`pointer-events-none fixed inset-x-0 ${className}`}
      style={{
        [position]: position === "top" ? "var(--dara-banner-offset, 0px)" : 0,
        height,
        zIndex,
        opacity: 0,
        transition: "opacity 200ms ease",
      }}
    >
      <div
        ref={fillRef}
        style={{
          width: "100%",
          height: "100%",
          background: color,
          transform: "scaleX(0)",
          transformOrigin: "left center",
          boxShadow: glow
            ? "0 0 10px color-mix(in srgb, var(--color-primary) 55%, transparent)"
            : undefined,
        }}
      />
    </div>
  );
};

ReadingProgress.displayName = "ReadingProgress";
export default ReadingProgress;
