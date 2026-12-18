import React, { useState } from "react";
import { AvatarIcon } from "../Icons";

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Image source URL
   */
  src?: string;
  /**
   * Alternative text for the image
   */
  alt?: string;
  /**
   * Avatar size
   * @default "md"
   */
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "hero";
  /**
   * Display a fallback icon instead of image
   * @default false
   */
  fallback?: boolean;
  /**
   * Fallback text to display (usually initials)
   */
  fallbackText?: string;
  /**
   * Shape of the avatar
   * @default "circle"
   */
  shape?: "circle" | "rounded" | "square";
  /**
   * Border style
   * @default false
   */
  bordered?: boolean;
  /**
   * Glow effect around the avatar
   */
  glow?: "primary" | "secondary" | "accent";
  /**
   * Online status indicator
   */
  status?: "online" | "offline" | "away" | "busy";
  /**
   * Group avatar (multiple avatars stacked)
   * @default false
   */
  group?: boolean;
  /**
   * Click handler
   */
  onClick?: () => void;
}

/**
 * Dara UI Avatar - Display user profile images with fallback support
 *
 * Features:
 * - Image support with fallback to initials or icon
 * - Multiple sizes (xs, sm, md, lg, xl, hero)
 * - Shape variants (circle, rounded, square)
 * - Border and glow effects
 * - Online status indicator
 * - Group stacking
 * - Hero size for profile blocks paired with bio text
 */
export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt = "",
      size = "md",
      fallback = false,
      fallbackText,
      shape = "circle",
      bordered = false,
      glow,
      status,
      group = false,
      onClick,
      className = "",
      children,
      ...props
    },
    ref,
  ) => {
    // State to track if image failed to load
    const [imageError, setImageError] = useState(false);

    // Size mapping
    const sizes = {
      xs: "w-6 h-6 text-[10px]",
      sm: "w-8 h-8 text-xs",
      md: "w-10 h-10 text-sm",
      lg: "w-12 h-12 text-base",
      xl: "w-16 h-16 text-lg",
      hero: "w-40 h-40 text-4xl",
    };

    // Shape mapping
    const shapes = {
      circle: "rounded-full",
      rounded: "rounded-[var(--radius-md)]",
      square: "rounded-none",
    };

    // Glow styles
    const glowStyles = {
      primary: "shadow-[var(--shadow-glow-primary)]",
      secondary: "shadow-[var(--shadow-glow-secondary)]",
      accent: "shadow-[var(--shadow-glow-accent)]",
    };

    // Status indicator colors
    const statusColors = {
      online: "bg-[var(--color-success)]",
      offline: "bg-[var(--color-text-tertiary)]",
      away: "bg-[var(--color-warning)]",
      busy: "bg-[var(--color-danger)]",
    };

    // Status indicator sizes
    const statusSizes = {
      xs: "w-1.5 h-1.5",
      sm: "w-2 h-2",
      md: "w-2.5 h-2.5",
      lg: "w-3 h-3",
      xl: "w-3.5 h-3.5",
      hero: "w-6 h-6",
    };

    // Status ring thickness for hero size
    const statusRing = size === "hero" ? "ring-4" : "ring-2";

    // Border styles
    const borderClass = bordered
      ? "border-2 border-[var(--color-border-secondary)]"
      : "";

    // Glow class
    const glowClass = glow ? glowStyles[glow] : "";

    // Click handler
    const handleClick = () => {
      if (onClick) onClick();
    };

    // Get initials from fallbackText
    const getInitials = () => {
      if (!fallbackText) return "";
      const parts = fallbackText.trim().split(" ");
      if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
      return (
        parts[0].charAt(0) + parts[parts.length - 1].charAt(0)
      ).toUpperCase();
    };

    // Determine if we should show image
    const showImage = src && !fallback && !imageError;

    // Render content
    const renderContent = () => {
      // If we have an image and not forcing fallback and no error
      if (showImage) {
        return (
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        );
      }

      // If we have fallback text
      if (fallbackText) {
        return (
          <span className="font-heading font-semibold text-inherit">
            {getInitials()}
          </span>
        );
      }

      // Default fallback icon
      return <AvatarIcon />;
    };

    // Group rendering
    if (group) {
      return (
        <div ref={ref} className={`flex -space-x-2 ${className}`} {...props}>
          {React.Children.map(children, (child) => {
            if (React.isValidElement(child)) {
              return React.cloneElement(
                child as React.ReactElement<AvatarProps>,
                {
                  size: size,
                  shape: shape,
                  bordered: true,
                  className: `${shapes[shape]} ring-2 ring-[var(--color-bg-primary)] ${(child.props as AvatarProps).className || ""}`,
                },
              );
            }
            return child;
          })}
        </div>
      );
    }

    return (
      <div
        ref={ref}
        dir="ltr"
        className={`
          relative inline-flex items-center justify-center
          flex-shrink-0
          ${onClick ? "cursor-pointer hover:opacity-80" : ""}
          ${className}
        `}
        onClick={handleClick}
        {...props}
      >
        {/* Avatar content with overflow hidden */}
        <div
          className={`
            flex items-center justify-center
            bg-[var(--color-bg-tertiary)]
            text-[var(--color-text-secondary)]
            transition-all duration-[var(--transition-fast)]
            ${sizes[size]}
            ${shapes[shape]}
            ${borderClass}
            ${glowClass}
            overflow-hidden
          `}
        >
          {renderContent()}
        </div>

        {/* Status indicator */}
        {status && (
          <span
            className={`
              absolute bottom-0 right-0
              rounded-full
              ${statusRing} ring-[var(--color-bg-primary)]
              ${statusColors[status]}
              ${statusSizes[size]}
            `}
          />
        )}
      </div>
    );
  },
);

Avatar.displayName = "Avatar";

export default Avatar;
