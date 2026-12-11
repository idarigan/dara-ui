import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useLayoutEffect,
} from "react";
import { createPortal } from "react-dom";

export type TooltipPlacement =
  | "top"
  | "bottom"
  | "left"
  | "right"
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

export interface TooltipProps {
  /**
   * Tooltip content
   */
  content: React.ReactNode;
  /**
   * Child element that triggers the tooltip
   */
  children: React.ReactNode;
  /**
   * Tooltip placement relative to the trigger
   * @default "top"
   */
  placement?: TooltipPlacement;
  /**
   * Delay before showing the tooltip (ms)
   * @default 300
   */
  delay?: number;
  /**
   * Delay before hiding the tooltip (ms)
   * @default 0
   */
  hideDelay?: number;
  /**
   * Maximum width of the tooltip
   * @default "240px"
   */
  maxWidth?: string;
  /**
   * Show arrow indicator
   * @default true
   */
  arrow?: boolean;
  /**
   * Tooltip variant
   * @default "glass"
   */
  variant?: "glass" | "solid" | "outline";
  /**
   * Tooltip size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Disable the tooltip
   * @default false
   */
  disabled?: boolean;
  /**
   * Open state (controlled)
   */
  open?: boolean;
  /**
   * Callback when tooltip opens
   */
  onOpen?: () => void;
  /**
   * Callback when tooltip closes
   */
  onClose?: () => void;
  /**
   * Additional className
   */
  className?: string;
}

type Side = "top" | "bottom" | "left" | "right";

// ============================================
// STYLES
// ============================================

const ANIMATION_DURATION = 160;

const surfaces = {
  glass: {
    background: "color-mix(in srgb, var(--color-bg-elevated) 92%, transparent)",
    border: "var(--glass-border-strong)",
    color: "var(--color-text-primary)",
  },
  solid: {
    background: "var(--color-text-primary)",
    border: "var(--color-text-primary)",
    color: "var(--color-bg-primary)",
  },
  outline: {
    background: "var(--color-bg-primary)",
    border: "var(--color-primary)",
    color: "var(--color-text-primary)",
  },
};

const sizes = {
  sm: "px-2 py-1 text-xs",
  md: "px-3 py-1.5 text-[13px]",
  lg: "px-4 py-2 text-sm",
};

const hiddenTransform: Record<Side, string> = {
  top: "translate3d(0, 4px, 0) scale(0.96)",
  bottom: "translate3d(0, -4px, 0) scale(0.96)",
  left: "translate3d(4px, 0, 0) scale(0.96)",
  right: "translate3d(-4px, 0, 0) scale(0.96)",
};

const origins: Record<Side, string> = {
  top: "50% 100%",
  bottom: "50% 0",
  left: "100% 50%",
  right: "0 50%",
};

const arrowShapes: Record<Side, { w: number; h: number; d: string }> = {
  top: { w: 12, h: 7, d: "M0 0L6 6L12 0" },
  bottom: { w: 12, h: 7, d: "M0 7L6 1L12 7" },
  left: { w: 7, h: 12, d: "M0 0L6 6L0 12" },
  right: { w: 7, h: 12, d: "M7 0L1 6L7 12" },
};

// ============================================
// ARROW
// ============================================

