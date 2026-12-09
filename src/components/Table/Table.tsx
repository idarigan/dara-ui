import React, { useMemo, useState } from "react";
import { ChevronDownIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export type SortDirection = "asc" | "desc";

export interface TableSort {
  /**
   * Column key
   */
  key: string;
  /**
   * Sort direction
   */
  direction: SortDirection;
}

export interface TableColumn<T> {
  /**
   * Column key, also the row field read when no render function is given
   */
  key: string;
  /**
   * Header content
   */
  header: React.ReactNode;
  /**
   * Custom cell renderer
   */
  render?: (row: T, index: number) => React.ReactNode;
  /**
   * Cell alignment
   * @default "start"
   */
  align?: "start" | "center" | "end";
  /**
   * Allow sorting by this column
   * @default false
   */
  sortable?: boolean;
  /**
   * Value used for sorting, defaults to the row field
   */
  sortValue?: (row: T) => string | number;
  /**
   * Column width
   */
  width?: string | number;
  /**
   * Use tabular numbers
   * @default false
   */
  numeric?: boolean;
}

export interface TableProps<T> extends Omit<
  React.TableHTMLAttributes<HTMLTableElement>,
  "children"
> {
  /**
   * Column definitions, used together with data
   */
  columns?: TableColumn<T>[];
  /**
   * Row data
   */
  data?: T[];
  /**
   * Unique key of a row
   */
  rowKey?: (row: T, index: number) => string;
  /**
   * Caption above the table
   */
  caption?: React.ReactNode;
  /**
   * Alternate row backgrounds
   * @default false
   */
  striped?: boolean;
  /**
   * Highlight the row under the pointer
   * @default true
   */
  hoverable?: boolean;
  /**
   * Smaller cell padding
   * @default false
   */
  dense?: boolean;
  /**
   * Keep the header visible while the body scrolls
   * @default false
   */
  stickyHeader?: boolean;
  /**
   * Maximum height before the body scrolls
   */
  maxHeight?: number | string;
  /**
   * Text shown when there are no rows
   */
  emptyText?: React.ReactNode;
  /**
   * Current sort (controlled)
   */
  sort?: TableSort | null;
  /**
   * Initial sort (uncontrolled)
   */
  defaultSort?: TableSort | null;
  /**
   * Callback when the sort changes
   */
  onSortChange?: (sort: TableSort | null) => void;
  /**
   * Plain table markup, for example markdown output, styled like the data table
   */
  children?: React.ReactNode;
}

// ============================================
// STYLES
// ============================================

const styles = `
.dara-table-wrap {
  overflow: auto;
  border: 1px solid var(--glass-border-strong);
  border-radius: var(--radius-md);
  background: var(--glass-bg);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}

.dara-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 0.9rem;
  color: var(--color-text-secondary);
}

.dara-table caption {
  padding: 0.75rem 1rem;
  text-align: start;
  font-family: var(--font-family-heading);
  font-weight: 600;
  color: var(--color-text-primary);
}

.dara-table th {
  padding: 0.7rem 1rem;
  text-align: start;
  font-family: var(--font-family-heading);
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  white-space: nowrap;
  color: var(--color-text-primary);
  background: color-mix(in srgb, var(--color-bg-elevated) 75%, transparent);
  border-block-end: 1px solid var(--color-border-primary);
}

.dara-table td {
  padding: 0.7rem 1rem;
  border-block-end: 1px solid var(--color-border-secondary);
}

.dara-table tbody tr:last-child td {
  border-block-end: 0;
}

.dara-table--dense th,
.dara-table--dense td {
  padding: 0.4rem 0.75rem;
}

.dara-table--striped tbody tr:nth-child(even) td {
  background: color-mix(in srgb, var(--color-bg-tertiary) 35%, transparent);
}

.dara-table--hover tbody tr:hover td {
  background: color-mix(in srgb, var(--color-primary) 8%, transparent);
}

.dara-table--sticky th {
  position: sticky;
  top: 0;
  z-index: 1;
}

.dara-table [data-align="center"] {
  text-align: center;
}

.dara-table [data-align="end"] {
  text-align: end;
}

.dara-table [data-numeric="true"] {
  font-variant-numeric: tabular-nums;
}

.dara-table__sort {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0;
  font: inherit;
  letter-spacing: inherit;
  color: inherit;
  background: none;
  border: 0;
  cursor: pointer;
}

.dara-table__sort:hover {
  color: var(--color-primary);
}

.dara-table__sort:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 3px;
  border-radius: var(--radius-sm);
}

.dara-table__empty {
  padding: 2rem 1rem;
  text-align: center;
  color: var(--color-text-tertiary);
}
`;

const compare = (a: unknown, b: unknown, locale: string) => {
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a ?? "").localeCompare(String(b ?? ""), locale, {
    numeric: true,
    sensitivity: "base",
  });
};

