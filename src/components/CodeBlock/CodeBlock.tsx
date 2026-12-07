import React, { useEffect, useMemo, useRef, useState } from "react";
import { useI18n } from "../LanguageChanger/LanguageChanger";
import { getLanguageLabel, splitLines, tokenize } from "./highlight";
import type { TokenType } from "./highlight";

export interface CodeBlockProps {
  /**
   * Source code to display
   */
  code: string;
  /**
   * Language used for highlighting (js, ts, jsx, tsx, json, css, html, bash, python)
   * Unknown languages render as plain text
   * @default "tsx"
   */
  language?: string;
  /**
   * File name shown in the header
   */
  filename?: string;
  /**
   * Show line numbers
   * @default true
   */
  showLineNumbers?: boolean;
  /**
   * Show the language label in the header
   * @default true
   */
  showLanguage?: boolean;
  /**
   * Show the copy button
   * @default true
   */
  copyable?: boolean;
  /**
   * Line numbers to highlight, counted from startLine
   */
  highlightLines?: number[];
  /**
   * Number of the first line
   * @default 1
   */
  startLine?: number;
  /**
   * Maximum height before the block scrolls
   */
  maxHeight?: number | string;
  /**
   * Wrap long lines instead of scrolling sideways
   * @default false
   */
  wrap?: boolean;
  /**
   * Additional className
   */
  className?: string;
}

// ============================================
// STYLES
// ============================================

const mono = "var(--font-family-mono)";

const tokenStyles: Record<TokenType, React.CSSProperties> = {
  comment: { color: "var(--color-text-tertiary)", fontStyle: "italic" },
  string: { color: "var(--color-success)" },
  number: { color: "var(--color-warning)" },
  keyword: { color: "var(--color-accent)" },
  function: { color: "var(--color-secondary)" },
  type: { color: "var(--color-primary)" },
  property: { color: "var(--color-primary)" },
  tag: { color: "var(--color-accent)" },
  attr: { color: "var(--color-warning)" },
  variable: { color: "var(--color-secondary)" },
  operator: { color: "var(--color-text-secondary)" },
  plain: {},
};

// ============================================
// HELPERS
// ============================================

const copyText = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const done = document.execCommand("copy");
      document.body.removeChild(area);
      return done;
    } catch {
      return false;
    }
  }
};

/**
 * Dara UI CodeBlock - Syntax highlighted code with copy button
 *
 * Features:
 * - Built-in highlighter for JS, TS, JSX, TSX, JSON, CSS, HTML, Bash and Python
 * - Token colors come from the theme, so every theme gets matching code colors
 * - Language label, optional file name and line numbers
 * - Copy button that falls back to execCommand when the clipboard API is blocked
 * - Highlighted lines and a custom first line number
 * - Always left-to-right, even on RTL pages
 * - Scrolls sideways or wraps long lines, optional maximum height
 * - No dependencies
 */
export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = "tsx",
  filename,
  showLineNumbers = true,
  showLanguage = true,
  copyable = true,
  highlightLines = [],
  startLine = 1,
  maxHeight,
  wrap = false,
  className = "",
}) => {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const source = useMemo(() => code.replace(/\n+$/, ""), [code]);
  const lines = useMemo(
    () => splitLines(tokenize(source, language)),
    [source, language],
  );
  const label = getLanguageLabel(language);
  const gutter = `${String(startLine + lines.length - 1).length + 1}ch`;

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const handleCopy = async () => {
    const done = await copyText(source);
    if (!done) return;

    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="group"
      aria-label={filename || label}
      dir="ltr"
      className={`code-block glass-solid relative overflow-hidden ${className}`}
      style={{
        direction: "ltr",
        textAlign: "left",
        unicodeBidi: "isolate",
        fontFamily: mono,
        backgroundColor:
          "color-mix(in srgb, var(--color-bg-primary) 55%, transparent)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border-secondary)] px-4 py-2">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex flex-shrink-0 gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-danger)] opacity-70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-warning)] opacity-70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-success)] opacity-70" />
          </span>
          {filename && (
            <span
              className="truncate text-xs text-[var(--color-text-secondary)]"
              style={{ fontFamily: mono }}
            >
              {filename}
            </span>
          )}
        </div>

        <div className="flex flex-shrink-0 items-center gap-2">
          {showLanguage && (
            <span
              className="text-[10px] uppercase tracking-wider text-[var(--color-text-tertiary)]"
              style={{ fontFamily: mono }}
            >
              {label}
            </span>
          )}
          {copyable && (
            <button
              type="button"
              onClick={handleCopy}
              aria-label={t("code.copyAria")}
              className={`
                inline-flex cursor-pointer items-center gap-1.5 rounded-full
                border border-[var(--glass-border-strong)] bg-[var(--glass-bg)]
                px-2.5 py-1 text-xs transition-colors duration-180
                hover:bg-[var(--color-bg-elevated)]
                ${copied ? "text-[var(--color-success)]" : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"}
              `}
            >
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                {copied ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                ) : (
                  <>
                    <rect x="9" y="9" width="11" height="11" rx="2" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 15V6a2 2 0 012-2h9"
                    />
                  </>
                )}
              </svg>
              <span aria-live="polite">
                {copied ? t("code.copied") : t("code.copy")}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="overflow-auto" style={{ maxHeight }}>
        <pre
          style={{
            margin: 0,
            padding: "1rem 0",
            background: "transparent",
            borderRadius: 0,
            fontFamily: mono,
            fontSize: "0.8125rem",
            lineHeight: 1.7,
            color: "var(--color-text-primary)",
            tabSize: 2,
          }}
        >
          <code
            style={{
              display: "block",
              minWidth: wrap ? undefined : "max-content",
              padding: 0,
              background: "transparent",
              borderRadius: 0,
              fontFamily: mono,
            }}
          >
            {lines.map((line, index) => {
              const number = startLine + index;
              const highlighted = highlightLines.includes(number);

              return (
                <span
                  key={index}
                  className="flex"
                  style={
                    highlighted
                      ? {
                          background:
                            "color-mix(in srgb, var(--color-primary) 12%, transparent)",
                          boxShadow: "inset 2px 0 0 var(--color-primary)",
                        }
                      : undefined
                  }
                >
                  {showLineNumbers && (
                    <span
                      aria-hidden="true"
                      className="flex-shrink-0 select-none pe-4 ps-4 text-right text-[var(--color-text-tertiary)]"
                      style={{ width: `calc(${gutter} + 2rem)` }}
                    >
                      {number}
                    </span>
                  )}
                  <span
                    className="flex-1 pe-4"
                    style={{
                      paddingInlineStart: showLineNumbers ? 0 : "1rem",
                      whiteSpace: wrap ? "pre-wrap" : "pre",
                      overflowWrap: wrap ? "anywhere" : undefined,
                    }}
                  >
                    {line.length === 0
                      ? " "
                      : line.map((token, i) => (
                          <span key={i} style={tokenStyles[token.type]}>
                            {token.text}
                          </span>
                        ))}
                  </span>
                </span>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
};

CodeBlock.displayName = "CodeBlock";
export default CodeBlock;
