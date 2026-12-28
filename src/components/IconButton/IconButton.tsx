import React, { useRef, useState } from "react";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export type IconButtonColor =
  "primary" | "secondary" | "accent" | "success" | "danger" | "warning";

export interface IconButtonProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  /**
   * Icon shown in the idle state
   */
  icon: React.ReactNode;
  /**
   * Icon shown while pressed, defaults to the idle icon
   */
  activeIcon?: React.ReactNode;
  /**
   * Accessible label, required for icon-only buttons
   */
  label?: string;
  /**
   * Visible text next to the icon
   */
  children?: React.ReactNode;
  /**
   * Visual style
   * @default "glass"
   */
  variant?: "glass" | "ghost" | "solid" | "outline";
  /**
   * Color of the pressed state and the hover accent
   * @default "primary"
   */
  color?: IconButtonColor;
  /**
   * Button size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Corner style
   * @default "circle"
   */
  shape?: "circle" | "rounded";
  /**
   * Behave as a toggle with a pressed state
   * @default false
   */
  toggle?: boolean;
  /**
   * Pressed state (controlled)
   */
  pressed?: boolean;
  /**
   * Initial pressed state (uncontrolled)
   * @default false
   */
  defaultPressed?: boolean;
  /**
   * Callback when the pressed state changes
   */
  onPressedChange?: (pressed: boolean) => void;
  /**
   * Number shown after the icon, formatted for the page language
   */
  count?: number;
  /**
   * Glow while pressed
   * @default false
   */
  glow?: boolean;
  /**
   * Loading state
   * @default false
   */
  loading?: boolean;
  /**
   * Render as a link
   */
  href?: string;
  /**
   * Link target
   */
  target?: string;
  /**
   * Link rel
   */
  rel?: string;
}

// ============================================
// STYLES
// ============================================

const tones: Record<
  IconButtonColor,
  { color: string; solid: string; on: string }
> = {
  primary: {
    color: "var(--color-primary)",
    solid: "var(--color-primary-solid)",
    on: "var(--color-on-primary)",
  },
  secondary: {
    color: "var(--color-secondary)",
    solid: "var(--color-secondary-solid)",
    on: "var(--color-on-secondary)",
  },
  accent: {
    color: "var(--color-accent)",
    solid: "var(--color-accent-solid)",
    on: "var(--color-on-accent)",
  },
  success: {
    color: "var(--color-success)",
    solid: "var(--color-success-solid)",
    on: "var(--color-on-success)",
  },
  danger: {
    color: "var(--color-danger)",
    solid: "var(--color-danger-solid)",
    on: "var(--color-on-danger)",
  },
  warning: {
    color: "var(--color-warning)",
    solid: "var(--color-warning-solid)",
    on: "var(--color-on-warning)",
  },
};

const sizes = {
  sm: {
    height: "h-8",
    square: "w-8",
    pad: "px-3",
    text: "text-xs",
    icon: "h-4 w-4",
  },
  md: {
    height: "h-10",
    square: "w-10",
    pad: "px-4",
    text: "text-sm",
    icon: "h-5 w-5",
  },
  lg: {
    height: "h-12",
    square: "w-12",
    pad: "px-5",
    text: "text-base",
    icon: "h-6 w-6",
  },
};

const pressedClass =
  "border-[color-mix(in_srgb,var(--ib-color)_45%,transparent)] bg-[color-mix(in_srgb,var(--ib-color)_16%,transparent)] text-[var(--ib-color)]";

const variants = {
  glass: {
    idle: "border-[var(--glass-border-strong)] bg-[var(--glass-bg)] text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-elevated)] hover:text-[var(--ib-color)]",
    pressed: pressedClass,
  },
  ghost: {
    idle: "border-transparent bg-transparent text-[var(--color-text-secondary)] hover:bg-[color-mix(in_srgb,var(--ib-color)_12%,transparent)] hover:text-[var(--ib-color)]",
    pressed:
      "border-transparent bg-[color-mix(in_srgb,var(--ib-color)_16%,transparent)] text-[var(--ib-color)]",
  },
  solid: {
    idle: "border-transparent bg-[var(--ib-solid)] text-[var(--ib-on)] hover:brightness-110",
    pressed:
      "border-transparent bg-[var(--ib-solid)] text-[var(--ib-on)] brightness-90 ring-2 ring-[color-mix(in_srgb,var(--ib-solid)_40%,transparent)]",
  },
  outline: {
    idle: "border-[var(--ib-color)] bg-transparent text-[var(--ib-color)] hover:bg-[color-mix(in_srgb,var(--ib-color)_12%,transparent)]",
    pressed:
      "border-[var(--ib-solid)] bg-[var(--ib-solid)] text-[var(--ib-on)]",
  },
};

