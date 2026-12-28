import React from "react";

interface ButtonBaseProps {
  /**
   * The HTML element to render the button as.
   * @default "button"
   */
  as?: "button" | "a";
  /**
   * Button visual style variant
   * @default "primary"
   */
  variant?:
    | "primary"
    | "secondary"
    | "accent"
    | "gradient"
    | "glass"
    | "danger"
    | "success"
    | "outline";
  /**
   * Color the gradient variant is built from
   * @default "primary"
   */
  tone?: "primary" | "secondary" | "accent";
  /**
   * Button size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * If true, button will take full width
   * @default false
   */
  fullWidth?: boolean;
  /**
   * If true, shows loading spinner
   * @default false
   */
  loading?: boolean;
  /**
   * Glow effect color - primary, secondary, or accent
   */
  glow?: "" | "primary" | "secondary" | "accent";
  /**
   * Icon on the left side
   */
  leftIcon?: React.ReactNode;
  /**
   * Icon on the right side
   */
  rightIcon?: React.ReactNode;
}

// Props when rendering as a button
export type ButtonAsButtonProps = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "as"> & {
    as?: "button";
  };

// Props when rendering as an anchor
export type ButtonAsAnchorProps = ButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "as"> & {
    as: "a";
  };

// Union type for the component
export type ButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps;

type ButtonElement = HTMLButtonElement | HTMLAnchorElement;

/**
 * Dara UI Button - Glassmorphism style with cyberpunk aesthetics
 *
 * Features:
 * - Multiple variants: primary, secondary, accent, gradient, glass, danger, success, outline
 * - Gradient variant runs from the tone color to its darker or lighter shade
 * - Outline variant shares the glass button border
 * - Three sizes: sm, md, lg
 * - Glow effects with theme-aware shadows
 * - Loading state with spinner
 * - Full width option
 * - Icon support on both sides
 * - Smooth hover animations with scale and lift
 * - Can be rendered as a link or any other HTML element via the `as` prop
 */
export const Button = React.forwardRef<ButtonElement, ButtonProps>(
  (props, ref) => {
    const {
      as: Component = "button",
      children,
      variant = "primary",
      tone = "primary",
      size = "md",
      fullWidth = false,
      loading = false,
      glow,
      leftIcon,
      rightIcon,
      className = "",
      ...rest
    } = props;

    // Extract disabled state only when the element is a button
    const disabled =
      Component === "button" && "disabled" in rest ? rest.disabled : undefined;

    // Strip disabled from rest to avoid passing it to anchors
    const { disabled: _ignoredDisabled, ...restWithoutDisabled } = rest as {
      disabled?: boolean;
    };

    const gradientAttr =
      variant === "gradient" && tone !== "primary"
        ? { "data-gradient": tone }
        : {};

    // Conditionally build the final props object
    const elementProps =
      Component === "button"
        ? {
            ...restWithoutDisabled,
            ...gradientAttr,
            disabled: disabled || loading,
          }
        : { ...restWithoutDisabled, ...gradientAttr };

    const baseStyles =
      "btn-shine inline-flex items-center justify-center gap-2 font-heading font-semibold tracking-wide transition-all duration-180 !rounded-full active:scale-95 disabled:opacity-45 disabled:cursor-not-allowed disabled:pointer-events-none relative overflow-hidden hover:-translate-y-0.5 no-underline hover:no-underline";

    const gradientShadows = {
      primary:
        "shadow-[var(--shadow-btn-primary)] hover:shadow-[var(--shadow-btn-primary-hover)]",
      secondary:
        "shadow-[var(--shadow-btn-secondary)] hover:shadow-[var(--shadow-btn-secondary-hover)]",
      accent:
        "shadow-[var(--shadow-btn-accent)] hover:shadow-[var(--shadow-btn-accent-hover)]",
    };

    const variants = {
      primary:
        "bg-[var(--color-primary-solid)] !text-[var(--color-on-primary)] shadow-[var(--shadow-btn-primary)] hover:bg-[var(--color-primary-hover)] hover:shadow-[var(--shadow-btn-primary-hover)] hover:brightness-105",
      secondary:
        "bg-[var(--color-secondary-solid)] !text-[var(--color-on-secondary)] shadow-[var(--shadow-btn-secondary)] hover:bg-[var(--color-secondary-hover)] hover:shadow-[var(--shadow-btn-secondary-hover)] hover:brightness-105",
      accent:
        "bg-[var(--color-accent-solid)] !text-[var(--color-on-accent)] shadow-[var(--shadow-btn-accent)] hover:bg-[var(--color-accent-hover)] hover:shadow-[var(--shadow-btn-accent-hover)] hover:brightness-105",
      gradient: `bg-[image:var(--gradient-primary)] !text-[var(--color-on-primary)] hover:brightness-110 ${gradientShadows[tone]}`,
      glass:
        "glass !text-[var(--color-text-primary)] hover:bg-[var(--color-bg-elevated)]/40 hover:border-[var(--color-border-secondary)] hover:shadow-[var(--shadow-float)]",
      danger:
        "bg-[var(--color-danger-solid)] !text-[var(--color-on-danger)] shadow-[var(--shadow-btn-danger)] hover:bg-[var(--color-danger-hover)] hover:shadow-[var(--shadow-btn-danger-hover)] hover:brightness-105",
      success:
        "bg-[var(--color-success-solid)] !text-[var(--color-on-success)] shadow-[var(--shadow-btn-success)] hover:bg-[var(--color-success-hover)] hover:shadow-[var(--shadow-btn-success-hover)] hover:brightness-105",
      outline:
        "bg-transparent !text-[var(--color-text-primary)] border border-[var(--glass-border-strong)] outline outline-1 outline-[color:var(--glass-outline)] hover:bg-[var(--color-primary-light)] hover:!text-[var(--color-primary)] hover:border-[var(--color-primary)]",
    };

    const sizes = {
      sm: "px-4 py-1.5 text-sm min-h-[32px]",
      md: "px-6 py-2.5 text-base min-h-[40px]",
      lg: "px-8 py-3.5 text-lg min-h-[48px]",
    };

    const glowStyles = {
      primary: "hover:shadow-[var(--shadow-glow-primary-strong)]",
      secondary: "hover:shadow-[var(--shadow-glow-secondary-strong)]",
      accent: "hover:shadow-[var(--shadow-glow-accent-strong)]",
    };

    const classes = [
      baseStyles,
      variants[variant],
      sizes[size],
      fullWidth ? "w-full" : "",
      loading ? "opacity-80 pointer-events-none" : "",
      glow ? glowStyles[glow] : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const ComponentAny = Component as React.ElementType;
    const componentRef = ref as React.Ref<ButtonElement>;

    return (
      <ComponentAny ref={componentRef} className={classes} {...elementProps}>
        {loading && (
          <span className="spinner inline-block w-4 h-4 border-2 border-transparent border-t-current rounded-full animate-spin" />
        )}
        {leftIcon && <span className="flex-shrink-0">{leftIcon}</span>}
        {children}
        {rightIcon && <span className="flex-shrink-0">{rightIcon}</span>}
      </ComponentAny>
    );
  },
);

Button.displayName = "Button";
export default Button;
