import React, { createContext, useContext } from "react";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export interface SkeletonProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Placeholder shape
   * @default "text"
   */
  variant?: "text" | "rect" | "rounded" | "circle";
  /**
   * Width, a number of pixels or any CSS length
   */
  width?: number | string;
  /**
   * Height, a number of pixels or any CSS length
   */
  height?: number | string;
  /**
   * Loading animation
   * @default "shimmer"
   */
  animation?: "shimmer" | "pulse" | "none";
}

export interface SkeletonTextProps {
  /**
   * Number of lines
   * @default 3
   */
  lines?: number;
  /**
   * Width of the last line
   * @default "60%"
   */
  lastLineWidth?: string;
  /**
   * Loading animation
   * @default "shimmer"
   */
  animation?: SkeletonProps["animation"];
  /**
   * Additional className
   */
  className?: string;
}

export interface SkeletonCardProps {
  /**
   * Card layout, matches BlogCard
   * @default "vertical"
   */
  layout?: "vertical" | "horizontal";
  /**
   * Show the cover placeholder
   * @default true
   */
  media?: boolean;
  /**
   * Show the author row
   * @default true
   */
  showAuthor?: boolean;
  /**
   * Loading animation
   * @default "shimmer"
   */
  animation?: SkeletonProps["animation"];
  /**
   * Additional className
   */
  className?: string;
}

export interface SkeletonArticleProps {
  /**
   * Number of paragraphs
   * @default 3
   */
  paragraphs?: number;
  /**
   * Show the cover placeholder
   * @default true
   */
  cover?: boolean;
  /**
   * Loading animation
   * @default "shimmer"
   */
  animation?: SkeletonProps["animation"];
  /**
   * Additional className
   */
  className?: string;
}

// ============================================
// STYLES
// ============================================

const styles = `
@keyframes daraSkeletonShimmerLtr {
  from { transform: translateX(-100%); }
  to { transform: translateX(100%); }
}

@keyframes daraSkeletonShimmerRtl {
  from { transform: translateX(100%); }
  to { transform: translateX(-100%); }
}

@keyframes daraSkeletonPulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.45; }
}

.dara-skeleton {
  position: relative;
  display: block;
  overflow: hidden;
  background: color-mix(in srgb, var(--color-bg-tertiary) 90%, transparent);
}

.dara-skeleton[data-animation="shimmer"]::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent,
    color-mix(in srgb, var(--color-text-primary) 9%, transparent),
    transparent
  );
  animation: daraSkeletonShimmerLtr 1.6s ease-in-out infinite;
}

html[dir="rtl"] .dara-skeleton[data-animation="shimmer"]::after {
  animation-name: daraSkeletonShimmerRtl;
}

.dara-skeleton[data-animation="pulse"] {
  animation: daraSkeletonPulse 1.6s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .dara-skeleton::after,
  .dara-skeleton[data-animation="pulse"] {
    animation: none !important;
  }
}
`;

const SkeletonContext = createContext(false);

const Styles = () => {
  const inside = useContext(SkeletonContext);
  return inside ? null : <style>{styles}</style>;
};

const Group: React.FC<{
  className?: string;
  children: React.ReactNode;
}> = ({ className = "", children }) => {
  const { t } = useI18n();

  return (
    <SkeletonContext.Provider value={true}>
      <style>{styles}</style>
      <div role="status" aria-busy="true" className={className}>
        <span className="sr-only">{t("skeleton.loading")}</span>
        {children}
      </div>
    </SkeletonContext.Provider>
  );
};

const px = (value?: number | string) =>
  typeof value === "number" ? `${value}px` : value;

/**
 * Dara UI Skeleton - Loading placeholder
 *
 * Features:
 * - Text, rect, rounded and circle shapes with any width and height
 * - Shimmer that follows the reading direction, pulse or no animation
 * - Hidden from screen readers, the grouped versions announce loading once
 * - Respects reduced motion
 */
