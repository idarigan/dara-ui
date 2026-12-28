import React, { useRef, useState } from "react";
import { useHoverPop } from "../../hooks/useHoverPop";
import { useTilt } from "../../hooks/useTilt";
import { BlogPlaceholderIcon } from "../Icons";

export interface MediaCardProps {
  /**
   * Cover image URL
   */
  image?: string;
  /**
   * Cover alternative text
   */
  alt: string;
  /**
   * Cover aspect ratio
   * @default "16 / 10"
   */
  aspect?: string;
  /**
   * Badges stacked on the top start corner of the cover
   */
  badges?: React.ReactNode;
  /**
   * Content on the bottom start corner of the cover
   */
  overlay?: React.ReactNode;
  /**
   * Layer drawn over the whole cover
   */
  cover?: React.ReactNode;
  /**
   * Glow color
   * @default "none"
   */
  glow?: "primary" | "secondary" | "accent" | "none";
  /**
   * Click callback, makes the card behave as a button
   */
  onClick?: () => void;
  /**
   * Accessible label when the card is a button
   */
  label?: string;
  /**
   * Body content
   */
  children?: React.ReactNode;
  /**
   * Footer content under a divider
   */
  footer?: React.ReactNode;
  /**
   * Additional className
   */
  className?: string;
}

const glows = {
  primary: "glow-primary",
  secondary: "glow-secondary",
  accent: "glow-accent",
  none: "",
};

/**
 * Dara UI MediaCard - Shared shell of the blog and product cards
 *
 * Features:
 * - Glass card with a cover, badge slots and a divided footer
 * - 3D tilt and cursor glow without re-rendering
 * - Cover zoom on hover and a placeholder when the image fails
 * - Keyboard access when it is clickable
 */
export const MediaCard: React.FC<MediaCardProps> = ({
  image,
  alt,
  aspect = "16 / 10",
  badges,
  overlay,
  cover,
  glow = "none",
  onClick,
  label,
  children,
  footer,
  className = "",
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const interactive = !!onClick;

  useHoverPop(ref);
  useTilt(ref, { max: 5, scale: 1.02 });

  return (
    <div
      ref={ref}
      className={`glass float-card group flex h-full flex-col p-3 ${glows[glow]} ${interactive ? "cursor-pointer" : ""} ${className}`}
      onClick={onClick}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? label : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
    >
      <div
        className="relative z-[1] overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-bg-tertiary)]"
        style={{ aspectRatio: aspect }}
      >
        {image && !failed ? (
          <img
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[var(--color-text-tertiary)]">
            <BlogPlaceholderIcon />
          </div>
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, color-mix(in srgb, var(--color-scrim) 45%, transparent), transparent 55%)",
          }}
        />
        {badges && (
          <div className="absolute start-2.5 top-2.5 z-[1] flex flex-col items-start gap-1">
            {badges}
          </div>
        )}
        {overlay && (
          <div className="absolute bottom-2.5 start-2.5 z-[1]">{overlay}</div>
        )}
        {cover}
      </div>

      <div className="relative z-[1] flex min-w-0 flex-1 flex-col px-1 pt-3">
        {children}
      </div>

      {footer && (
        <div className="relative z-[1] mt-3 border-t border-[var(--color-border-secondary)] px-1 pt-3">
          {footer}
        </div>
      )}
    </div>
  );
};

MediaCard.displayName = "MediaCard";
export default MediaCard;
