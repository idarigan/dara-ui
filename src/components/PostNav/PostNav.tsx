import React from "react";
import { BlogCard } from "../BlogCard/BlogCard";
import type { BlogCardProps } from "../BlogCard/BlogCard";
import { ChevronLeftIcon, ChevronRightIcon } from "../Icons";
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
}> = ({ link, direction, caption }) => {
  const isNext = direction === "next";
  const Arrow = isNext ? ChevronRightIcon : ChevronLeftIcon;

  return (
    <a
      href={link.href}
      rel={isNext ? "next" : "prev"}
      className={`
        glass group flex items-center gap-4 p-4 no-underline
        transition-all duration-300 ease-[var(--ease-in-out)]
        hover:-translate-y-1 hover:border-[var(--color-primary)]
        ${isNext ? "sm:col-start-2" : ""}
      `}
    >
      {link.coverImage && (
        <img
          src={link.coverImage}
          alt=""
          loading="lazy"
          className={`h-16 w-16 flex-shrink-0 rounded-[var(--radius-md)] object-cover ${isNext ? "order-last" : "order-first"}`}
        />
      )}
      <div className={`min-w-0 flex-1 ${isNext ? "text-end" : "text-start"}`}>
        <p
          className={`flex items-center gap-1 text-xs uppercase tracking-wider text-[var(--color-text-tertiary)] ${isNext ? "justify-end" : ""}`}
        >
          {!isNext && (
            <Arrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:translate-x-0.5" />
          )}
          <span>{caption}</span>
          {isNext && (
            <Arrow className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
          )}
        </p>
        <p
          className="mt-1 line-clamp-2 font-heading font-bold leading-snug !text-[var(--color-text-primary)] transition-colors duration-180 group-hover:!text-[var(--color-primary)]"
          dir="auto"
        >
          {link.title}
        </p>
        {link.excerpt && (
          <p
            className="mt-1 line-clamp-1 text-xs text-[var(--color-text-secondary)]"
            dir="auto"
          >
            {link.excerpt}
          </p>
        )}
      </div>
    </a>
  );
};

/**
 * Dara UI PostNav - Previous and next post links with a related posts row
 *
 * Features:
 * - Glass link cards with optional thumbnail, category-free title and excerpt
 * - Previous sits on the inline-start side and next on the inline-end side, arrows flip in RTL
 * - A lone next link stays on the inline-end side
 * - Related posts rendered with BlogCard in a responsive grid
 * - Hover lift with a moving arrow, rel prev and next for crawlers
 */
export const PostNav: React.FC<PostNavProps> = ({
  previous,
  next,
  related = [],
  relatedTitle,
  className = "",
}) => {
  const { t } = useI18n();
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
          {previous && (
            <NavLinkCard
              link={previous}
              direction="previous"
              caption={t("postNav.previous")}
            />
          )}
          {next && (
            <NavLinkCard
              link={next}
              direction="next"
              caption={t("postNav.next")}
            />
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
