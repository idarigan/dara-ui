import React, { useState } from "react";
import { ChevronRightIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export interface BreadcrumbItem {
  /**
   * Item label
   */
  label: React.ReactNode;
  /**
   * Item link, items without one render as text
   */
  href?: string;
  /**
   * Icon before the label
   */
  icon?: React.ReactNode;
}

export interface BreadcrumbsProps {
  /**
   * Path items, the last one is the current page
   */
  items: BreadcrumbItem[];
  /**
   * Separator between items, defaults to a chevron that flips in RTL
   */
  separator?: React.ReactNode;
  /**
   * Collapse the middle when there are more items than this, 0 shows everything
   * @default 0
   */
  maxItems?: number;
  /**
   * Visual style
   * @default "plain"
   */
  variant?: "plain" | "glass";
  /**
   * Text size
   * @default "md"
   */
  size?: "sm" | "md";
  /**
   * Additional className
   */
  className?: string;
}

/**
 * Dara UI Breadcrumbs - Path of the current page
 *
 * Features:
 * - Links, plain text items and optional icons
 * - Current page marked for screen readers
 * - Collapses long paths and expands on click
 * - Plain or glass pill style
 * - Separator flips in RTL, custom separators supported
 */
export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  separator,
  maxItems = 0,
  variant = "plain",
  size = "md",
  className = "",
}) => {
  const { t } = useI18n();
  const [expanded, setExpanded] = useState(false);

  const collapse = !expanded && maxItems > 0 && items.length > maxItems;
  const tailCount = Math.max(1, maxItems - 1);
  const visible: (BreadcrumbItem | "collapsed")[] = collapse
    ? [items[0], "collapsed", ...items.slice(items.length - tailCount)]
    : items;

  const divider = separator ?? (
    <ChevronRightIcon className="h-3.5 w-3.5 rtl:-scale-x-100" />
  );

  const linkClass = `
    inline-flex items-center gap-1.5 rounded-full px-2 py-0.5
    !text-[var(--color-text-secondary)] transition-colors duration-180
    hover:bg-[var(--color-bg-elevated)]/40 hover:!text-[var(--color-primary)]
  `;

  return (
    <nav
      aria-label={t("breadcrumbs.label")}
      className={`
        ${variant === "glass" ? "glass inline-block !rounded-full px-4 py-2" : ""}
        ${size === "sm" ? "text-xs" : "text-sm"}
        ${className}
      `}
    >
      <ol className="m-0 flex flex-wrap items-center gap-1 p-0">
        {visible.map((item, index) => {
          const isLast = index === visible.length - 1;

          return (
            <li key={index} className="flex items-center gap-1">
              {item === "collapsed" ? (
                <button
                  type="button"
                  aria-label={t("breadcrumbs.expand")}
                  onClick={() => setExpanded(true)}
                  className={`${linkClass} cursor-pointer`}
                >
                  …
                </button>
              ) : isLast ? (
                <span
                  aria-current="page"
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 font-medium text-[var(--color-text-primary)]"
                  dir="auto"
                >
                  {item.icon}
                  {item.label}
                </span>
              ) : item.href ? (
                <a
                  href={item.href}
                  className={`${linkClass} no-underline`}
                  dir="auto"
                >
                  {item.icon}
                  {item.label}
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[var(--color-text-secondary)]"
                  dir="auto"
                >
                  {item.icon}
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="flex-shrink-0 text-[var(--color-text-tertiary)]"
                >
                  {divider}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

Breadcrumbs.displayName = "Breadcrumbs";
export default Breadcrumbs;
