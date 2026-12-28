import React, { useMemo, useState } from "react";
import { Button } from "../Button/Button";
import { Progress } from "../Progress/Progress";
import { ChevronLeftIcon, ChevronRightIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export interface PaginationProps {
  /**
   * Current page, starting at 1 (controlled)
   */
  page?: number;
  /**
   * Initial page (uncontrolled)
   * @default 1
   */
  defaultPage?: number;
  /**
   * Total number of pages
   */
  totalPages: number;
  /**
   * Callback when the page changes
   */
  onPageChange?: (page: number) => void;
  /**
   * Layout of the control
   * - numbered: page numbers with ellipsis
   * - simple: previous and next with a page counter
   * - loadMore: one button that loads the next page
   * @default "numbered"
   */
  variant?: "numbered" | "simple" | "loadMore";
  /**
   * Pages shown on each side of the current page
   * @default 1
   */
  siblingCount?: number;
  /**
   * Pages always shown at the start and the end
   * @default 1
   */
  boundaryCount?: number;
  /**
   * Show first and last page buttons
   * @default false
   */
  showEdges?: boolean;
  /**
   * Control size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Loading state of the load more button
   * @default false
   */
  loading?: boolean;
  /**
   * Callback when the load more button is clicked
   */
  onLoadMore?: () => void;
  /**
   * Items loaded so far, shown under the load more button
   */
  itemsLoaded?: number;
  /**
   * Total number of items, shown under the load more button
   */
  itemsTotal?: number;
  /**
   * Disable the whole control
   * @default false
   */
  disabled?: boolean;
  /**
   * Additional className
   */
  className?: string;
}

// ============================================
// HELPERS
// ============================================

const localeMap: Record<string, string> = {
  en: "en-US",
  fa: "fa-IR",
  fr: "fr-FR",
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const range = (from: number, to: number) =>
  Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i);

type Item = number | "start-ellipsis" | "end-ellipsis";

const buildItems = (
  page: number,
  total: number,
  sibling: number,
  boundary: number,
): Item[] => {
  const startPages = range(1, Math.min(boundary, total));
  const endPages = range(Math.max(total - boundary + 1, boundary + 1), total);

  const siblingsStart = Math.max(
    Math.min(page - sibling, total - boundary - sibling * 2 - 1),
    boundary + 2,
  );
  const siblingsEnd = Math.min(
    Math.max(page + sibling, boundary + sibling * 2 + 2),
    endPages.length > 0 ? endPages[0] - 2 : total - 1,
  );

  return [
    ...startPages,
    ...(siblingsStart > boundary + 2
      ? (["start-ellipsis"] as Item[])
      : boundary + 1 < total - boundary
        ? [boundary + 1]
        : []),
    ...range(siblingsStart, siblingsEnd),
    ...(siblingsEnd < total - boundary - 1
      ? (["end-ellipsis"] as Item[])
      : total - boundary > boundary
        ? [total - boundary]
        : []),
    ...endPages,
  ];
};

const sizeStyles = {
  sm: "h-8 min-w-8 px-2.5 text-xs",
  md: "h-9 min-w-9 px-3 text-sm",
  lg: "h-11 min-w-11 px-4 text-base",
};

const iconStyles = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

/**
 * Dara UI Pagination - Page numbers, simple pager and load more button
 *
 * Features:
 * - Numbered variant with ellipsis, sibling and boundary counts
 * - Simple variant with previous, next and a page counter
 * - Load more variant with loading state and a progress bar
 * - Optional first and last page buttons
 * - Numbers follow the page language, so Persian pages get Persian digits
 * - Chevrons flip in RTL
 * - Current page marked for screen readers
 * - Controlled and uncontrolled modes
 */
export const Pagination: React.FC<PaginationProps> = ({
  page: controlledPage,
  defaultPage = 1,
  totalPages,
  onPageChange,
  variant = "numbered",
  siblingCount = 1,
  boundaryCount = 1,
  showEdges = false,
  size = "md",
  loading = false,
  onLoadMore,
  itemsLoaded,
  itemsTotal,
  disabled = false,
  className = "",
}) => {
  const { t, language } = useI18n();
  const isControlled = controlledPage !== undefined;
  const [internalPage, setInternalPage] = useState(defaultPage);
  const total = Math.max(1, totalPages);
  const current = clamp(isControlled ? controlledPage : internalPage, 1, total);

  const formatter = useMemo(
    () => new Intl.NumberFormat(localeMap[language] || language),
    [language],
  );
  const format = (value: number) => formatter.format(value);

  const goTo = (next: number) => {
    const target = clamp(next, 1, total);
    if (target === current) return;
    if (!isControlled) setInternalPage(target);
    onPageChange?.(target);
  };

  const base = `
    inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full
    border font-heading font-medium transition-all duration-180
    disabled:pointer-events-none disabled:opacity-40
    ${sizeStyles[size]}
  `;
  const idle =
    "border-[var(--glass-border-strong)] bg-[var(--glass-bg)] text-[var(--color-text-secondary)] hover:-translate-y-0.5 hover:bg-[var(--color-bg-elevated)] hover:text-[var(--color-text-primary)]";
  const active =
    "border-[var(--color-primary-solid)] bg-[var(--color-primary-solid)] text-[var(--color-on-primary)] shadow-[var(--shadow-glow-primary)]";

  const chevron = (direction: "previous" | "next") => {
    const Icon = direction === "previous" ? ChevronLeftIcon : ChevronRightIcon;
    return <Icon className={`${iconStyles[size]} rtl:-scale-x-100`} />;
  };

  const doubleChevron = (direction: "first" | "last") => (
    <svg
      className={`${iconStyles[size]} rtl:-scale-x-100`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d={
          direction === "first"
            ? "M18 17l-5-5 5-5M11 17l-5-5 5-5"
            : "M6 7l5 5-5 5M13 7l5 5-5 5"
        }
      />
    </svg>
  );

  // ============================================
  // LOAD MORE
  // ============================================
  if (variant === "loadMore") {
    const hasMore = current < total;

    return (
      <div className={`flex flex-col items-center gap-3 ${className}`}>
        {hasMore && (
          <Button
            variant="glass"
            glow="primary"
            size={size}
            loading={loading}
            disabled={disabled}
            onClick={() => {
              onPageChange?.(current + 1);
              if (!isControlled) setInternalPage(current + 1);
              onLoadMore?.();
            }}
          >
            {loading ? t("pagination.loading") : t("pagination.loadMore")}
          </Button>
        )}
        {itemsLoaded !== undefined && itemsTotal !== undefined && (
          <div className="flex w-48 flex-col items-center gap-1.5">
            <Progress
              value={itemsLoaded}
              max={Math.max(1, itemsTotal)}
              size="sm"
              color="gradient"
            />
            <p className="text-xs text-[var(--color-text-tertiary)]" dir="auto">
              {t("pagination.showing", {
                loaded: format(itemsLoaded),
                total: format(itemsTotal),
              })}
            </p>
          </div>
        )}
      </div>
    );
  }

  // ============================================
  // SIMPLE
  // ============================================
  if (variant === "simple") {
    return (
      <nav
        aria-label={t("pagination.label")}
        className={`flex items-center justify-center gap-4 ${className}`}
      >
        <button
          type="button"
          className={`${base} ${idle}`}
          disabled={disabled || current <= 1}
          onClick={() => goTo(current - 1)}
        >
          {chevron("previous")}
          <span>{t("pagination.previous")}</span>
        </button>
        <span
          className="text-sm text-[var(--color-text-secondary)]"
          aria-live="polite"
          dir="auto"
        >
          {t("pagination.pageOf", {
            page: format(current),
            total: format(total),
          })}
        </span>
        <button
          type="button"
          className={`${base} ${idle}`}
          disabled={disabled || current >= total}
          onClick={() => goTo(current + 1)}
        >
          <span>{t("pagination.next")}</span>
          {chevron("next")}
        </button>
      </nav>
    );
  }

  // ============================================
  // NUMBERED
  // ============================================
  const items = buildItems(current, total, siblingCount, boundaryCount);

  return (
    <nav
      aria-label={t("pagination.label")}
      className={`flex flex-wrap items-center justify-center gap-1.5 ${className}`}
    >
      {showEdges && (
        <button
          type="button"
          className={`${base} ${idle}`}
          aria-label={t("pagination.first")}
          disabled={disabled || current <= 1}
          onClick={() => goTo(1)}
        >
          {doubleChevron("first")}
        </button>
      )}
      <button
        type="button"
        className={`${base} ${idle}`}
        aria-label={t("pagination.previous")}
        disabled={disabled || current <= 1}
        onClick={() => goTo(current - 1)}
      >
        {chevron("previous")}
      </button>

      {items.map((item) =>
        typeof item === "number" ? (
          <button
            key={item}
            type="button"
            className={`${base} ${item === current ? active : idle}`}
            aria-label={t("pagination.page", { page: format(item) })}
            aria-current={item === current ? "page" : undefined}
            disabled={disabled}
            onClick={() => goTo(item)}
          >
            {format(item)}
          </button>
        ) : (
          <span
            key={item}
            aria-hidden="true"
            className={`inline-flex items-center justify-center text-[var(--color-text-tertiary)] ${sizeStyles[size].split(" ")[0]} min-w-6`}
          >
            …
          </span>
        ),
      )}

      <button
        type="button"
        className={`${base} ${idle}`}
        aria-label={t("pagination.next")}
        disabled={disabled || current >= total}
        onClick={() => goTo(current + 1)}
      >
        {chevron("next")}
      </button>
      {showEdges && (
        <button
          type="button"
          className={`${base} ${idle}`}
          aria-label={t("pagination.last")}
          disabled={disabled || current >= total}
          onClick={() => goTo(total)}
        >
          {doubleChevron("last")}
        </button>
      )}
    </nav>
  );
};

Pagination.displayName = "Pagination";
export default Pagination;