const localeMap: Record<string, string> = {
  en: "en-US",
  fa: "fa-IR",
  fr: "fr-FR",
};

const pop = (el: HTMLElement | null) => {
  if (!el || typeof el.animate !== "function") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  el.animate(
    [
      { transform: "scale(1) rotate(0deg)" },
      { transform: "scale(1.4) rotate(-8deg)", offset: 0.4 },
      { transform: "scale(1) rotate(0deg)" },
    ],
    { duration: 380, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
  );
};

/**
 * Dara UI IconButton - Icon button with optional label, count and toggle state
 *
 * Features:
 * - Four variants and six colors driven by theme variables
 * - Icon only, icon with text or icon with a count
 * - Toggle mode with controlled and uncontrolled pressed state
 * - Swappable icon while pressed and a pop animation that respects reduced motion
 * - Counts formatted for the page language
 * - Renders as a link when href is given
 * - Loading and disabled states, optional glow while pressed
 */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      activeIcon,
      label,
      children,
      variant = "glass",
      color = "primary",
      size = "md",
      shape = "circle",
      toggle = false,
      pressed: controlledPressed,
      defaultPressed = false,
      onPressedChange,
      count,
      glow = false,
      loading = false,
      href,
      target,
      rel,
      disabled = false,
      className = "",
      style,
      onClick,
      ...props
    },
    ref,
  ) => {
    const { language } = useI18n();
    const iconRef = useRef<HTMLSpanElement>(null);
    const isControlled = controlledPressed !== undefined;
    const [internalPressed, setInternalPressed] = useState(defaultPressed);
    const pressed =
      toggle && (isControlled ? controlledPressed : internalPressed);

    const tone = tones[color];
    const s = sizes[size];
    const wide = children !== undefined || count !== undefined;
    const radius =
      shape === "circle" ? "rounded-full" : "rounded-[var(--radius-md)]";

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (!toggle || event.defaultPrevented) return;

      const next = !pressed;
      if (!isControlled) setInternalPressed(next);
      onPressedChange?.(next);
      if (next) pop(iconRef.current);
    };

    const Component = (href ? "a" : "button") as React.ElementType;
    const elementProps = href
      ? {
          href: disabled ? undefined : href,
          target,
          rel: target === "_blank" ? (rel ?? "noopener noreferrer") : rel,
          "aria-disabled": disabled || undefined,
        }
      : { type: props.type ?? "button", disabled: disabled || loading };

    const formattedCount =
      count !== undefined
        ? new Intl.NumberFormat(localeMap[language] || language, {
            notation: "compact",
          }).format(count)
        : null;

    return (
      <Component
        ref={ref}
        aria-label={label}
        aria-pressed={toggle ? pressed : undefined}
        aria-busy={loading || undefined}
        className={`
          inline-flex flex-shrink-0 cursor-pointer select-none items-center justify-center gap-1.5
          border font-heading font-medium no-underline outline-none
          transition-all duration-180 active:scale-95
          focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--ib-color)_45%,transparent)]
          ${disabled || loading ? "pointer-events-none cursor-not-allowed opacity-50" : ""}
          ${s.height} ${s.text} ${radius}
          ${wide ? s.pad : s.square}
          ${pressed ? variants[variant].pressed : variants[variant].idle}
          ${className}
        `}
        style={
          {
            "--ib-color": tone.color,
            "--ib-on": tone.on,
            "--ib-solid": tone.solid,
            boxShadow:
              glow && pressed
                ? "0 0 16px color-mix(in srgb, var(--ib-solid) 45%, transparent)"
                : undefined,
            ...style,
          } as React.CSSProperties
        }
        onClick={handleClick}
        {...elementProps}
        {...props}
      >
        {loading ? (
          <span
            className={`${s.icon} animate-spin rounded-full border-2 border-current border-t-transparent`}
            aria-hidden="true"
          />
        ) : (
          <span
            ref={iconRef}
            className={`inline-flex flex-shrink-0 items-center justify-center ${s.icon} [&>svg]:h-full [&>svg]:w-full`}
            aria-hidden="true"
          >
            {pressed && activeIcon ? activeIcon : icon}
          </span>
        )}
        {children !== undefined && (
          <span className="truncate" dir="auto">
            {children}
          </span>
        )}
        {formattedCount && (
          <span className="tabular-nums" dir="ltr">
            {formattedCount}
          </span>
        )}
      </Component>
    );
  },
);

IconButton.displayName = "IconButton";

/**
 * Dara UI Toggle - IconButton that always keeps a pressed state
 */
export const Toggle = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (props, ref) => <IconButton ref={ref} toggle {...props} />,
);

Toggle.displayName = "Toggle";
export default IconButton;
