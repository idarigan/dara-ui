import React, { useEffect, useRef, useState } from "react";
import { IconButton } from "../IconButton/IconButton";
import { SmileIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export interface Reaction {
  /**
   * Unique id
   */
  id: string;
  /**
   * Emoji shown on the pill
   */
  emoji: string;
  /**
   * Name used for screen readers
   */
  label?: string;
  /**
   * Number of people who reacted
   */
  count: number;
  /**
   * Whether the current user reacted
   */
  reacted?: boolean;
}

export interface ReactionOption {
  /**
   * Unique id
   */
  id: string;
  /**
   * Emoji
   */
  emoji: string;
  /**
   * Name used for screen readers
   */
  label: string;
}

export interface ReactionBarProps {
  /**
   * Reactions (controlled)
   */
  reactions?: Reaction[];
  /**
   * Initial reactions (uncontrolled)
   */
  defaultReactions?: Reaction[];
  /**
   * Callback with the whole updated list
   */
  onChange?: (reactions: Reaction[]) => void;
  /**
   * Callback when the user adds or removes a reaction
   */
  onReact?: (id: string, active: boolean) => void;
  /**
   * Emojis offered by the add button, defaults to a translated set
   */
  options?: ReactionOption[];
  /**
   * Show the add button
   * @default true
   */
  showAdd?: boolean;
  /**
   * Allow reacting with several emojis, otherwise choosing one replaces the previous
   * @default true
   */
  allowMultiple?: boolean;
  /**
   * Pill size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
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

const sizes = {
  sm: "h-7 gap-1 px-2.5 text-xs",
  md: "h-9 gap-1.5 px-3 text-sm",
  lg: "h-11 gap-2 px-4 text-base",
};

const pop = (el: HTMLElement | null) => {
  if (!el || typeof el.animate !== "function") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  el.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.35) rotate(-6deg)", offset: 0.4 },
      { transform: "scale(1)" },
    ],
    { duration: 360, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
  );
};

/**
 * Dara UI ReactionBar - Emoji reaction pills with counts and an add menu
 *
 * Features:
 * - Pills that toggle with a pop animation and an updated count
 * - Add menu with a translated emoji set or your own options
 * - Single choice mode where picking a reaction replaces the previous one
 * - Counts formatted compactly for the page language
 * - Controlled or uncontrolled list with change and react callbacks
 * - Outside click and Escape close the menu, pills expose pressed state to screen readers
 */
export const ReactionBar: React.FC<ReactionBarProps> = ({
  reactions,
  defaultReactions = [],
  onChange,
  onReact,
  options,
  showAdd = true,
  allowMultiple = true,
  size = "md",
  className = "",
}) => {
  const { t, language } = useI18n();
  const isControlled = reactions !== undefined;
  const [internal, setInternal] = useState(defaultReactions);
  const list = isControlled ? reactions : internal;
  const listRef = useRef(list);
  listRef.current = list;
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const emojiRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  const choices: ReactionOption[] = options ?? [
    { id: "like", emoji: "👍", label: t("reactions.like") },
    { id: "love", emoji: "❤️", label: t("reactions.love") },
    { id: "fire", emoji: "🔥", label: t("reactions.fire") },
    { id: "clap", emoji: "👏", label: t("reactions.clap") },
    { id: "think", emoji: "🤔", label: t("reactions.think") },
    { id: "laugh", emoji: "😂", label: t("reactions.laugh") },
  ];

  const commit = (next: Reaction[]) => {
    listRef.current = next;
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  const toggle = (id: string, option?: ReactionOption) => {
    const current = listRef.current;
    const existing = current.find((item) => item.id === id);
    const active = !existing?.reacted;
    let next = current;

    if (!allowMultiple && active) {
      next = next
        .map((item) =>
          item.reacted
            ? { ...item, reacted: false, count: Math.max(0, item.count - 1) }
            : item,
        )
        .filter((item) => item.count > 0 || item.id === id);
    }

    if (existing) {
      next = next.map((item) =>
        item.id === id
          ? {
              ...item,
              reacted: active,
              count: Math.max(0, item.count + (active ? 1 : -1)),
            }
          : item,
      );
    } else if (option) {
      next = [
        ...next,
        {
          id,
          emoji: option.emoji,
          label: option.label,
          count: 1,
          reacted: true,
        },
      ];
    }

    commit(next.filter((item) => item.count > 0 || item.reacted));
    onReact?.(id, active);

    if (active) requestAnimationFrame(() => pop(emojiRefs.current[id]));
  };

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

  const format = (value: number) =>
    new Intl.NumberFormat(localeMap[language] || language, {
      notation: "compact",
    }).format(value);

  const available = choices.filter(
    (option) => !list.some((item) => item.id === option.id),
  );

  return (
    <div
      role="group"
      aria-label={t("reactions.label")}
      className={`flex flex-wrap items-center gap-2 ${className}`}
    >
      {list.map((reaction) => {
        const name =
          reaction.label ??
          choices.find((option) => option.id === reaction.id)?.label ??
          reaction.emoji;

        return (
          <button
            key={reaction.id}
            type="button"
            aria-pressed={!!reaction.reacted}
            aria-label={`${t("reactions.react", { label: name })}, ${format(reaction.count)}`}
            onClick={() => toggle(reaction.id)}
            className={`
              inline-flex cursor-pointer select-none items-center rounded-full border
              font-medium transition-all duration-180 active:scale-95
              ${sizes[size]}
              ${
                reaction.reacted
                  ? "border-[color-mix(in_srgb,var(--color-primary)_55%,transparent)] bg-[color-mix(in_srgb,var(--color-primary)_16%,transparent)] text-[var(--color-primary)] shadow-[0_0_14px_color-mix(in_srgb,var(--color-primary)_28%,transparent)]"
                  : "border-[var(--glass-border-strong)] bg-[var(--glass-bg)] text-[var(--color-text-secondary)] hover:-translate-y-0.5 hover:bg-[var(--color-bg-elevated)]"
              }
            `}
          >
            <span
              ref={(node) => {
                emojiRefs.current[reaction.id] = node;
              }}
              aria-hidden="true"
              className="inline-block leading-none"
            >
              {reaction.emoji}
            </span>
            <span className="tabular-nums" dir="ltr">
              {format(reaction.count)}
            </span>
          </button>
        );
      })}

      {showAdd && available.length > 0 && (
        <div ref={rootRef} className="relative">
          <IconButton
            size={size}
            icon={<SmileIcon />}
            label={t("reactions.add")}
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={() => setOpen((current) => !current)}
          />
          <div
            role="menu"
            aria-hidden={!open}
            className={`glass flex items-center gap-1 p-1.5 transition-all duration-200 ${open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-1 opacity-0"}`}
            style={{
              position: "absolute",
              insetInlineStart: 0,
              bottom: "calc(100% + 8px)",
              zIndex: 50,
              borderRadius: "9999px",
              whiteSpace: "nowrap",
            }}
          >
            {available.map((option) => (
              <button
                key={option.id}
                type="button"
                role="menuitem"
                title={option.label}
                aria-label={t("reactions.react", { label: option.label })}
                onClick={() => {
                  toggle(option.id, option);
                  setOpen(false);
                }}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-lg transition-transform duration-180 hover:scale-125 hover:bg-[var(--color-bg-elevated)]"
              >
                {option.emoji}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

ReactionBar.displayName = "ReactionBar";
export default ReactionBar;
