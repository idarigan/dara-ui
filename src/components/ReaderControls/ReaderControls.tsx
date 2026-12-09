import React, { useCallback, useEffect, useRef, useState } from "react";
import { IconButton } from "../IconButton/IconButton";
import { MoonIcon, ResetIcon, SunIcon, TextSizeIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export type ReaderWidth = "narrow" | "medium" | "wide";

export interface ReaderSettings {
  /**
   * Text size step from 0 to 4
   */
  size: number;
  /**
   * Line width
   */
  width: ReaderWidth;
}

export interface ReaderControlsProps {
  /**
   * Article to control, as a ref or a CSS selector, it receives --prose-size and --prose-width
   */
  target?: React.RefObject<HTMLElement | null> | string;
  /**
   * Settings (controlled)
   */
  value?: ReaderSettings;
  /**
   * Initial settings (uncontrolled)
   */
  defaultValue?: ReaderSettings;
  /**
   * Callback when the settings change
   */
  onChange?: (settings: ReaderSettings) => void;
  /**
   * Layout
   * - inline: always visible row
   * - popover: icon button that opens a panel
   * @default "inline"
   */
  variant?: "inline" | "popover";
  /**
   * Remember the settings in localStorage
   * @default true
   */
  persist?: boolean;
  /**
   * Storage key used when persisting
   * @default "dara-ui-reader"
   */
  storageKey?: string;
  /**
   * Show the theme toggle
   * @default true
   */
  showTheme?: boolean;
  /**
   * The two themes the toggle switches between
   * @default ["nightfall", "daylight"]
   */
  themes?: [string, string];
  /**
   * Current theme, defaults to the data-theme attribute
   */
  theme?: string;
  /**
   * Called with the next theme, without it the data-theme attribute is changed directly
   */
  onThemeChange?: (theme: string) => void;
  /**
   * Additional className
   */
  className?: string;
}

// ============================================
// CONSTANTS
// ============================================

const SIZES = [0.9375, 1.0625, 1.1875, 1.3125, 1.4375];
const BASE_SIZE = 1.0625;
const WIDTHS: Record<ReaderWidth, string> = {
  narrow: "52ch",
  medium: "65ch",
  wide: "82ch",
};
const DEFAULTS: ReaderSettings = { size: 1, width: "medium" };

const localeMap: Record<string, string> = {
  en: "en-US",
  fa: "fa-IR",
  fr: "fr-FR",
};

// ============================================
// HELPERS
// ============================================

const resolveTarget = (target: ReaderControlsProps["target"]) => {
  if (!target) return null;
  if (typeof target === "string") {
    return document.querySelector<HTMLElement>(target);
  }
  return target.current;
};

const readStored = (key: string): ReaderSettings | null => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<ReaderSettings>;
    if (
      typeof parsed.size === "number" &&
      parsed.size >= 0 &&
      parsed.size < SIZES.length &&
      parsed.width &&
      parsed.width in WIDTHS
    ) {
      return { size: Math.round(parsed.size), width: parsed.width };
    }
    return null;
  } catch {
    return null;
  }
};

const writeStored = (key: string, value: ReaderSettings) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage unavailable
  }
};

const WidthGlyph = ({ level }: { level: 0 | 1 | 2 }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path
      d={
        level === 0
          ? "M9 6h6M9 12h6M9 18h6"
          : level === 1
            ? "M6 6h12M6 12h12M6 18h12"
            : "M3 6h18M3 12h18M3 18h18"
      }
    />
  </svg>
);

/**
 * Dara UI ReaderControls - Font size, line width and theme controls for an article
 *
 * Features:
 * - Five text sizes and three line widths written to the article as --prose-size and --prose-width
 * - Works with Prose, any element that reads those variables, or just the onChange callback
 * - Theme toggle between two themes, through a callback or the data-theme attribute
 * - Inline row or a popover panel with outside click and Escape to close
 * - Remembers the choice in localStorage
 * - Controlled or uncontrolled, reset button and translated labels
 */
