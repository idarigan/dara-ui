import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { SearchIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";
import { Modal } from "../Modal/Modal";
import { IconButton } from "../IconButton/IconButton";

export interface SearchItem {
  /**
   * Unique id
   */
  id: string;
  /**
   * Title shown in the list and matched by the search
   */
  title: string;
  /**
   * Short description, also matched
   */
  description?: string;
  /**
   * Link opened when the item is chosen
   */
  href?: string;
  /**
   * Group heading in the results
   */
  category?: string;
  /**
   * Icon before the title
   */
  icon?: React.ReactNode;
  /**
   * Extra words that match the item
   */
  keywords?: string[];
  /**
   * Callback when the item is chosen
   */
  onSelect?: () => void;
}

export interface SearchDialogProps {
  /**
   * Whether the dialog is open (controlled)
   */
  open?: boolean;
  /**
   * Initial open state (uncontrolled)
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * Callback when the open state changes
   */
  onOpenChange?: (open: boolean) => void;
  /**
   * Items searched locally
   */
  items?: SearchItem[];
  /**
   * Live search function, replaces the local search
   */
  onSearch?: (query: string) => Promise<SearchItem[]> | SearchItem[];
  /**
   * Items shown while the query is empty
   */
  recent?: SearchItem[];
  /**
   * Input placeholder
   */
  placeholder?: string;
  /**
   * Open and close with Ctrl+K or Cmd+K
   * @default true
   */
  shortcut?: boolean;
  /**
   * Maximum number of results
   * @default 8
   */
  maxResults?: number;
  /**
   * Delay before a live search starts in ms
   * @default 180
   */
  debounce?: number;
  /**
   * Callback when an item is chosen
   */
  onSelect?: (item: SearchItem) => void;
  /**
   * Called with the link of a chosen item, defaults to a normal page navigation
   */
  navigate?: (href: string) => void;
}

export interface SearchTriggerProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  /**
   * Icon-only round button
   * @default false
   */
  compact?: boolean;
  /**
   * Text of the button
   */
  label?: string;
  /**
   * Show the keyboard shortcut hint
   * @default true
   */
  showShortcut?: boolean;
}

// ============================================
// HELPERS
// ============================================

const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const score = (item: SearchItem, tokens: string[]) => {
  const title = item.title.toLowerCase();
  const description = (item.description ?? "").toLowerCase();
  const keywords = (item.keywords ?? []).join(" ").toLowerCase();
  let total = 0;

  for (const token of tokens) {
    if (title.startsWith(token)) total += 6;
    else if (title.includes(token)) total += 4;
    else if (keywords.includes(token)) total += 3;
    else if (description.includes(token)) total += 2;
    else return 0;
  }

  return total;
};

const searchLocal = (items: SearchItem[], query: string) => {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  return items
    .map((item) => ({ item, value: score(item, tokens) }))
    .filter((entry) => entry.value > 0)
    .sort((a, b) => b.value - a.value)
    .map((entry) => entry.item);
};

