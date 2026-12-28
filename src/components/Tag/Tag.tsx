import React, { useState } from "react";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export type TagVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "success"
  | "danger"
  | "warning"
  | "neutral";

export interface TagProps extends Omit<
  React.HTMLAttributes<HTMLSpanElement>,
  "children"
> {
  /**
   * Tag label
   */
  children: React.ReactNode;
  /**
   * Color variant
   * @default "primary"
   */
  variant?: TagVariant;
  /**
   * Tag size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Show a # before the label
   * @default false
   */
  hash?: boolean;
  /**
   * Icon before the label
   */
  icon?: React.ReactNode;
  /**
   * Render the tag as a link
   */
  href?: string;
  /**
   * Selected state (controlled)
   */
  selected?: boolean;
  /**
   * Initial selected state (uncontrolled)
   * @default false
   */
  defaultSelected?: boolean;
  /**
   * Callback when the selected state changes, makes the tag selectable
   */
  onSelectedChange?: (selected: boolean) => void;
  /**
   * Make the tag selectable even without a callback
   */
  selectable?: boolean;
  /**
   * Show a remove button
   * @default false
   */
  removable?: boolean;
  /**
   * Callback when the remove button is clicked
   */
  onRemove?: () => void;
  /**
   * Accessible label of the remove button
   */
  removeLabel?: string;
  /**
   * Disabled state
   * @default false
   */
  disabled?: boolean;
  /**
   * Glow when selected
   * @default false
   */
  glow?: boolean;
}

// ============================================
// STYLES
// ============================================

const tones: Record<TagVariant, { color: string; solid: string; on: string }> =
  {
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
    neutral: {
      color: "var(--color-text-secondary)",
      solid: "var(--color-bg-elevated)",
      on: "var(--color-text-primary)",
    },
  };

const sizes = {
  sm: {
    text: "text-xs",
    ps: "ps-2.5",
    pe: "pe-2.5",
    py: "py-0.5",
    icon: "h-3 w-3",
  },
  md: {
    text: "text-sm",
    ps: "ps-3",
    pe: "pe-3",
    py: "py-1",
    icon: "h-3.5 w-3.5",
  },
  lg: {
    text: "text-base",
    ps: "ps-4",
    pe: "pe-4",
    py: "py-1.5",
    icon: "h-4 w-4",
  },
};

/**
 * Dara UI Tag - Selectable, removable chip for categories and filters
 *
 * Features:
 * - Seven color variants including neutral
 * - Static, link, selectable or removable in any combination
 * - Selected state with a solid fill and optional glow, controlled or uncontrolled
 * - Remove button with a translated accessible label
 * - Optional # prefix and icon
 * - Logical spacing, so it mirrors in RTL
 */
export const Tag = React.forwardRef<HTMLSpanElement, TagProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      hash = false,
      icon,
      href,
      selected: controlledSelected,
      defaultSelected = false,
      onSelectedChange,
      selectable,
      removable = false,
      onRemove,
      removeLabel,
      disabled = false,
      glow = false,
      className = "",
      style,
      ...props
    },
    ref,
  ) => {
    const { t } = useI18n();
    const tone = tones[variant];
    const s = sizes[size];

    const isControlled = controlledSelected !== undefined;
    const [internalSelected, setInternalSelected] = useState(defaultSelected);
    const selected = isControlled ? controlledSelected : internalSelected;
    const isSelectable =
      !href && (selectable ?? onSelectedChange !== undefined);
    const interactive = isSelectable || !!href;

    const toggle = () => {
      if (disabled) return;
      const next = !selected;
      if (!isControlled) setInternalSelected(next);
      onSelectedChange?.(next);
    };

    const mainClass = `inline-flex min-w-0 items-center gap-1.5 ${s.ps} ${removable ? "pe-1.5" : s.pe} ${s.py} no-underline`;

    const content = (
      <>
        {icon && (
          <span className={`flex-shrink-0 ${s.icon}`} aria-hidden="true">
            {icon}
          </span>
        )}
        {hash && (
          <span aria-hidden="true" className="opacity-60">
            #
          </span>
        )}
        <span className="truncate" dir="auto">
          {children}
        </span>
      </>
    );

    const label =
      removeLabel ??
      `${t("tag.remove")}${typeof children === "string" ? ` ${children}` : ""}`;

    return (
      <span
        ref={ref}
        aria-disabled={disabled || undefined}
        className={`
          inline-flex max-w-full select-none items-center rounded-full border align-middle
          font-medium transition-all duration-180
          ${s.text}
          ${
            selected
              ? "border-[var(--tag-solid)] bg-[var(--tag-solid)] text-[var(--tag-on)]"
              : "border-[color-mix(in_srgb,var(--tag-color)_35%,transparent)] bg-[color-mix(in_srgb,var(--tag-color)_12%,transparent)] text-[var(--tag-color)]"
          }
          ${interactive && !selected && !disabled ? "hover:bg-[color-mix(in_srgb,var(--tag-color)_22%,transparent)]" : ""}
          ${disabled ? "pointer-events-none cursor-not-allowed opacity-50" : ""}
          focus-within:ring-2 focus-within:ring-[color-mix(in_srgb,var(--tag-color)_40%,transparent)]
          ${className}
        `}
        style={
          {
            "--tag-color": tone.color,
            "--tag-solid": tone.solid,
            "--tag-on": tone.on,
            boxShadow:
              glow && selected
                ? "0 0 14px color-mix(in srgb, var(--tag-solid) 45%, transparent)"
                : undefined,
            ...style,
          } as React.CSSProperties
        }
        {...props}
      >
        {href ? (
          <a
            href={href}
            className={`${mainClass} inline-flex cursor-pointer text-inherit outline-none`}
          >
            {content}
          </a>
        ) : isSelectable ? (
          <button
            type="button"
            aria-pressed={selected}
            disabled={disabled}
            onClick={toggle}
            className={`${mainClass} cursor-pointer outline-none`}
          >
            {content}
          </button>
        ) : (
          <span className={mainClass}>{content}</span>
        )}

        {removable && (
          <button
            type="button"
            aria-label={label}
            disabled={disabled}
            onClick={(event) => {
              event.stopPropagation();
              onRemove?.();
            }}
            className="me-1.5 inline-flex h-4 w-4 flex-shrink-0 cursor-pointer items-center justify-center rounded-full opacity-70 outline-none transition-all duration-180 hover:bg-[color-mix(in_srgb,currentColor_20%,transparent)] hover:opacity-100"
          >
            <svg
              className="h-2.5 w-2.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </span>
    );
  },
);

Tag.displayName = "Tag";
export default Tag;
