import React from "react";

export interface ProseProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Element to render
   * @default "article"
   */
  as?: "article" | "div" | "section";
  /**
   * Base text size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Maximum line width, a CSS length, a number of pixels or "none"
   * @default "65ch"
   */
  maxWidth?: string | number;
  /**
   * Large first letter on the first paragraph
   * @default false
   */
  dropCap?: boolean;
  /**
   * Article content
   */
  children?: React.ReactNode;
}

// ============================================
// STYLES
// ============================================

const sizes = {
  sm: "0.9375rem",
  md: "1.0625rem",
  lg: "1.1875rem",
};

const proseStyles = `
.dara-prose {
  max-width: var(--prose-width, 65ch);
  font-size: var(--prose-size, 1.0625rem);
  line-height: 1.85;
  color: var(--color-text-secondary);
}

.dara-prose > :first-child {
  margin-block-start: 0;
}

.dara-prose > * + * {
  margin-block-start: 1.25em;
}

.dara-prose p {
  text-align: justify;
  text-justify: inter-word;
  hyphens: auto;
  overflow-wrap: break-word;
}

.dara-prose h1,
.dara-prose h2,
.dara-prose h3,
.dara-prose h4,
.dara-prose h5,
.dara-prose h6 {
  font-family: var(--font-family-heading);
  font-weight: 700;
  line-height: 1.3;
  color: var(--color-text-primary);
  scroll-margin-top: 7rem;
}

.dara-prose h1 {
  font-size: 2.25em;
}

.dara-prose h2 {
  margin-block-start: 2.2em;
  padding-block-end: 0.35em;
  font-size: 1.65em;
  border-block-end: 1px solid var(--color-border-secondary);
}

.dara-prose h3 {
  margin-block-start: 1.9em;
  font-size: 1.3em;
}

.dara-prose h4 {
  margin-block-start: 1.6em;
  font-size: 1.1em;
}

.dara-prose h5,
.dara-prose h6 {
  margin-block-start: 1.5em;
  font-size: 1em;
}

.dara-prose h2 + *,
.dara-prose h3 + *,
.dara-prose h4 + * {
  margin-block-start: 0.75em;
}

.dara-prose a {
  color: var(--color-primary);
  text-decoration: underline;
  text-decoration-color: color-mix(in srgb, var(--color-primary) 40%, transparent);
  text-underline-offset: 0.22em;
  transition:
    color var(--transition-fast),
    text-decoration-color var(--transition-fast);
}

.dara-prose a:hover {
  color: var(--color-primary-hover);
  text-decoration-color: currentColor;
}

.dara-prose strong {
  font-weight: 600;
  color: var(--color-text-primary);
}

.dara-prose ul,
.dara-prose ol {
  padding-inline-start: 1.6em;
}

.dara-prose ul {
  list-style: disc;
}

.dara-prose ol {
  list-style: decimal;
}

.dara-prose li + li {
  margin-block-start: 0.4em;
}

.dara-prose li > ul,
.dara-prose li > ol {
  margin-block-start: 0.4em;
}

.dara-prose li::marker {
  color: var(--color-primary);
}

.dara-prose :not(pre) > code {
  padding: 0.15em 0.4em;
  font-size: 0.875em;
  color: var(--color-primary);
  background: color-mix(in srgb, var(--color-primary) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--color-primary) 22%, transparent);
  border-radius: var(--radius-sm);
}

.dara-prose pre {
  padding: 1rem;
  overflow-x: auto;
  font-size: 0.875em;
  line-height: 1.7;
  direction: ltr;
  background: var(--color-bg-tertiary);
  border: 1px solid var(--color-border-secondary);
  border-radius: var(--radius-md);
}

.dara-prose pre code {
  padding: 0;
  color: inherit;
  background: none;
  border: 0;
}

.dara-prose blockquote {
  padding-inline-start: 1.1em;
  color: var(--color-text-primary);
  border-inline-start: 3px solid var(--color-primary);
}

.dara-prose img,
.dara-prose video {
  display: block;
  max-width: 100%;
  height: auto;
  border: 1px solid var(--glass-border-strong);
  border-radius: var(--radius-md);
}

.dara-prose figure {
  margin-inline: 0;
}

.dara-prose figcaption {
  margin-block-start: 0.6em;
  font-size: 0.85em;
  text-align: center;
  color: var(--color-text-tertiary);
}

.dara-prose hr {
  height: 1px;
  margin-block: 2.5em;
  border: 0;
  background: linear-gradient(
    90deg,
    transparent,
    var(--color-border-primary),
    var(--color-primary),
    var(--color-border-primary),
    transparent
  );
}

.dara-prose table {
  display: block;
  width: 100%;
  overflow-x: auto;
  font-size: 0.92em;
  border-collapse: collapse;
}

.dara-prose th {
  padding: 0.6em 0.8em;
  font-family: var(--font-family-heading);
  text-align: start;
  color: var(--color-text-primary);
  background: color-mix(in srgb, var(--color-bg-tertiary) 60%, transparent);
  border-block-end: 1px solid var(--color-border-primary);
}

.dara-prose td {
  padding: 0.6em 0.8em;
  border-block-end: 1px solid var(--color-border-secondary);
}

.dara-prose mark {
  padding: 0 0.2em;
  color: inherit;
  background: color-mix(in srgb, var(--color-warning) 28%, transparent);
  border-radius: 3px;
}

.dara-prose kbd {
  padding: 0.1em 0.45em;
  font-size: 0.85em;
  color: var(--color-text-primary);
  background: var(--color-bg-tertiary);
  border: 1px solid var(--color-border-primary);
  border-block-end-width: 2px;
  border-radius: var(--radius-sm);
}

.dara-prose del {
  opacity: 0.6;
}

.dara-prose--drop-cap > p:first-of-type::first-letter {
  float: inline-start;
  padding-inline-end: 0.12em;
  font-family: var(--font-family-heading);
  font-size: 3.4em;
  font-weight: 700;
  line-height: 0.9;
  color: var(--color-primary);
}
`;

/**
 * Dara UI Prose - Typography wrapper for article content
 *
 * Features:
 * - Styles headings, paragraphs, links, lists, inline code, quotes, images, tables and dividers
 * - Paragraphs are justified with automatic hyphenation
 * - Heading font, theme colors and glass borders that follow the active theme
 * - Logical properties only, so lists, quotes and tables mirror in RTL
 * - Headings keep room for the sticky navbar when jumped to
 * - Three text sizes and a configurable line width
 * - Optional drop cap on the first paragraph
 * - Works with plain HTML or markdown output, no classes needed on the content
 */
export const Prose = React.forwardRef<HTMLElement, ProseProps>(
  (
    {
      as: Component = "article",
      size = "md",
      maxWidth = "65ch",
      dropCap = false,
      className = "",
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const Tag = Component as React.ElementType;
    const width = typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth;

    return (
      <>
        <style>{proseStyles}</style>
        <Tag
          ref={ref}
          className={`dara-prose ${dropCap ? "dara-prose--drop-cap" : ""} ${className}`}
          style={
            {
              "--prose-size": sizes[size],
              "--prose-width": width,
              ...style,
            } as React.CSSProperties
          }
          {...props}
        >
          {children}
        </Tag>
      </>
    );
  },
);

Prose.displayName = "Prose";
export default Prose;
