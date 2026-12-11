import React, { useRef } from "react";
import { useHoverPop } from "../../hooks/useHoverPop";
import { useTilt } from "../../hooks/useTilt";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Card visual variant
   * @default "glass"
   */
  variant?: "glass" | "solid" | "outline";
  /**
   * Card padding
   * @default "md"
   */
  padding?: "sm" | "md" | "lg" | "none";
  /**
   * Border radius
   * @default "standard"
   */
  radius?: "sm" | "md" | "standard" | "large" | "xl" | "full";
  /**
   * Float hover effect with 3D tilt
   * @default false
   */
  float?: boolean;
  /**
   * Glow effect color
   */
  glow?: "" | "primary" | "secondary" | "accent";
  /**
   * Card content
   */
  children?: React.ReactNode;
}

/**
 * Dara UI Card
 *
 * Features:
 * - Glass, solid, and outline variants
 * - 3D tilt effect on hover when float is enabled
 * - Smooth animated glow transitions
 * - Theme-aware colors
 * - radius prop wins over .glass border-radius (inline style)
 */
export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      variant = "glass",
      padding = "md",
      radius = "standard",
      float = false,
      glow,
      className = "",
      children,
      style,
      ...props
    },
    ref,
  ) => {
    const cardRef = useRef<HTMLDivElement>(null);

    useHoverPop(cardRef);
    useTilt(cardRef, { enabled: float });

    const variants = {
      glass: "glass",
      solid: "glass-solid",
      outline: "glass-outline",
    };

    const paddings = {
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
      none: "p-0",
    };

    const radiusVars: Record<NonNullable<CardProps["radius"]>, string> = {
      sm: "var(--radius-sm)",
      md: "var(--radius-md)",
      standard: "var(--radius-standard)",
      large: "var(--radius-large)",
      xl: "var(--radius-xl)",
      full: "var(--radius-full)",
    };

    const glowStyles = {
      primary: "glow-primary",
      secondary: "glow-secondary",
      accent: "glow-accent",
    };

    const floatClass = float ? "float-card" : "";
    const glowClass = glow ? glowStyles[glow] : "";

    const classes = [
      variants[variant],
      paddings[padding],
      floatClass,
      glowClass,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        ref={(node) => {
          if (typeof ref === "function") {
            ref(node);
          } else if (ref) {
            (ref as React.MutableRefObject<HTMLDivElement | null>).current =
              node;
          }
          (cardRef as React.MutableRefObject<HTMLDivElement | null>).current =
            node;
        }}
        className={classes}
        style={{
          borderRadius: radiusVars[radius],
          transformStyle: float ? "preserve-3d" : "flat",
          transition: float
            ? "transform 0.2s ease-out, box-shadow 0.4s ease, border-radius 0.2s ease"
            : "border-radius 0.2s ease",
          ...style,
        }}
        {...props}
      >
        {children}
      </div>
    );
  },
);

Card.displayName = "Card";
export default Card;
