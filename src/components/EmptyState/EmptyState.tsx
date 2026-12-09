import React from "react";
import { Button } from "../Button/Button";
import { BlogPlaceholderIcon, SearchIcon, WarningIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export type EmptyStateVariant = "noResults" | "notFound" | "empty" | "error";

export interface EmptyStateProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "title"
> {
  /**
   * Preset that sets the default icon, title, text and actions
   * @default "noResults"
   */
  variant?: EmptyStateVariant;
  /**
   * Title, defaults to the translated preset title
   */
  title?: React.ReactNode;
  /**
   * Description, defaults to the translated preset text
   */
  description?: React.ReactNode;
  /**
   * Search text that found nothing, shown in the noResults description
   */
  query?: string;
  /**
   * Custom icon, replaces the preset icon
   */
  icon?: React.ReactNode;
  /**
   * Big code shown by the notFound variant
   * @default "404"
   */
  code?: string;
  /**
   * Custom actions, replace the default buttons
   */
  actions?: React.ReactNode;
  /**
   * Adds a clear search button to the noResults variant
   */
  onClear?: () => void;
  /**
   * Adds a retry button to the error variant
   */
  onRetry?: () => void;
  /**
   * Link of the back to home button in the notFound variant
   * @default "/"
   */
  homeHref?: string;
  /**
   * Overall size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Fill most of the viewport height, for 404 pages
   * @default false
   */
  fullPage?: boolean;
  /**
   * Extra content below the actions
   */
  children?: React.ReactNode;
}

// ============================================
// STYLES
// ============================================

const styles = `
@keyframes daraEmptyFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.dara-empty-float {
  animation: daraEmptyFloat 4.5s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .dara-empty-float {
    animation: none;
  }
}
`;

const tones: Record<EmptyStateVariant, string> = {
  noResults: "var(--color-primary)",
  notFound: "var(--color-secondary)",
  empty: "var(--color-text-secondary)",
  error: "var(--color-danger)",
};

const sizes = {
  sm: {
    pad: "py-8",
    icon: "h-16 w-16",
    glyph: "h-7 w-7",
    title: "text-lg",
    code: "text-6xl",
  },
  md: {
    pad: "py-14",
    icon: "h-20 w-20",
    glyph: "h-9 w-9",
    title: "text-2xl",
    code: "text-8xl",
  },
  lg: {
    pad: "py-20",
    icon: "h-24 w-24",
    glyph: "h-11 w-11",
    title: "text-3xl",
    code: "text-9xl",
  },
};

/**
 * Dara UI EmptyState - Message for no results, missing pages, empty lists and errors
 *
 * Features:
 * - Four presets with translated titles, texts and default actions
 * - No results message that quotes the search text and offers a clear button
 * - Large gradient 404 code for missing pages with a link home
 * - Retry action for errors, custom icon, title, description and actions
 * - Floating glass icon that respects reduced motion
 * - Three sizes and a full page mode
 */
export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  (
    {
      variant = "noResults",
      title,
      description,
      query,
      icon,
      code = "404",
      actions,
      onClear,
      onRetry,
      homeHref = "/",
      size = "md",
      fullPage = false,
      className = "",
      children,
      ...props
    },
    ref,
  ) => {
    const { t } = useI18n();
    const s = sizes[size];
    const tone = tones[variant];

    const presets = {
      noResults: {
        title: t("emptyState.noResultsTitle"),
        description: query
          ? t("emptyState.noResultsQuery", { query })
          : t("emptyState.noResultsText"),
      },
      notFound: {
        title: t("emptyState.notFoundTitle"),
        description: t("emptyState.notFoundText"),
      },
      empty: {
        title: t("emptyState.emptyTitle"),
        description: t("emptyState.emptyText"),
      },
      error: {
        title: t("emptyState.errorTitle"),
        description: t("emptyState.errorText"),
      },
    }[variant];

    const presetIcon = {
      noResults: <SearchIcon className={s.glyph} />,
      notFound: null,
      empty: <BlogPlaceholderIcon className={s.glyph} />,
      error: <WarningIcon className={s.glyph} />,
    }[variant];

    const defaultActions =
      variant === "notFound" ? (
        <Button as="a" href={homeHref} variant="gradient" glow="primary">
          {t("emptyState.goHome")}
        </Button>
      ) : variant === "noResults" && onClear ? (
        <Button variant="glass" onClick={onClear}>
          {t("emptyState.clear")}
        </Button>
      ) : variant === "error" && onRetry ? (
        <Button variant="primary" onClick={onRetry}>
          {t("emptyState.retry")}
        </Button>
      ) : null;

    const visual =
      icon ??
      (variant === "notFound" ? (
        <p
          aria-hidden="true"
          dir="ltr"
          className={`text-gradient-hero font-heading font-bold leading-none ${s.code}`}
          style={{
            filter:
              "drop-shadow(0 0 24px color-mix(in srgb, var(--color-primary) 40%, transparent))",
          }}
        >
          {code}
        </p>
      ) : (
        <span
          aria-hidden="true"
          className={`flex items-center justify-center rounded-full ${s.icon}`}
          style={{
            color: tone,
            background: `color-mix(in srgb, ${tone} 12%, transparent)`,
            border: `1px solid color-mix(in srgb, ${tone} 30%, transparent)`,
            boxShadow: `0 0 32px color-mix(in srgb, ${tone} 22%, transparent)`,
          }}
        >
          {presetIcon}
        </span>
      ));

    return (
      <div
        ref={ref}
        className={`flex flex-col items-center gap-5 px-4 text-center ${s.pad} ${fullPage ? "min-h-[70vh] justify-center" : ""} ${className}`}
        {...props}
      >
        <style>{styles}</style>
        <div className="dara-empty-float">{visual}</div>
        <div className="flex max-w-md flex-col gap-2">
          <h2
            className={`font-heading font-bold text-[var(--color-text-primary)] ${s.title}`}
            dir="auto"
          >
            {title ?? presets.title}
          </h2>
          <p
            className="text-sm leading-relaxed text-[var(--color-text-secondary)]"
            dir="auto"
          >
            {description ?? presets.description}
          </p>
        </div>
        {(actions ?? defaultActions) && (
          <div className="flex flex-wrap items-center justify-center gap-3">
            {actions ?? defaultActions}
          </div>
        )}
        {children}
      </div>
    );
  },
);

EmptyState.displayName = "EmptyState";
export default EmptyState;
