import React from "react";
import { CodeBlock } from "../index";

// ============================================
// HELPERS
// ============================================

export const slugify = (text: string) =>
  text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "") || "section";

// ============================================
// SECTION
// ============================================

interface SectionProps {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({
  id,
  title,
  description,
  children,
}) => (
  <section id={id}>
    <header className="mb-10">
      <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight text-gradient-primary">
        {title}
      </h1>
      {description && (
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>
      )}
    </header>
    <div className="flex flex-col gap-8">{children}</div>
  </section>
);

// ============================================
// HEADING
// ============================================

export const DocHeading: React.FC<{ children: string }> = ({ children }) => (
  <h2 id={slugify(children)} data-toc-heading className="scroll-mt-28">
    {children}
  </h2>
);

// ============================================
// PREVIEW
// ============================================

interface PreviewProps {
  title: string;
  code?: string;
  grid?: boolean;
  children: React.ReactNode;
}

export const Preview: React.FC<PreviewProps> = ({
  title,
  code,
  grid = false,
  children,
}) => (
  <div className="glass focus-within:z-20">
    <div className="px-5 py-3 border-b border-[var(--color-border-secondary)]">
      <h2
        id={slugify(title)}
        data-toc-heading
        className="scroll-mt-28 font-heading text-sm font-semibold text-[var(--color-text-primary)]"
      >
        {title}
      </h2>
    </div>

    <div
      className={
        grid
          ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 p-6"
          : "flex flex-wrap items-center gap-4 p-6"
      }
    >
      {children}
    </div>

    {code && (
      <div className="border-t border-[var(--color-border-secondary)] p-4">
        <CodeBlock code={code} showLineNumbers={false} />
      </div>
    )}
  </div>
);