/**
 * Dara UI Table - Glass table with sorting for data or styled plain markup
 *
 * Features:
 * - Column and data props with custom cell renderers, or plain table children for markdown output
 * - Sortable columns with aria-sort, numeric and locale aware comparison
 * - Striped rows, hover highlight, dense padding and a sticky header
 * - Scrolls inside its own container and caps the height when asked
 * - Logical alignment, so it mirrors in RTL
 * - Empty state row and controlled or uncontrolled sort
 */
export function Table<T>({
  columns = [],
  data = [],
  rowKey,
  caption,
  striped = false,
  hoverable = true,
  dense = false,
  stickyHeader = false,
  maxHeight,
  emptyText,
  sort: controlledSort,
  defaultSort = null,
  onSortChange,
  className = "",
  children,
  ...props
}: TableProps<T>) {
  const { t, language } = useI18n();
  const isControlled = controlledSort !== undefined;
  const [internalSort, setInternalSort] = useState<TableSort | null>(
    defaultSort,
  );
  const sort = isControlled ? controlledSort : internalSort;

  const rows = useMemo(() => {
    if (!sort) return data;
    const column = columns.find((c) => c.key === sort.key);
    if (!column) return data;

    const read = (row: T) =>
      column.sortValue
        ? column.sortValue(row)
        : (row as Record<string, unknown>)[column.key];

    return [...data].sort((a, b) => {
      const result = compare(read(a), read(b), language);
      return sort.direction === "asc" ? result : -result;
    });
  }, [data, columns, sort, language]);

  const changeSort = (key: string) => {
    let next: TableSort | null;

    if (!sort || sort.key !== key) next = { key, direction: "asc" };
    else if (sort.direction === "asc") next = { key, direction: "desc" };
    else next = null;

    if (!isControlled) setInternalSort(next);
    onSortChange?.(next);
  };

  const classes = [
    "dara-table",
    striped ? "dara-table--striped" : "",
    hoverable ? "dara-table--hover" : "",
    dense ? "dara-table--dense" : "",
    stickyHeader ? "dara-table--sticky" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="dara-table-wrap" style={{ maxHeight }}>
      <style>{styles}</style>
      <table className={classes} {...props}>
        {caption && <caption>{caption}</caption>}
        {children ?? (
          <>
            <thead>
              <tr>
                {columns.map((column) => {
                  const active = sort?.key === column.key ? sort : null;

                  return (
                    <th
                      key={column.key}
                      scope="col"
                      data-align={column.align}
                      aria-sort={
                        column.sortable
                          ? active
                            ? active.direction === "asc"
                              ? "ascending"
                              : "descending"
                            : "none"
                          : undefined
                      }
                      style={{ width: column.width }}
                    >
                      {column.sortable ? (
                        <button
                          type="button"
                          className="dara-table__sort"
                          onClick={() => changeSort(column.key)}
                          title={
                            active?.direction === "asc"
                              ? t("table.sortDescending")
                              : t("table.sortAscending")
                          }
                        >
                          {column.header}
                          <ChevronDownIcon
                            className={`h-3.5 w-3.5 transition-transform duration-180 ${active ? "text-[var(--color-primary)]" : "opacity-40"} ${active?.direction === "asc" ? "rotate-180" : ""}`}
                          />
                        </button>
                      ) : (
                        column.header
                      )}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={Math.max(1, columns.length)}
                    className="dara-table__empty"
                  >
                    {emptyText ?? t("table.empty")}
                  </td>
                </tr>
              ) : (
                rows.map((row, index) => (
                  <tr key={rowKey ? rowKey(row, index) : index}>
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        data-align={column.align}
                        data-numeric={column.numeric || undefined}
                      >
                        {column.render
                          ? column.render(row, index)
                          : (((row as Record<string, unknown>)[
                              column.key
                            ] as React.ReactNode) ?? "")}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </>
        )}
      </table>
    </div>
  );
}

export default Table;