const Arrow: React.FC<{
  side: Side;
  align: string;
  fill: string;
  stroke: string;
}> = ({ side, align, fill, stroke }) => {
  const shape = arrowShapes[side];
  const vertical = side === "top" || side === "bottom";

  const along: React.CSSProperties = vertical
    ? align === "left"
      ? { left: 12 }
      : align === "right"
        ? { right: 12 }
        : { left: "calc(50% - 6px)" }
    : { top: "calc(50% - 6px)" };

  return (
    <svg
      width={shape.w}
      height={shape.h}
      viewBox={`0 0 ${shape.w} ${shape.h}`}
      aria-hidden="true"
      style={{
        position: "absolute",
        overflow: "visible",
        [side]: "100%",
        ...along,
      }}
    >
      <path d={`${shape.d}Z`} fill={fill} />
      <path
        d={shape.d}
        fill="none"
        stroke={stroke}
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
};

/**
 * Dara UI Tooltip - Popup tooltips with positioning and animations
 *
 * Features:
 * - Multiple placements (top, bottom, left, right, corners)
 * - Placements are physical, left stays left in RTL
 * - Glass, solid, and outline variants
 * - Arrow drawn as an outlined SVG that joins the border
 * - Fade and slide from the side it points to
 * - Delay controls
 * - Controlled/Uncontrolled modes
 * - Portal rendering for correct z-index
 * - Text direction follows the content
 */
export const Tooltip: React.FC<TooltipProps> = ({
  content,
  children,
  placement = "top",
  delay = 300,
  hideDelay = 0,
  maxWidth = "240px",
  arrow = true,
  variant = "glass",
  size = "md",
  disabled = false,
  open: controlledOpen,
  onOpen,
  onClose,
  className = "",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState({ top: -9999, left: -9999 });
  const tooltipId = React.useId();
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const showTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isControlled = controlledOpen !== undefined;
  const isVisible = isControlled ? controlledOpen : isOpen;

  const [side, align = "center"] = placement.split("-") as [Side, string?];
  const surface = surfaces[variant];

  const calculatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    const tip = tooltipRef.current;
    if (!trigger || !tip) return false;

    const triggerRect = trigger.getBoundingClientRect();
    const tooltipWidth = tip.offsetWidth;
    const tooltipHeight = tip.offsetHeight;

    if (tooltipWidth === 0 || tooltipHeight === 0) return false;

    const gap = arrow ? 10 : 6;
    const cx = triggerRect.left + triggerRect.width / 2;
    const cy = triggerRect.top + triggerRect.height / 2;

    let top: number;
    let left: number;

    if (side === "left" || side === "right") {
      top = cy - tooltipHeight / 2;
      left =
        side === "left"
          ? triggerRect.left - tooltipWidth - gap
          : triggerRect.right + gap;
    } else {
      top =
        side === "top"
          ? triggerRect.top - tooltipHeight - gap
          : triggerRect.bottom + gap;
      left =
        align === "left"
          ? triggerRect.left
          : align === "right"
            ? triggerRect.right - tooltipWidth
            : cx - tooltipWidth / 2;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    left = Math.max(8, Math.min(left, vw - tooltipWidth - 8));
    top = Math.max(8, Math.min(top, vh - tooltipHeight - 8));

    setCoords({ top, left });
    return true;
  }, [side, align, arrow]);

  useLayoutEffect(() => {
    if (!isVisible) {
      setVisible(false);
      const timer = setTimeout(() => {
        setMounted(false);
        setCoords({ top: -9999, left: -9999 });
      }, ANIMATION_DURATION);
      return () => clearTimeout(timer);
    }

    setMounted(true);
    setVisible(false);

    let attempts = 0;
    let raf = 0;

    const tryMeasure = () => {
      attempts += 1;
      if (calculatePosition() || attempts >= 8) {
        setVisible(true);
        return;
      }
      raf = requestAnimationFrame(tryMeasure);
    };

    raf = requestAnimationFrame(tryMeasure);
    return () => cancelAnimationFrame(raf);
  }, [isVisible, calculatePosition]);

  useEffect(() => {
    if (!isVisible) return;
    const onUpdate = () => calculatePosition();
    window.addEventListener("resize", onUpdate);
    window.addEventListener("scroll", onUpdate, true);
    return () => {
      window.removeEventListener("resize", onUpdate);
      window.removeEventListener("scroll", onUpdate, true);
    };
  }, [isVisible, calculatePosition]);

  const showTooltip = useCallback(() => {
    if (disabled) return;
    if (showTimeout.current) clearTimeout(showTimeout.current);
    if (hideTimeout.current) clearTimeout(hideTimeout.current);
    showTimeout.current = setTimeout(() => {
      if (!isControlled) setIsOpen(true);
      onOpen?.();
    }, delay);
  }, [disabled, delay, isControlled, onOpen]);

  const hideTooltip = useCallback(() => {
    if (showTimeout.current) clearTimeout(showTimeout.current);
    hideTimeout.current = setTimeout(() => {
      if (!isControlled) setIsOpen(false);
      onClose?.();
    }, hideDelay);
  }, [hideDelay, isControlled, onClose]);

  useEffect(() => {
    return () => {
      if (showTimeout.current) clearTimeout(showTimeout.current);
      if (hideTimeout.current) clearTimeout(hideTimeout.current);
    };
  }, []);

  return (
    <>
      <div
        ref={triggerRef}
        className="inline-flex"
        onMouseEnter={showTooltip}
        onMouseLeave={hideTooltip}
        onFocus={showTooltip}
        onBlur={hideTooltip}
        aria-describedby={isVisible ? tooltipId : undefined}
      >
        {children}
      </div>

      {mounted &&
        createPortal(
          <div
            ref={tooltipRef}
            id={tooltipId}
            role="tooltip"
            dir="auto"
            className={`pointer-events-none font-sans font-medium ${sizes[size]} ${className}`}
            style={{
              position: "fixed",
              top: coords.top,
              left: coords.left,
              maxWidth,
              zIndex: 10002,
              background: surface.background,
              color: surface.color,
              border: `1px solid ${surface.border}`,
              borderRadius: 10,
              boxShadow:
                "0 10px 30px color-mix(in srgb, var(--shadow-color) 28%, transparent)",
              backdropFilter: variant === "glass" ? "blur(14px)" : undefined,
              WebkitBackdropFilter:
                variant === "glass" ? "blur(14px)" : undefined,
              opacity: visible ? 1 : 0,
              transform: visible ? "none" : hiddenTransform[side],
              transformOrigin: origins[side],
              transition: `opacity ${ANIMATION_DURATION - 20}ms ease-out, transform ${ANIMATION_DURATION}ms cubic-bezier(0.22, 1, 0.36, 1)`,
            }}
          >
            <div className="leading-snug">{content}</div>
            {arrow && (
              <Arrow
                side={side}
                align={align}
                fill={surface.background}
                stroke={surface.border}
              />
            )}
          </div>,
          document.body,
        )}
    </>
  );
};

Tooltip.displayName = "Tooltip";
export default Tooltip;