export const ReaderControls: React.FC<ReaderControlsProps> = ({
  target,
  value,
  defaultValue = DEFAULTS,
  onChange,
  variant = "inline",
  persist = true,
  storageKey = "dara-ui-reader",
  showTheme = true,
  themes = ["nightfall", "daylight"],
  theme,
  onThemeChange,
  className = "",
}) => {
  const { t, language } = useI18n();
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState<ReaderSettings>(() =>
    persist && typeof window !== "undefined"
      ? (readStored(storageKey) ?? defaultValue)
      : defaultValue,
  );
  const settings = isControlled ? value : internal;
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const [documentTheme, setDocumentTheme] = useState(() =>
    typeof document !== "undefined"
      ? (document.documentElement.getAttribute("data-theme") ?? themes[0])
      : themes[0],
  );
  const currentTheme = theme ?? documentTheme;

  const update = useCallback(
    (next: ReaderSettings) => {
      if (!isControlled) setInternal(next);
      if (persist) writeStored(storageKey, next);
      onChange?.(next);
    },
    [isControlled, persist, storageKey, onChange],
  );

  // ============================================
  // APPLY
  // ============================================
  useEffect(() => {
    const el = resolveTarget(target);
    if (!el) return;

    el.style.setProperty("--prose-size", `${SIZES[settings.size]}rem`);
    el.style.setProperty("--prose-width", WIDTHS[settings.width]);

    return () => {
      el.style.removeProperty("--prose-size");
      el.style.removeProperty("--prose-width");
    };
  }, [target, settings]);

  useEffect(() => {
    const observer = new MutationObserver(() =>
      setDocumentTheme(
        document.documentElement.getAttribute("data-theme") ?? themes[0],
      ),
    );
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const toggleTheme = () => {
    const next = currentTheme === themes[0] ? themes[1] : themes[0];

    if (onThemeChange) onThemeChange(next);
    else document.documentElement.setAttribute("data-theme", next);
  };

  const percent = new Intl.NumberFormat(localeMap[language] || language, {
    style: "percent",
  }).format(SIZES[settings.size] / BASE_SIZE);

  const isDefault =
    settings.size === DEFAULTS.size && settings.width === DEFAULTS.width;

  // ============================================
  // CONTENT
  // ============================================
  const row = "flex flex-wrap items-center justify-between gap-3";
  const caption =
    "font-heading text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]";

  const content = (
    <div
      className={`flex flex-col gap-4 ${variant === "inline" ? "sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3" : ""}`}
    >
      <div className={row}>
        <span className={caption}>{t("reader.fontSize")}</span>
        <div className="flex items-center gap-2">
          <IconButton
            size="sm"
            label={t("reader.smaller")}
            disabled={settings.size <= 0}
            icon={<span className="text-xs font-bold">A</span>}
            onClick={() => update({ ...settings, size: settings.size - 1 })}
          />
          <span
            className="min-w-12 text-center text-xs tabular-nums text-[var(--color-text-secondary)]"
            dir="ltr"
          >
            {percent}
          </span>
          <IconButton
            size="sm"
            label={t("reader.larger")}
            disabled={settings.size >= SIZES.length - 1}
            icon={<span className="text-base font-bold">A</span>}
            onClick={() => update({ ...settings, size: settings.size + 1 })}
          />
        </div>
      </div>

      <div className={row}>
        <span className={caption}>{t("reader.width")}</span>
        <div
          className="flex items-center gap-1.5"
          role="group"
          aria-label={t("reader.width")}
        >
          {(["narrow", "medium", "wide"] as const).map((width, level) => (
            <IconButton
              key={width}
              toggle
              size="sm"
              variant="ghost"
              label={t(`reader.${width}`)}
              icon={<WidthGlyph level={level as 0 | 1 | 2} />}
              pressed={settings.width === width}
              onPressedChange={() => update({ ...settings, width })}
            />
          ))}
        </div>
      </div>

      {showTheme && (
        <div className={row}>
          <span className={caption}>{t("reader.theme")}</span>
          <IconButton
            size="sm"
            label={t("reader.toggleTheme")}
            icon={currentTheme === themes[1] ? <SunIcon /> : <MoonIcon />}
            onClick={toggleTheme}
          />
        </div>
      )}

      <div className="flex justify-end">
        <IconButton
          size="sm"
          variant="ghost"
          icon={<ResetIcon />}
          disabled={isDefault}
          onClick={() => update(DEFAULTS)}
        >
          {t("reader.reset")}
        </IconButton>
      </div>
    </div>
  );

  // ============================================
  // INLINE
  // ============================================
  if (variant === "inline") {
    return (
      <div
        role="group"
        aria-label={t("reader.title")}
        className={`glass p-4 ${className}`}
      >
        {content}
      </div>
    );
  }

  // ============================================
  // POPOVER
  // ============================================
  return (
    <div ref={rootRef} className={`relative inline-block ${className}`}>
      <IconButton
        toggle
        pressed={open}
        onPressedChange={setOpen}
        icon={<TextSizeIcon />}
        label={t("reader.open")}
        aria-expanded={open}
        aria-haspopup="dialog"
      />
      <div
        role="dialog"
        aria-label={t("reader.title")}
        aria-hidden={!open}
        className={`glass p-4 transition-all duration-200 ${open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-1 opacity-0"}`}
        style={{
          position: "absolute",
          insetInlineEnd: 0,
          top: "calc(100% + 8px)",
          zIndex: 50,
          width: "17rem",
          borderRadius: "var(--radius-md)",
        }}
      >
        <p
          className="mb-4 font-heading text-sm font-semibold text-[var(--color-text-primary)]"
          dir="auto"
        >
          {t("reader.title")}
        </p>
        {content}
      </div>
    </div>
  );
};

ReaderControls.displayName = "ReaderControls";
export default ReaderControls;
