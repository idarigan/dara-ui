import React, {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { IconButton } from "../IconButton/IconButton";
import { ChevronLeftIcon, ChevronRightIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";
import { localeFor } from "../shared/locale";

export interface CarouselPerView {
  /**
   * Slides visible on narrow containers
   * @default 1
   */
  base?: number;
  /**
   * Slides visible from 560px
   */
  sm?: number;
  /**
   * Slides visible from 800px
   */
  md?: number;
  /**
   * Slides visible from 1100px
   */
  lg?: number;
}

export interface CarouselProps {
  /**
   * Slides, every child is one slide
   */
  children: React.ReactNode;
  /**
   * Layout
   * - slides: scrolling row of cards with snapping
   * - fade: one full slide at a time that crossfades
   * @default "slides"
   */
  variant?: "slides" | "fade";
  /**
   * Slides visible at once, a number or one number per container width (slides only)
   * @default { base: 1, sm: 2, md: 3 }
   */
  perView?: number | CarouselPerView;
  /**
   * Space between slides in pixels (slides only)
   * @default 16
   */
  gap?: number;
  /**
   * Time in ms before moving on, 0 turns autoplay off
   * @default 0
   */
  autoPlay?: number;
  /**
   * Wrap around at the ends
   * @default true
   */
  loop?: boolean;
  /**
   * Show the previous and next buttons
   * @default true
   */
  arrows?: boolean;
  /**
   * Show the dots
   * @default true
   */
  dots?: boolean;
  /**
   * Pause autoplay while hovered or focused
   * @default true
   */
  pauseOnHover?: boolean;
  /**
   * Aspect ratio of the stage (fade only)
   * @default "16 / 9"
   */
  aspectRatio?: string;
  /**
   * Slide shown first
   * @default 0
   */
  defaultIndex?: number;
  /**
   * Callback when the current slide changes
   */
  onIndexChange?: (index: number) => void;
  /**
   * Accessible name of the carousel
   */
  label?: string;
  /**
   * Additional className
   */
  className?: string;
}

// ============================================
// CONSTANTS
// ============================================

const BREAKPOINTS = { sm: 560, md: 800, lg: 1100 };
const DRAG_THRESHOLD = 4;
const SWIPE_THRESHOLD = 40;

const progressStyles = `
@keyframes daraCarouselProgress {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}

.dara-carousel-progress {
  position: absolute;
  inset-inline-start: 0;
  bottom: 0;
  width: 100%;
  height: 2px;
  background: var(--gradient-primary);
  transform-origin: left center;
  animation-name: daraCarouselProgress;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}

html[dir="rtl"] .dara-carousel-progress {
  transform-origin: right center;
}

@media (prefers-reduced-motion: reduce) {
  .dara-carousel-progress {
    display: none;
  }
}
`;

// ============================================
// HELPERS
// ============================================

const resolvePerView = (value: number | CarouselPerView, width: number) => {
  if (typeof value === "number") return Math.max(1, value);

  let count = value.base ?? 1;
  if (width >= BREAKPOINTS.sm && value.sm) count = value.sm;
  if (width >= BREAKPOINTS.md && value.md) count = value.md;
  if (width >= BREAKPOINTS.lg && value.lg) count = value.lg;

  return Math.max(1, count);
};

const isRtl = () => document.documentElement.dir === "rtl";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const nearestIndex = (el: HTMLElement) => {
  const box = el.getBoundingClientRect();
  const rtl = isRtl();
  let best = 0;
  let bestDistance = Infinity;

  for (let i = 0; i < el.children.length; i++) {
    const rect = el.children[i].getBoundingClientRect();
    const distance = Math.abs(
      rtl ? box.right - rect.right : rect.left - box.left,
    );

    if (distance < bestDistance) {
      bestDistance = distance;
      best = i;
    }
  }

  return best;
};

// ============================================
// HOOKS
// ============================================

const useShell = (pauseOnHover: boolean) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlers = pauseOnHover
    ? {
        onMouseEnter: () => setHovered(true),
        onMouseLeave: () => setHovered(false),
        onFocus: () => setHovered(true),
        onBlur: () => setHovered(false),
      }
    : {};

  return { ref, paused: hovered || !visible, handlers };
};

const useAutoplay = (
  delay: number,
  paused: boolean,
  key: unknown,
  tick: () => void,
) => {
  const tickRef = useRef(tick);
  tickRef.current = tick;

  useEffect(() => {
    if (delay <= 0 || paused || prefersReducedMotion()) return;

    const id = window.setTimeout(() => tickRef.current(), delay);
    return () => window.clearTimeout(id);
  }, [delay, paused, key]);
};

// ============================================
// DOTS
// ============================================

const Dots: React.FC<{
  count: number;
  active: number;
  onSelect: (index: number) => void;
  goLabel: (n: number) => string;
}> = ({ count, active, onSelect, goLabel }) => {
  if (count < 2) return null;

  return (
    <div className="flex items-center justify-center gap-1.5">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={goLabel(i + 1)}
          aria-current={i === active || undefined}
          onClick={() => onSelect(i)}
          className="h-2 cursor-pointer rounded-full border-0 p-0"
          style={{
            width: i === active ? 24 : 8,
            background:
              i === active
                ? "var(--gradient-primary)"
                : "var(--color-border-primary)",
            transition: "width 300ms ease, background 300ms ease",
          }}
        />
      ))}
    </div>
  );
};