const highlight = (text: string, query: string): React.ReactNode => {
  const tokens = query.split(/\s+/).filter(Boolean).map(escapeRegex);
  if (tokens.length === 0) return text;

  const parts = text.split(new RegExp(`(${tokens.join("|")})`, "gi"));
  const matcher = new RegExp(`^(?:${tokens.join("|")})$`, "i");

  return parts.map((part, index) =>
    matcher.test(part) ? (
      <mark
        key={index}
        className="bg-transparent font-semibold text-[var(--color-primary)]"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  );
};

const groupItems = (items: SearchItem[]) => {
  const groups = new Map<string, SearchItem[]>();

  items.forEach((item) => {
    const key = item.category ?? "";
    groups.set(key, [...(groups.get(key) ?? []), item]);
  });

  return Array.from(groups.entries());
};

const isMac = () =>
  typeof navigator !== "undefined" &&
  /mac|iphone|ipad/i.test(navigator.platform);

const kbd =
  "inline-flex min-w-5 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-primary)] bg-[var(--color-bg-tertiary)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--color-text-secondary)]";

// ============================================
// TRIGGER
// ============================================

/**
 * SearchTrigger - Button that shows the search shortcut, opens a SearchDialog
 */
export const SearchTrigger = React.forwardRef<
  HTMLButtonElement,
  SearchTriggerProps
>(
  (
    {
      compact = false,
      label,
      showShortcut = true,
      className = "",
      color: _color,
      ...props
    },
    ref,
  ) => {
    const { t } = useI18n();
    const text = label ?? t("search.shortcutLabel");

    if (compact) {
      return (
        <IconButton
          ref={ref}
          icon={<SearchIcon />}
          label={text}
          size="md"
          className={`glass glass-control ${className}`}
          {...props}
        />
      );
    }

    return (
      <button
        ref={ref}
        type="button"
        aria-label={text}
        className={`glass inline-flex h-10 cursor-pointer items-center gap-2.5 !rounded-full px-4 text-sm text-[var(--color-text-secondary)] transition-colors duration-180 hover:text-[var(--color-text-primary)] ${className}`}
        {...props}
      >
        <SearchIcon className="h-4 w-4 flex-shrink-0" />
        <span className="truncate" dir="auto">
          {text}
        </span>
        {showShortcut && (
          <span
            className="ms-3 hidden items-center gap-1 sm:inline-flex"
            dir="ltr"
          >
            <kbd className={kbd}>{isMac() ? "⌘" : "Ctrl"}</kbd>
            <kbd className={kbd}>K</kbd>
          </span>
        )}
      </button>
    );
  },
);

SearchTrigger.displayName = "SearchTrigger";

// ============================================
// DIALOG
// ============================================

/**
 * Dara UI SearchDialog - Ctrl+K command palette with live results
 *
 * Features:
 * - Built on Modal, opens near the top with focus handling and Escape to close
 * - Ctrl+K or Cmd+K toggles it from anywhere
 * - Local search that ranks title, keyword and description matches, or a debounced async search with stale response protection
 * - Grouped results with highlighted matches, recent items while the query is empty
 * - Arrow keys, Enter and mouse selection, active result scrolled into view
 * - Combobox and listbox semantics for screen readers
 * - Loading, empty and no results states, keyboard hint footer
 */
export const SearchDialog: React.FC<SearchDialogProps> = ({
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  items = [],
  onSearch,
  recent,
  placeholder,
  shortcut = true,
  maxResults = 8,
  debounce = 180,
  onSelect,
  navigate,
}) => {
  const { t } = useI18n();
  const isControlled = controlledOpen !== undefined;
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const open = isControlled ? controlledOpen : internalOpen;
  const [query, setQuery] = useState("");
  const [remote, setRemote] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const requestId = useRef(0);
  const openRef = useRef(open);
  openRef.current = open;

  const setOpen = useCallback(
    (next: boolean) => {
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const trimmed = query.trim();
  const idle = trimmed === "";

  // ============================================
  // RESULTS
  // ============================================
  const results = useMemo(() => {
    if (idle) return (recent ?? items).slice(0, maxResults);
    if (onSearch) return remote.slice(0, maxResults);
    return searchLocal(items, trimmed).slice(0, maxResults);
  }, [idle, recent, items, maxResults, onSearch, remote, trimmed]);

  const groups = useMemo(() => groupItems(results), [results]);
  const flat = useMemo(() => groups.flatMap(([, list]) => list), [groups]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setRemote([]);
    setActiveIndex(0);

    const timer = setTimeout(() => inputRef.current?.focus(), 100);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!onSearch || idle) {
      requestId.current += 1;
      setLoading(false);
      return;
    }

    const id = ++requestId.current;
    setLoading(true);

    const timer = setTimeout(async () => {
      try {
        const found = await onSearch(trimmed);
        if (id === requestId.current) setRemote(found);
      } catch {
        if (id === requestId.current) setRemote([]);
      } finally {
        if (id === requestId.current) setLoading(false);
      }
    }, debounce);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trimmed, onSearch, debounce]);

  useEffect(() => {
    setActiveIndex(0);
  }, [trimmed]);

  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, flat]);

  // ============================================
  // SHORTCUT
  // ============================================
  useEffect(() => {
    if (!shortcut) return;

    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(!openRef.current);
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [shortcut, setOpen]);

  // ============================================
  // ACTIONS
  // ============================================
  const choose = (item: SearchItem) => {
    item.onSelect?.();
    onSelect?.(item);
    setOpen(false);

    if (item.href) {
      if (navigate) navigate(item.href);
      else window.location.assign(item.href);
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (flat.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => (index + 1) % flat.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => (index - 1 + flat.length) % flat.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      choose(flat[activeIndex]);
    }
  };

  const listboxId = "dara-search-results";
  const status = loading
    ? t("search.searching")
    : idle
      ? null
      : flat.length === 0
        ? t("search.noResults", { query: trimmed })
        : null;

  let index = -1;

  return (
    <Modal
      isOpen={open}
      onClose={() => setOpen(false)}
      bare
      size="lg"
      placement="top"
      showClose={false}
      ariaLabel={t("search.title")}
    >
      {/* Input */}
      <div className="flex items-center gap-3 border-b border-[var(--color-border-secondary)] px-4">
        <SearchIcon className="h-5 w-5 flex-shrink-0 text-[var(--color-text-tertiary)]" />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded={flat.length > 0}
          aria-controls={listboxId}
          aria-activedescendant={
            flat.length > 0 ? `${listboxId}-${activeIndex}` : undefined
          }
          aria-autocomplete="list"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder ?? t("search.placeholder")}
          className="h-14 w-full border-0 bg-transparent font-sans text-base text-[var(--color-text-primary)] outline-none placeholder:text-[var(--color-text-tertiary)]"
          dir="auto"
        />
        {loading && (
          <span
            aria-hidden="true"
            className="h-4 w-4 flex-shrink-0 animate-spin rounded-full border-2 border-[var(--color-primary)] border-t-transparent"
          />
        )}
        {query && (
          <button
            type="button"
            aria-label={t("search.clear")}
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="flex h-6 w-6 flex-shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--color-text-tertiary)] transition-colors duration-180 hover:text-[var(--color-text-primary)]"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
        <kbd className={`${kbd} hidden sm:inline-flex`}>Esc</kbd>
      </div>

      {/* Results */}
      <div
        ref={listRef}
        id={listboxId}
        role="listbox"
        aria-label={t("search.title")}
        className="max-h-[50vh] overflow-y-auto overscroll-contain p-2"
      >
        {status && (
          <p
            className="px-3 py-8 text-center text-sm text-[var(--color-text-tertiary)]"
            role="status"
            dir="auto"
          >
            {status}
          </p>
        )}

        {!status && idle && flat.length === 0 && (
          <p
            className="px-3 py-8 text-center text-sm text-[var(--color-text-tertiary)]"
            dir="auto"
          >
            {t("search.typeToSearch")}
          </p>
        )}

        {!status &&
          groups.map(([category, list]) => (
            <div key={category || "all"} className="mb-1">
              {(category || idle) && (
                <p
                  className="px-3 pb-1 pt-2 font-heading text-[10px] uppercase tracking-wider text-[var(--color-text-tertiary)]"
                  dir="auto"
                >
                  {category ||
                    (recent ? t("search.recent") : t("search.suggested"))}
                </p>
              )}
              {list.map((item) => {
                index += 1;
                const current = index;
                const active = current === activeIndex;

                return (
                  <div
                    key={item.id}
                    id={`${listboxId}-${current}`}
                    data-index={current}
                    role="option"
                    aria-selected={active}
                    onClick={() => choose(item)}
                    onMouseEnter={() => setActiveIndex(current)}
                    className={`flex cursor-pointer items-center gap-3 rounded-[var(--radius-md)] px-3 py-2.5 transition-colors duration-100 ${
                      active
                        ? "border border-[var(--glass-border-strong)] bg-[var(--glass-bg)] text-[var(--color-text-primary)]"
                        : "border border-transparent text-[var(--color-text-secondary)]"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-[var(--radius-sm)] ${
                        active
                          ? "bg-[var(--color-primary-light)] text-[var(--color-primary)]"
                          : "bg-[var(--color-bg-tertiary)] text-[var(--color-text-tertiary)]"
                      } [&>svg]:h-4 [&>svg]:w-4`}
                      aria-hidden="true"
                    >
                      {item.icon ?? <SearchIcon />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className="block truncate text-sm font-medium"
                        dir="auto"
                      >
                        {highlight(item.title, trimmed)}
                      </span>
                      {item.description && (
                        <span
                          className="block truncate text-xs text-[var(--color-text-tertiary)]"
                          dir="auto"
                        >
                          {highlight(item.description, trimmed)}
                        </span>
                      )}
                    </span>
                    {active && (
                      <kbd className={`${kbd} hidden sm:inline-flex`}>↵</kbd>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
      </div>

      {/* Footer */}
      <div
        className="hidden items-center gap-4 border-t border-[var(--color-border-secondary)] px-4 py-2.5 text-xs text-[var(--color-text-tertiary)] sm:flex"
        aria-hidden="true"
      >
        <span className="flex items-center gap-1.5">
          <kbd className={kbd}>↑</kbd>
          <kbd className={kbd}>↓</kbd>
          {t("search.navigate")}
        </span>
        <span className="flex items-center gap-1.5">
          <kbd className={kbd}>↵</kbd>
          {t("search.select")}
        </span>
        <span className="flex items-center gap-1.5">
          <kbd className={kbd}>Esc</kbd>
          {t("search.close")}
        </span>
      </div>
    </Modal>
  );
};

SearchDialog.displayName = "SearchDialog";
export default SearchDialog;
