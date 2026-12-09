import React from "react";

export interface DividerProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "color"
> {
  /**
   * Line direction
   * @default "horizontal"
   */
  orientation?: "horizontal" | "vertical";
  /**
   * Line style
   * @default "solid"
   */
  variant?: "solid" | "dashed" | "gradient" | "glow" | "dots";
  /**
   * Text or element shown in the line, horizontal only
   */
  label?: React.ReactNode;
  /**
   * Position of the label
   * @default "center"
   */
  labelAlign?: "start" | "center" | "end";
  /**
   * Line color
   * @default "neutral"
   */
  color?: "primary" | "secondary" | "accent" | "neutral";
  /**
   * Space around the divider
   * @default "md"
   */
  spacing?: "none" | "sm" | "md" | "lg";
}

// ============================================
// STYLES
// ============================================

const tones = {
  primary: "var(--color-primary)",
  secondary: "var(--color-secondary)",
  accent: "var(--color-accent)",
  neutral: "var(--color-border-primary)",
};

const margins = {
  horizontal: { none: "", sm: "my-3", md: "my-6", lg: "my-10" },
  vertical: { none: "", sm: "mx-2", md: "mx-4", lg: "mx-6" },
};

const lineStyle = (
  variant: DividerProps["variant"],
  tone: string,
  vertical: boolean,
): React.CSSProperties => {
  const angle = vertical ? "180deg" : "90deg";
  const size = vertical ? { width: 1 } : { height: 1 };

  switch (variant) {
    case "dashed":
      return {
        ...size,
        background: `repeating-linear-gradient(${angle}, ${tone} 0 6px, transparent 6px 12px)`,
      };
    case "gradient":
      return {
        ...size,
        background: `linear-gradient(${angle}, transparent, ${tone}, transparent)`,
      };
    case "glow":
      return {
        ...size,
        background: `linear-gradient(${angle}, transparent, ${tone}, transparent)`,
        boxShadow: `0 0 12px 1px color-mix(in srgb, ${tone} 55%, transparent)`,
      };
    default:
      return { ...size, background: tone };
  }
};

/**
 * Dara UI Divider - Horizontal or vertical separator
 *
 * Features:
 * - Solid, dashed, gradient, glow and dots styles
 * - Optional label in the line with start, center or end alignment, mirrors in RTL
 * - Four theme colors and four spacing steps
 * - Vertical orientation for toolbars and meta rows
 * - Exposes separator semantics to screen readers
 */
export const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  (
    {
      orientation = "horizontal",
      variant = "solid",
      label,
      labelAlign = "center",
      color = "neutral",
      spacing = "md",
      className = "",
      style,
      ...props
    },
    ref,
  ) => {
    const vertical = orientation === "vertical";
    const tone = tones[color];
    const margin = margins[orientation][spacing];

    if (vertical) {
      return (
        <div
          ref={ref}
          role="separator"
          aria-orientation="vertical"
          className={`inline-block self-stretch ${margin} ${className}`}
          style={{
            ...lineStyle(variant, tone, true),
            minHeight: "1em",
            ...style,
          }}
          {...props}
        />
      );
    }

    if (variant === "dots") {
      return (
        <div
          ref={ref}
          role="separator"
          className={`flex items-center justify-center gap-2 ${margin} ${className}`}
          style={style}
          {...props}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{
                background:
                  color === "neutral" ? "var(--color-text-tertiary)" : tone,
                opacity: i === 1 ? 1 : 0.5,
                boxShadow:
                  i === 1 && color !== "neutral"
                    ? `0 0 8px ${tone}`
                    : undefined,
              }}
            />
          ))}
        </div>
      );
    }

    const line = (grow: boolean) => (
      <span
        aria-hidden="true"
        className={grow ? "flex-1" : "w-8 flex-none"}
        style={lineStyle(variant, tone, false)}
      />
    );

    if (label === undefined || label === null || label === false) {
      return (
        <div
          ref={ref}
          role="separator"
          className={`w-full ${margin} ${className}`}
          style={{ ...lineStyle(variant, tone, false), ...style }}
          {...props}
        />
      );
    }

    return (
      <div
        ref={ref}
        role="separator"
        className={`flex w-full items-center gap-4 ${margin} ${className}`}
        style={style}
        {...props}
      >
        {line(labelAlign !== "start")}
        <span
          className="flex-none text-xs font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]"
          dir="auto"
        >
          {label}
        </span>
        {line(labelAlign !== "end")}
      </div>
    );
  },
);

Divider.displayName = "Divider";

/**
 * Separator - Alias of Divider
 */
export const Separator = Divider;

export default Divider;