// ============================================
// SLIDES
// ============================================

const SlidesCarousel: React.FC<CarouselProps> = ({
  children,
  perView = { base: 1, sm: 2, md: 3 },
  gap = 16,
  autoPlay = 0,
  loop = true,
  arrows = true,
  dots = true,
  pauseOnHover = true,
  defaultIndex = 0,
  onIndexChange,
  label,
  className = "",
}) => {
  const { t } = useI18n();
  const shell = useShell(pauseOnHover);
  const trackRef = useRef<HTMLUListElement>(null);
  const drag = useRef({ moved: false });
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState(defaultIndex);
  const [dragging, setDragging] = useState(false);
  const [edges, setEdges] = useState({ start: true, end: false });

  const slides = Children.toArray(children);
  const count = slides.length;
  const visibleCount = Math.min(
    resolvePerView(perView, width),
    Math.max(1, count),
  );
  const pages = Math.max(1, count - visibleCount + 1);

  // ============================================
  // MEASURE
  // ============================================
  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const best = nearestIndex(el);
    const offset = Math.abs(el.scrollLeft);
    const atStart = offset <= 1;
    const atEnd = offset >= el.scrollWidth - el.clientWidth - 1;

    setEdges((prev) =>
      prev.start === atStart && prev.end === atEnd
        ? prev
        : { start: atStart, end: atEnd },
    );

    const page = atEnd ? pages - 1 : Math.min(best, pages - 1);
    setActive((prev) => (prev === page ? prev : page));
  }, [pages]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let raf = 0;
    const request = () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          measure();
        });
      }
    };

    const observer = new ResizeObserver(() => {
      setWidth(el.clientWidth);
      request();
    });
    observer.observe(el);
    el.addEventListener("scroll", request, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      el.removeEventListener("scroll", request);
    };
  }, [measure]);

  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    onIndexChange?.(active);
  }, [active, onIndexChange]);

  // ============================================
  // MOVE
  // ============================================
  const goTo = useCallback(
    (index: number, smooth = true) => {
      const el = trackRef.current;
      if (!el) return;

      const target = el.children[Math.max(0, Math.min(index, count - 1))];
      if (!target) return;

      const box = el.getBoundingClientRect();
      const rect = target.getBoundingClientRect();
      const delta = isRtl() ? rect.right - box.right : rect.left - box.left;

      el.scrollBy({
        left: delta,
        behavior: smooth && !prefersReducedMotion() ? "smooth" : "auto",
      });
    },
    [count],
  );

  useEffect(() => {
    if (defaultIndex > 0) goTo(defaultIndex, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const next = useCallback(() => {
    if (edges.end) {
      if (loop) goTo(0);
    } else {
      goTo(active + 1);
    }
  }, [edges.end, loop, goTo, active]);

  const prev = useCallback(() => {
    if (edges.start) {
      if (loop) goTo(pages - 1);
    } else {
      goTo(active - 1);
    }
  }, [edges.start, loop, goTo, active, pages]);

  useAutoplay(
    autoPlay,
    shell.paused || dragging,
    `${active}-${edges.end}`,
    next,
  );

  // ============================================
  // DRAG
  // ============================================
  const onPointerDown = (e: React.PointerEvent<HTMLUListElement>) => {
    const el = trackRef.current;
    if (!el || e.pointerType !== "mouse" || e.button !== 0) return;
    if (el.scrollWidth <= el.clientWidth + 1) return;

    const startX = e.clientX;
    const startScroll = el.scrollLeft;
    const rtl = isRtl();
    drag.current.moved = false;

    const move = (event: PointerEvent) => {
      const delta = event.clientX - startX;

      if (!drag.current.moved && Math.abs(delta) > DRAG_THRESHOLD) {
        drag.current.moved = true;
        window.getSelection()?.removeAllRanges();
        setDragging(true);
      }

      if (drag.current.moved) {
        el.scrollLeft = rtl ? startScroll + delta : startScroll - delta;
      }
    };

    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);

      if (!drag.current.moved) return;

      goTo(nearestIndex(el));
      setDragging(false);
      window.setTimeout(() => {
        drag.current.moved = false;
      }, 0);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  const onClickCapture = (e: React.MouseEvent) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;

    e.preventDefault();
    const forward = (e.key === "ArrowRight") !== isRtl();
    if (forward) next();
    else prev();
  };

  if (count === 0) return null;

  const overflowing = count > visibleCount;
  const itemBasis = `calc((100% - ${gap * (visibleCount - 1)}px) / ${visibleCount})`;

  return (
    <div
      ref={shell.ref}
      {...shell.handlers}
      role="region"
      aria-roledescription="carousel"
      aria-label={label ?? t("carousel.label")}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={`group relative rounded-[var(--radius-md)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${className}`}
    >
      <ul
        ref={trackRef}
        onPointerDown={onPointerDown}
        onClickCapture={onClickCapture}
        onDragStart={(e) => e.preventDefault()}
        className={`m-0 flex list-none snap-x snap-mandatory overflow-x-auto overscroll-x-contain p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          overflowing
            ? dragging
              ? "cursor-grabbing select-none"
              : "cursor-grab"
            : ""
        }`}
        style={{
          gap,
          paddingBlock: 12,
          marginBlock: -12,
          scrollSnapType: dragging ? "none" : undefined,
        }}
      >
        {slides.map((slide, i) => (
          <li
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={t("carousel.slide", { n: i + 1, total: count })}
            className="min-w-0 snap-start"
            style={{
              flex: `0 0 ${itemBasis}`,
              pointerEvents: dragging ? "none" : undefined,
            }}
          >
            {slide}
          </li>
        ))}
      </ul>

      {overflowing && (arrows || dots) && (
        <div className="mt-6 flex items-center justify-between gap-4">
          {arrows ? (
            <IconButton
              icon={<ChevronLeftIcon className="rtl:-scale-x-100" />}
              label={t("carousel.previous")}
              disabled={!loop && edges.start}
              onClick={prev}
            />
          ) : (
            <span />
          )}
          {dots ? (
            <Dots
              count={pages}
              active={active}
              onSelect={(i) => goTo(i)}
              goLabel={(n) => t("carousel.goTo", { n })}
            />
          ) : (
            <span />
          )}
          {arrows ? (
            <IconButton
              icon={<ChevronRightIcon className="rtl:-scale-x-100" />}
              label={t("carousel.next")}
              disabled={!loop && edges.end}
              onClick={next}
            />
          ) : (
            <span />
          )}
        </div>
      )}
    </div>
  );
};

// ============================================
// FADE
// ============================================

const FadeCarousel: React.FC<CarouselProps> = ({
  children,
  autoPlay = 0,
  loop = true,
  arrows = true,
  dots = true,
  pauseOnHover = true,
  aspectRatio = "16 / 9",
  defaultIndex = 0,
  onIndexChange,
  label,
  className = "",
}) => {
  const { t, language } = useI18n();
  const shell = useShell(pauseOnHover);
  const slides = Children.toArray(children);
  const count = slides.length;
  const [active, setActive] = useState(
    Math.max(0, Math.min(defaultIndex, count - 1)),
  );
  const [dragging, setDragging] = useState(false);
  const swipe = useRef<{ x: number | null; moved: boolean }>({
    x: null,
    moved: false,
  });

  const go = useCallback(
    (index: number) => {
      if (count === 0) return;
      setActive(
        loop
          ? ((index % count) + count) % count
          : Math.max(0, Math.min(count - 1, index)),
      );
    },
    [count, loop],
  );

  const next = useCallback(() => go(active + 1), [go, active]);
  const prev = useCallback(() => go(active - 1), [go, active]);

  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    onIndexChange?.(active);
  }, [active, onIndexChange]);

  useAutoplay(autoPlay, shell.paused || dragging, active, next);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;

    e.preventDefault();
    const forward = (e.key === "ArrowRight") !== isRtl();
    if (forward) next();
    else prev();
  };

  // ============================================
  // DRAG
  // ============================================
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    swipe.current = { x: e.clientX, moved: false };
    setDragging(true);
  };

  const finish = (clientX: number | null) => {
    const start = swipe.current.x;
    swipe.current.x = null;
    setDragging(false);

    if (start === null || clientX === null) return;

    const delta = clientX - start;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;

    swipe.current.moved = true;
    window.setTimeout(() => {
      swipe.current.moved = false;
    }, 0);

    const forward = delta < 0 !== isRtl();
    if (forward) next();
    else prev();
  };

  const onClickCapture = (e: React.MouseEvent) => {
    if (swipe.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  if (count === 0) return null;

  const counter = new Intl.NumberFormat(localeFor(language), {
    minimumIntegerDigits: 2,
  });
  const arrowClass =
    "absolute top-1/2 z-[3] -translate-y-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100";

  return (
    <div
      ref={shell.ref}
      {...shell.handlers}
      role="region"
      aria-roledescription="carousel"
      aria-label={label ?? t("carousel.label")}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={`group relative select-none overflow-hidden rounded-[var(--radius-large)] border border-[var(--glass-border-strong)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
        count > 1 ? (dragging ? "cursor-grabbing" : "cursor-grab") : ""
      } ${className}`}
      style={{ aspectRatio, touchAction: "pan-y" }}
      onPointerDown={onPointerDown}
      onPointerUp={(e) => finish(e.clientX)}
      onPointerCancel={() => finish(null)}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse" && swipe.current.x !== null) {
          finish(e.clientX);
        }
      }}
      onClickCapture={onClickCapture}
      onDragStart={(e) => e.preventDefault()}
    >
      <style>{progressStyles}</style>

      {slides.map((slide, i) => {
        const current = i === active;
        const hidden = current ? {} : ({ inert: "" } as Record<string, string>);

        return (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={t("carousel.slide", { n: i + 1, total: count })}
            aria-hidden={!current}
            {...hidden}
            className="absolute inset-0"
            style={{
              opacity: current ? 1 : 0,
              visibility: current ? "visible" : "hidden",
              transform: current ? "scale(1)" : "scale(1.04)",
              pointerEvents: current ? "auto" : "none",
              transition: current
                ? "opacity 700ms ease, transform 900ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s"
                : "opacity 700ms ease, transform 900ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 700ms",
            }}
          >
            {slide}
          </div>
        );
      })}

      {count > 1 && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-24"
            style={{
              background:
                "linear-gradient(to top, color-mix(in srgb, var(--color-scrim) 50%, transparent), transparent)",
            }}
          />

          <span className="absolute end-3 top-3 z-[3] rounded-full border border-[var(--glass-border-strong)] bg-[color-mix(in_srgb,var(--color-scrim)_40%,transparent)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-on-media)]">
            <span dir="ltr">
              {counter.format(active + 1)} / {counter.format(count)}
            </span>
          </span>

          {arrows && (
            <>
              <span className={`${arrowClass} start-3`}>
                <IconButton
                  icon={<ChevronLeftIcon className="rtl:-scale-x-100" />}
                  label={t("carousel.previous")}
                  disabled={!loop && active === 0}
                  onClick={prev}
                />
              </span>
              <span className={`${arrowClass} end-3`}>
                <IconButton
                  icon={<ChevronRightIcon className="rtl:-scale-x-100" />}
                  label={t("carousel.next")}
                  disabled={!loop && active === count - 1}
                  onClick={next}
                />
              </span>
            </>
          )}

          {dots && (
            <div className="absolute inset-x-0 bottom-4 z-[3]">
              <Dots
                count={count}
                active={active}
                onSelect={go}
                goLabel={(n) => t("carousel.goTo", { n })}
              />
            </div>
          )}

          {autoPlay > 0 && (
            <span
              key={`${active}-${shell.paused}`}
              aria-hidden="true"
              className="dara-carousel-progress z-[3]"
              style={{
                animationDuration: `${autoPlay}ms`,
                animationPlayState:
                  shell.paused || dragging ? "paused" : "running",
              }}
            />
          )}
        </>
      )}
    </div>
  );
};

/**
 * Dara UI Carousel - Responsive slider with a card row and a fade stage
 *
 * Features:
 * - Slides variant uses native scroll snapping, so touch and trackpad scrolling stay smooth
 * - Mouse drag on the card row follows the pointer and snaps to the nearest slide on release
 * - Fade variant crossfades full slides with a soft zoom, a counter and an autoplay progress line
 * - Fade variant changes slide by dragging or swiping in either direction
 * - A drag never triggers a click on the card or link under the pointer
 * - Slides per view change with the container width
 * - Buttons, dots, keyboard arrows and swipe, all mirrored in RTL
 * - Optional autoplay that pauses on hover, focus, drag, hidden tabs and off-screen, and stays off for reduced motion
 * - Optional looping and a current slide callback
 * - Region and slide semantics for screen readers
 */
export const Carousel: React.FC<CarouselProps> = ({
  variant = "slides",
  ...props
}) =>
  variant === "fade" ? (
    <FadeCarousel {...props} />
  ) : (
    <SlidesCarousel {...props} />
  );

Carousel.displayName = "Carousel";
export default Carousel;
