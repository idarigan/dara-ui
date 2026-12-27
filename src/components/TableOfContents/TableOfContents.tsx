import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export interface TocItem {
  /**
   * Heading id
   */
  id: string;
  /**
   * Heading text
   */
  label: string;
  /**
   * Heading level, 2 for h2
   */
  level: number;
}

export interface TableOfContentsProps {
  /**
   * Element that holds the headings, as a ref or a CSS selector
   * @default "article"
   */
  target?: React.RefObject<HTMLElement | null> | string;
  /**
   * Heading levels to include
   * @default [2, 3]
   */
  levels?: number[];
  /**
   * Fixed items, skips scanning the target
   */
  items?: TocItem[];
  /**
   * Title above the list, pass false to hide it
   */
  title?: React.ReactNode;
  /**
   * Distance from the viewport top where a heading counts as reached
   * @default 120
   */
  offset?: number;
  /**
   * Stick to the viewport while scrolling
   * @default true
   */
  sticky?: boolean;
  /**
   * Distance from the viewport top when sticky, in pixels
   * @default 112
   */
  top?: number;
  /**
   * Callback with the id of the active heading
   */
  onActiveChange?: (id: string) => void;
  /**
   * Additional className
   */
  className?: string;
}

// ============================================
// HELPERS
// ============================================

const slugify = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");

const resolveRoot = (
  target: TableOfContentsProps["target"],
): HTMLElement | null => {
  if (!target) return document.querySelector<HTMLElement>("article");
  if (typeof target === "string") {
    return document.querySelector<HTMLElement>(target);
  }
  return target.current;
};

const sameItems = (a: TocItem[], b: TocItem[]) =>
  a.length === b.length &&
  a.every(
    (item, i) =>
      item.id === b[i].id &&
      item.label === b[i].label &&
      item.level === b[i].level,
  );

/**
 * Dara UI TableOfContents - Sticky list of article headings with scroll-spy
 *
 * Features:
 * - Builds the list from the headings of an article, or takes fixed items
 * - Gives an id to headings that have none, unicode safe for Persian
 * - Rescans when the article content changes
 * - Highlights the heading being read, with a marker that glides between links
 * - Smooth scroll with an offset for the sticky navbar and a respect for reduced motion
 * - Indents deeper levels with logical padding, so it mirrors in RTL
 * - Sticky positioning with a configurable top
 */
export const TableOfContents: React.FC<TableOfContentsProps> = ({
  target,
  levels = [2, 3],
  items: fixedItems,
  title,
  offset = 120,
  sticky = true,
  top = 112,
  onActiveChange,
  className = "",
}) => {
  const { t } = useI18n();
  const [scanned, setScanned] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState("");
  const [marker, setMarker] = useState({ top: 0, height: 0, visible: false });
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const activeRef = useRef("");
  const callbackRef = useRef(onActiveChange);
  callbackRef.current = onActiveChange;

  const items = fixedItems ?? scanned;
  const levelsKey = levels.join(",");
  const minLevel = items.length ? Math.min(...items.map((i) => i.level)) : 2;

  // ============================================
  // SCAN
  // ============================================
  const scan = useCallback(() => {
    const root = resolveRoot(target);
    if (!root) return;

    const selector = levelsKey
      .split(",")
      .map((level) => `h${level}`)
      .join(",");
    const used = new Set<string>();
    const found: TocItem[] = [];

    root.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      const label = (el.textContent || "").trim();
      if (!label) return;

      let id = el.id;
      if (!id) {
        const base = slugify(label) || "section";
        id = base;
        let count = 2;
        while (used.has(id) || document.getElementById(id)) {
          id = `${base}-${count++}`;
        }
        el.id = id;
      }

      used.add(id);
      found.push({ id, label, level: Number(el.tagName.slice(1)) });
    });

    setScanned((prev) => (sameItems(prev, found) ? prev : found));
  }, [target, levelsKey]);

  useEffect(() => {
    if (fixedItems) return;

    scan();
    const root = resolveRoot(target);
    if (!root) return;

    let raf = 0;
    const observer = new MutationObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(scan);
    });
    observer.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [fixedItems, scan, target]);

  // ============================================
  // SPY
  // ============================================
  useEffect(() => {
    if (items.length === 0) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      let current = items[0].id;

      for (const item of items) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset + 1) current = item.id;
        else break;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) current = items[items.length - 1].id;

      if (activeRef.current !== current) {
        activeRef.current = current;
        setActiveId(current);
        callbackRef.current?.(current);
      }
    };

    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [items, offset]);

  useLayoutEffect(() => {
    const link = linkRefs.current[activeId];

    if (!link) {
      setMarker((current) =>
        current.visible ? { ...current, visible: false } : current,
      );
      return;
    }

    setMarker({
      top: link.offsetTop,
      height: link.offsetHeight,
      visible: true,
    });
  }, [activeId, items]);

  const handleClick = (event: React.MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    event.preventDefault();
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const position =
      el.getBoundingClientRect().top + window.scrollY - offset + 1;

    window.scrollTo({ top: position, behavior: reduce ? "auto" : "smooth" });
    window.history.replaceState(null, "", `#${id}`);
  };

  if (items.length === 0) return null;

  return (
    <nav
      aria-label={typeof title === "string" ? title : t("toc.title")}
      className={`${sticky ? "sticky" : ""} ${className}`}
      style={
        sticky
          ? { top: `calc(${top}px + var(--dara-banner-offset, 0px))` }
          : undefined
      }
    >
      {title !== false && (
        <p
          className="mb-3 font-heading text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]"
          dir="auto"
        >
          {title ?? t("toc.title")}
        </p>
      )}

      <div className="relative">
        <span
          aria-hidden="true"
          className="absolute inset-y-0 start-0 w-px bg-[var(--color-border-primary)]"
        />
        <span
          aria-hidden="true"
          className="absolute start-0 w-0.5 rounded-full bg-[var(--color-primary)] shadow-[var(--shadow-glow-primary)]"
          style={{
            top: marker.top,
            height: marker.height,
            opacity: marker.visible ? 1 : 0,
            transition:
              "top 260ms cubic-bezier(0.2, 0.8, 0.2, 1), height 200ms ease, opacity 160ms ease",
          }}
        />

        <ul className="m-0 list-none p-0">
          {items.map((item) => {
            const isActive = item.id === activeId;

            return (
              <li key={item.id}>
                <a
                  ref={(node) => {
                    linkRefs.current[item.id] = node;
                  }}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(event) => handleClick(event, item.id)}
                  className={`
                    block py-1.5 pe-2 text-sm leading-snug transition-colors duration-180
                    ${
                      isActive
                        ? "font-medium !text-[var(--color-primary)]"
                        : "!text-[var(--color-text-tertiary)] hover:!text-[var(--color-text-primary)]"
                    }
                  `}
                  style={{
                    paddingInlineStart: 16 + (item.level - minLevel) * 14,
                  }}
                  dir="auto"
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

TableOfContents.displayName = "TableOfContents";
export default TableOfContents;
