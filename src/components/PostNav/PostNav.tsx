import React from "react";
import { BlogCard } from "../BlogCard/BlogCard";
import type { BlogCardProps } from "../BlogCard/BlogCard";
import { ChevronLeftIcon, ChevronRightIcon, SparkleIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export interface PostNavLink {
  /**
   * Post title
   */
  title: string;
  /**
   * Post link
   */
  href: string;
  /**
   * Short summary
   */
  excerpt?: string;
  /**
   * Thumbnail image URL
   */
  coverImage?: string;
  /**
   * Category name
   */
  category?: string;
}

export interface PostNavProps {
  /**
   * Previous post
   */
  previous?: PostNavLink;
  /**
   * Next post
   */
  next?: PostNavLink;
  /**
   * Related posts shown as blog cards
   */
  related?: BlogCardProps[];
  /**
   * Heading of the related row, pass false to hide it
   */
  relatedTitle?: React.ReactNode;
  /**
   * Text of the empty slot when there is no previous post
   */
  emptyPrevious?: React.ReactNode;
  /**
   * Text of the empty slot when there is no next post
   */
  emptyNext?: React.ReactNode;
  /**
   * Additional className
   */
  className?: string;
}

// ============================================
// PARTS
// ============================================

const NavLinkCard: React.FC<{
  link: PostNavLink;
  direction: "previous" | "next";
  caption: string;
  rtl: boolean;
}> = ({ link, direction, caption, rtl }) => {
  const isNext = direction === "next";

  // Physical side the arrow points to and the text hugs
  const toRight = isNext !== rtl;
  const Arrow = toRight ? ChevronRightIcon : ChevronLeftIcon;
  const arrowSlide = toRight
    ? "group-hover:translate-x-1"
    : "group-hover:-translate-x-1";
  const textAlign = isNext !== rtl ? "right" : "left";

  const arrow = (
    <Arrow
      className={`h-3.5 w-3.5 transition-transform duration-500 ${arrowSlide}`}
    />
  );

  return (
    <a
      href={link.href}
      rel={isNext ? "next" : "prev"}
      className={`
        glass group relative flex min-h-[6.5rem] items-center gap-4 overflow-hidden p-4 no-underline
        !transition-[translate,box-shadow,border-color] !duration-500 !ease-[var(--ease-out)]
        hover:-translate-y-1 hover:!border-[var(--color-primary)] hover:!shadow-[var(--shadow-glow-primary)]
        ${isNext ? "sm:col-start-2" : ""}
      `}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(${rtl ? "240deg" : "120deg"}, color-mix(in srgb, var(--color-primary) 14%, transparent), transparent 62%)`,
        }}
      />
      {link.coverImage && (
        <img
          src={link.coverImage}
          alt=""
          loading="lazy"
          decoding="async"
          className={`relative h-16 w-16 flex-shrink-0 rounded-[var(--radius-md)] object-cover transition-transform duration-500 group-hover:scale-105 ${isNext ? "order-last" : "order-first"}`}
        />
      )}
      <div className="relative min-w-0 flex-1" style={{ textAlign }}>
        <p
          className="flex items-center gap-1 text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]"
          style={{
            justifyContent: textAlign === "right" ? "flex-end" : "flex-start",
          }}
          dir={rtl ? "rtl" : "ltr"}
        >
          {!isNext && arrow}
          <span>{caption}</span>
          {isNext && arrow}
        </p>
        <p
          className="mt-1 line-clamp-2 font-heading font-bold leading-snug !text-[var(--color-text-primary)] transition-colors duration-500 group-hover:!text-[var(--color-primary)]"
          dir="auto"
          style={{ unicodeBidi: "plaintext", textAlign }}
        >
          {link.title}
        </p>
        {link.excerpt && (
          <p
            className="mt-1 line-clamp-1 text-xs text-[var(--color-text-secondary)]"
            dir="auto"
            style={{ unicodeBidi: "plaintext", textAlign }}
          >
            {link.excerpt}
          </p>
        )}
      </div>
    </a>
  );
};

const EmptySlot: React.FC<{ label: React.ReactNode; end?: boolean }> = ({
  label,
  end = false,
}) => (
  <div
    className={`glass-outline flex min-h-[6.5rem] items-center justify-center gap-3 p-4 text-center ${end ? "sm:col-start-2" : ""}`}
    style={{ borderStyle: "dashed" }}
  >
    <SparkleIcon className="h-4 w-4 flex-shrink-0 text-[var(--color-text-tertiary)]" />
    <p className="text-sm text-[var(--color-text-tertiary)]" dir="auto">
      {label}
    </p>
  </div>
);

/**
 * Dara UI PostNav - Previous and next post links with a related posts row
 *
 * Features:
 * - Glass link cards with optional thumbnail, title and excerpt
 * - Previous sits on the inline-start side and next on the inline-end side
 * - Text alignment, arrows, image side and hover slide follow the page direction
 * - Smooth hover with a soft lift, tint, glow and a sliding arrow
 * - A dashed empty card fills the missing side with a label
 * - Related posts rendered with BlogCard in a responsive grid
 * - rel prev and next for crawlers
 */
export const PostNav: React.FC<PostNavProps> = ({
  previous,
  next,
  related = [],
  relatedTitle,
  emptyPrevious,
  emptyNext,
  className = "",
}) => {
  const { t, dir } = useI18n();
  const rtl = dir === "rtl";
  const heading =
    relatedTitle === undefined ? t("postNav.related") : relatedTitle;

  if (!previous && !next && related.length === 0) return null;

  return (
    <div className={`flex flex-col gap-10 ${className}`}>
      {(previous || next) && (
        <nav
          aria-label={t("postNav.label")}
          className="grid gap-4 sm:grid-cols-2"
        >
          {previous ? (
            <NavLinkCard
              link={previous}
              direction="previous"
              caption={t("postNav.previous")}
              rtl={rtl}
            />
          ) : (
            <EmptySlot label={emptyPrevious ?? t("postNav.noPrevious")} />
          )}
          {next ? (
            <NavLinkCard
              link={next}
              direction="next"
              caption={t("postNav.next")}
              rtl={rtl}
            />
          ) : (
            <EmptySlot label={emptyNext ?? t("postNav.noNext")} end />
          )}
        </nav>
      )}

      {related.length > 0 && (
        <section>
          {heading !== false && heading !== null && (
            <h2
              className="mb-5 font-heading text-2xl font-bold text-[var(--color-text-primary)]"
              dir="auto"
            >
              {heading}
            </h2>
          )}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((post) => (
              <BlogCard key={post.title} {...post} className="h-full" />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

PostNav.displayName = "PostNav";
export default PostNav;