export const Skeleton = React.forwardRef<HTMLSpanElement, SkeletonProps>(
  (
    {
      variant = "text",
      width,
      height,
      animation = "shimmer",
      className = "",
      style,
      ...props
    },
    ref,
  ) => {
    const radius = {
      text: "var(--radius-sm)",
      rect: "0",
      rounded: "var(--radius-md)",
      circle: "9999px",
    }[variant];

    return (
      <>
        <Styles />
        <span
          ref={ref}
          aria-hidden="true"
          data-animation={animation}
          className={`dara-skeleton ${className}`}
          style={{
            width: px(width) ?? (variant === "circle" ? px(height) : "100%"),
            height: px(height) ?? (variant === "text" ? "0.9em" : "100%"),
            borderRadius: radius,
            ...style,
          }}
          {...props}
        />
      </>
    );
  },
);

Skeleton.displayName = "Skeleton";

/**
 * SkeletonText - Several lines of text placeholder
 */
export const SkeletonText: React.FC<SkeletonTextProps> = ({
  lines = 3,
  lastLineWidth = "60%",
  animation = "shimmer",
  className = "",
}) => (
  <Group className={`flex flex-col gap-2.5 ${className}`}>
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton
        key={i}
        animation={animation}
        width={i === lines - 1 && lines > 1 ? lastLineWidth : "100%"}
        height="0.95em"
      />
    ))}
  </Group>
);

SkeletonText.displayName = "SkeletonText";

/**
 * SkeletonCard - Placeholder shaped like a BlogCard
 */
export const SkeletonCard: React.FC<SkeletonCardProps> = ({
  layout = "vertical",
  media = true,
  showAuthor = true,
  animation = "shimmer",
  className = "",
}) => {
  const horizontal = layout === "horizontal";

  return (
    <Group
      className={`glass flex gap-4 p-4 ${horizontal ? "flex-col sm:flex-row" : "flex-col"} ${className}`}
    >
      {media && (
        <Skeleton
          variant="rounded"
          animation={animation}
          className={horizontal ? "sm:h-44 sm:w-44 sm:flex-shrink-0" : ""}
          style={
            horizontal ? undefined : { aspectRatio: "16 / 9", height: "auto" }
          }
          {...(horizontal ? { height: 176, width: "100%" } : {})}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <Skeleton animation={animation} width="85%" height="1.25em" />
        <Skeleton animation={animation} height="0.9em" />
        <Skeleton animation={animation} width="70%" height="0.9em" />
        {showAuthor && (
          <div className="mt-2 flex items-center gap-3 border-t border-[var(--color-border-secondary)] pt-3">
            <Skeleton
              variant="circle"
              animation={animation}
              width={32}
              height={32}
            />
            <Skeleton animation={animation} width="40%" height="0.85em" />
          </div>
        )}
      </div>
    </Group>
  );
};

SkeletonCard.displayName = "SkeletonCard";

/**
 * SkeletonArticle - Placeholder shaped like a post header and body
 */
export const SkeletonArticle: React.FC<SkeletonArticleProps> = ({
  paragraphs = 3,
  cover = true,
  animation = "shimmer",
  className = "",
}) => (
  <Group className={`flex flex-col gap-6 ${className}`}>
    <Skeleton variant="rounded" animation={animation} width={88} height={22} />
    <div className="flex flex-col gap-3">
      <Skeleton animation={animation} width="90%" height="2.2em" />
      <Skeleton animation={animation} width="62%" height="2.2em" />
    </div>
    <div className="flex items-center gap-3">
      <Skeleton variant="circle" animation={animation} width={40} height={40} />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton animation={animation} width="30%" height="0.9em" />
        <Skeleton animation={animation} width="20%" height="0.75em" />
      </div>
    </div>
    {cover && (
      <Skeleton
        variant="rounded"
        animation={animation}
        style={{ aspectRatio: "21 / 9", height: "auto" }}
      />
    )}
    {Array.from({ length: paragraphs }).map((_, i) => (
      <div key={i} className="flex flex-col gap-2.5">
        <Skeleton animation={animation} height="0.95em" />
        <Skeleton animation={animation} height="0.95em" />
        <Skeleton animation={animation} width="75%" height="0.95em" />
      </div>
    ))}
  </Group>
);

SkeletonArticle.displayName = "SkeletonArticle";
export default Skeleton;
