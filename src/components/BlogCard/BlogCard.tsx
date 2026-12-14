import React from "react";
import { Avatar } from "../Avatar/Avatar";
import { Badge } from "../Badge/Badge";
import { ChevronRightIcon, ClockIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";
import { formatDate, toIsoDate } from "../shared/locale";
import { MediaCard } from "../shared/MediaCard";

export interface BlogCardProps {
  /**
   * Blog post title
   */
  title: string;
  /**
   * Blog post excerpt
   */
  excerpt: string;
  /**
   * Cover image URL
   */
  coverImage?: string;
  /**
   * Author name
   */
  author?: string;
  /**
   * Author avatar URL
   */
  authorAvatar?: string;
  /**
   * Publication date
   */
  date?: string | Date;
  /**
   * Read time in minutes
   */
  readTime?: number;
  /**
   * Category
   */
  category?: string;
  /**
   * Tags
   */
  tags?: string[];
  /**
   * Link to full post
   */
  link?: string;
  /**
   * Click callback
   */
  onClick?: () => void;
  /**
   * Glow
   * @default "none"
   */
  glow?: "primary" | "secondary" | "accent" | "none";
  /**
   * Show category badge
   * @default true
   */
  showCategory?: boolean;
  /**
   * Show author
   * @default true
   */
  showAuthor?: boolean;
  /**
   * Show read time
   * @default true
   */
  showReadTime?: boolean;
  /**
   * Additional className
   */
  className?: string;
}

/**
 * Dara UI BlogCard - Glass blog card with a cover, justified excerpt and a full-width footer
 *
 * Features:
 * - Category on the cover and the read time over it
 * - Justified excerpt with automatic hyphenation
 * - Author on one side and the date on the other, across the whole width
 * - Full-width read more button under the meta row
 * - 3D tilt, cursor glow and cover zoom on hover
 * - Whole card links to the post through the title
 * - Dates formatted for the page language
 */
export const BlogCard: React.FC<BlogCardProps> = ({
  title,
  excerpt,
  coverImage,
  author,
  authorAvatar,
  date,
  readTime,
  category,
  tags = [],
  link,
  onClick,
  glow = "none",
  showCategory = true,
  showAuthor = true,
  showReadTime = true,
  className = "",
}) => {
  const { t, language } = useI18n();
  const dateText = formatDate(date, language);
  const hasAuthor = showAuthor && !!author;

  return (
    <MediaCard
      image={coverImage}
      alt={title}
      glow={glow}
      onClick={onClick}
      label={title}
      className={className}
      badges={
        category && showCategory ? (
          <Badge variant="primary" size="sm" glow>
            {category}
          </Badge>
        ) : undefined
      }
      overlay={
        showReadTime && readTime != null ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-black/45 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
            <ClockIcon className="h-3 w-3" />
            {t("blogLabels.minRead", { count: readTime })}
          </span>
        ) : undefined
      }
      footer={
        <div className="flex flex-col gap-3">
          {(hasAuthor || dateText) && (
            <div className="flex w-full items-center justify-between gap-3">
              {hasAuthor && (
                <div className="flex min-w-0 items-center gap-2">
                  <Avatar src={authorAvatar} fallbackText={author} size="sm" />
                  <p
                    className="truncate text-sm font-medium text-[var(--color-text-primary)]"
                    dir="auto"
                  >
                    {author}
                  </p>
                </div>
              )}
              {dateText && (
                <time
                  dateTime={toIsoDate(date)}
                  className="ms-auto flex-shrink-0 text-xs text-[var(--color-text-tertiary)]"
                >
                  {dateText}
                </time>
              )}
            </div>
          )}
          {link && (
            <span className="flex w-full items-center justify-center gap-1.5 rounded-full border border-[var(--glass-border-strong)] py-2 text-sm font-medium text-[var(--color-primary)] transition-colors duration-300 group-hover:border-[var(--color-primary)] group-hover:bg-[var(--color-primary-light)]">
              {t("blogLabels.readMore")}
              <ChevronRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
            </span>
          )}
        </div>
      }
    >
      <h3
        className="line-clamp-2 font-heading text-lg font-bold leading-snug text-[var(--color-text-primary)] transition-colors duration-200 group-hover:text-[var(--color-primary)]"
        dir="auto"
      >
        {link ? (
          <a
            href={link}
            onClick={(e) => e.stopPropagation()}
            className="!text-inherit no-underline after:absolute after:inset-0 after:z-[2] focus-visible:underline"
          >
            {title}
          </a>
        ) : (
          title
        )}
      </h3>

      <p
        className="mt-2 line-clamp-3 flex-1 hyphens-auto text-justify text-sm text-[var(--color-text-secondary)]"
        dir="auto"
      >
        {excerpt}
      </p>

      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[var(--color-bg-tertiary)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-text-tertiary)]"
            >
              #{tag}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="font-mono text-[10px] text-[var(--color-text-tertiary)]">
              +{tags.length - 3}
            </span>
          )}
        </div>
      )}
    </MediaCard>
  );
};

BlogCard.displayName = "BlogCard";
export default BlogCard;
