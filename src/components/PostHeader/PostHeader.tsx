import React, { useEffect, useRef, useState } from "react";
import { Avatar } from "../Avatar/Avatar";
import { Badge } from "../Badge/Badge";
import { BlogPlaceholderIcon, ClockIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";
import { Tag } from "../Tag/Tag";

export interface PostHeaderTag {
  /**
   * Tag label
   */
  label: string;
  /**
   * Tag link
   */
  href?: string;
}

export interface PostHeaderAuthor {
  /**
   * Author name
   */
  name: string;
  /**
   * Avatar URL
   */
  avatar?: string;
  /**
   * Role or short description
   */
  role?: string;
  /**
   * Author page link
   */
  href?: string;
}

export interface PostHeaderProps {
  /**
   * Post title
   */
  title: string;
  /**
   * Short summary under the title
   */
  excerpt?: string;
  /**
   * Category name
   */
  category?: string;
  /**
   * Category link
   */
  categoryHref?: string;
  /**
   * Tags, plain strings or objects with a link
   */
  tags?: (string | PostHeaderTag)[];
  /**
   * Post author
   */
  author?: PostHeaderAuthor;
  /**
   * Publication date
   */
  date?: string | Date;
  /**
   * Last update date
   */
  updated?: string | Date;
  /**
   * Read time in minutes
   */
  readTime?: number;
  /**
   * View count
   */
  views?: number;
  /**
   * Cover image URL
   */
  coverImage?: string;
  /**
   * Cover image alternative text
   */
  coverAlt?: string;
  /**
   * Slot above the title, usually Breadcrumbs
   */
  breadcrumbs?: React.ReactNode;
  /**
   * Cover below the text or behind it
   * @default "stacked"
   */
  layout?: "stacked" | "overlay";
  /**
   * Text alignment of the stacked layout
   * @default "start"
   */
  align?: "start" | "center";
  /**
   * Move the cover slower than the page while scrolling
   * @default true
   */
  parallax?: boolean;
  /**
   * Maximum cover travel in pixels
   * @default 60
   */
  parallaxStrength?: number;
  /**
   * Paint the title with the hero gradient
   * @default false
   */
  gradientTitle?: boolean;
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

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const toDate = (value: string | Date) =>
  value instanceof Date ? value : new Date(value);

const useParallax = (
  container: React.RefObject<HTMLDivElement | null>,
  image: React.RefObject<HTMLImageElement | null>,
  enabled: boolean,
  strength: number,
) => {
  useEffect(() => {
    const box = container.current;
    const img = image.current;
    if (!enabled || !box || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let visible = true;

    const update = () => {
      raf = 0;
      const rect = box.getBoundingClientRect();
      const viewport = window.innerHeight;
      const offset =
        (rect.top + rect.height / 2 - viewport / 2) /
        (viewport / 2 + rect.height / 2);
      const shift = clamp(-offset, -1, 1) * strength;
      img.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
    };

    const request = () => {
      if (visible && !raf) raf = requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });
    observer.observe(box);

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [container, image, enabled, strength]);
};

/**
 * Dara UI PostHeader - Title, meta row and cover for a blog post
 *
 * Features:
 * - Category badge, title, excerpt, tags, author and a meta row with date, update, read time and views
 * - Stacked layout with the cover below, or overlay layout with the text on the cover
 * - Cover parallax that moves slower than the page, paused off-screen and for reduced motion
 * - Dates and view counts formatted for the page language
 * - Breadcrumb slot above the title
 * - Optional gradient title and centered alignment
 * - Cover placeholder when the image fails to load
 */
export const PostHeader: React.FC<PostHeaderProps> = ({
  title,
  excerpt,
  category,
  categoryHref,
  tags = [],
  author,
  date,
  updated,
  readTime,
  views,
  coverImage,
  coverAlt,
  breadcrumbs,
  layout = "stacked",
  align = "start",
  parallax = true,
  parallaxStrength = 60,
  gradientTitle = false,
  className = "",
}) => {
  const { t, language } = useI18n();
  const [imageError, setImageError] = useState(false);
  const coverRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const locale = localeMap[language] || language;
  const isOverlay = layout === "overlay" && !!coverImage;
  const centered = align === "center" && !isOverlay;
  const moving = parallax && !!coverImage && !imageError;

  useParallax(coverRef, imageRef, moving, parallaxStrength);

  const formatDate = (value: string | Date) => {
    const d = toDate(value);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString(locale, {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const isoDate = (value: string | Date) => {
    const d = toDate(value);
    return isNaN(d.getTime()) ? undefined : d.toISOString();
  };

  const formatViews = (value: number) =>
    new Intl.NumberFormat(locale, { notation: "compact" }).format(value);

  // ============================================
  // PARTS
  // ============================================
  const badge = category && (
    <div className={centered ? "flex justify-center" : ""}>
      {categoryHref ? (
        <a href={categoryHref} className="inline-flex no-underline">
          <Badge variant="primary" size="sm" glow>
            {category}
          </Badge>
        </a>
      ) : (
        <Badge variant="primary" size="sm" glow>
          {category}
        </Badge>
      )}
    </div>
  );

  const authorBlock = author && (
    <div className="flex items-center gap-3">
      <Avatar
        src={author.avatar}
        fallbackText={author.name}
        size="md"
        bordered
      />
      <div className="min-w-0 leading-tight">
        {author.href ? (
          <a
            href={author.href}
            className="inline-flex text-sm font-medium !text-[var(--color-text-primary)] no-underline hover:!text-[var(--color-primary)]"
          >
            {author.name}
          </a>
        ) : (
          <p className="text-sm font-medium text-[var(--color-text-primary)]">
            {author.name}
          </p>
        )}
        {author.role && (
          <p className="text-xs text-[var(--color-text-tertiary)]">
            {author.role}
          </p>
        )}
      </div>
    </div>
  );

  const meta = (date || updated || readTime != null || views != null) && (
    <div
      className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[var(--color-text-tertiary)] ${centered ? "justify-center" : ""}`}
    >
      {date && <time dateTime={isoDate(date)}>{formatDate(date)}</time>}
      {updated && (
        <span>
          {t("post.updated")}{" "}
          <time dateTime={isoDate(updated)}>{formatDate(updated)}</time>
        </span>
      )}
      {readTime != null && (
        <span className="inline-flex items-center gap-1.5">
          <ClockIcon className="h-4 w-4" />
          {t("blogLabels.minRead", { count: readTime })}
        </span>
      )}
      {views != null && (
        <span className="inline-flex items-center gap-1.5">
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
              d="M2.46 12C3.73 7.94 7.52 5 12 5s8.27 2.94 9.54 7c-1.27 4.06-5.06 7-9.54 7S3.73 16.06 2.46 12z"
            />
            <circle cx="12" cy="12" r="3" />
          </svg>
          {t("post.views", { count: formatViews(views) })}
        </span>
      )}
    </div>
  );

  const tagList = tags.length > 0 && (
    <div
      className={`flex flex-wrap items-center gap-2 ${centered ? "justify-center" : ""}`}
    >
      {tags.map((tag) => {
        const item = typeof tag === "string" ? { label: tag } : tag;
        return (
          <Tag
            key={item.label}
            variant="neutral"
            size="sm"
            hash
            href={item.href}
          >
            {item.label}
          </Tag>
        );
      })}
    </div>
  );

  const cover = coverImage && (
    <div
      ref={coverRef}
      className={
        isOverlay
          ? "absolute inset-0 overflow-hidden"
          : "glass relative aspect-[21/9] w-full overflow-hidden !rounded-[var(--radius-large)]"
      }
    >
      {imageError ? (
        <div className="flex h-full w-full items-center justify-center bg-[var(--color-bg-tertiary)] text-[var(--color-text-tertiary)]">
          <BlogPlaceholderIcon />
        </div>
      ) : (
        <img
          ref={imageRef}
          src={coverImage}
          alt={coverAlt ?? title}
          onError={() => setImageError(true)}
          className="absolute inset-x-0 w-full object-cover"
          style={{
            top: moving ? -parallaxStrength : 0,
            height: moving ? `calc(100% + ${parallaxStrength * 2}px)` : "100%",
            willChange: moving ? "transform" : undefined,
          }}
        />
      )}
    </div>
  );

  const text = (
    <div
      className={`flex flex-col gap-4 ${centered ? "items-center text-center" : ""}`}
    >
      {breadcrumbs}
      {badge}
      <h1
        className={`font-heading text-3xl font-bold leading-tight md:text-5xl ${gradientTitle ? "text-gradient-hero" : "text-[var(--color-text-primary)]"}`}
        dir="auto"
      >
        {title}
      </h1>
      {excerpt && (
        <p
          className="max-w-3xl text-lg leading-relaxed text-[var(--color-text-secondary)]"
          dir="auto"
        >
          {excerpt}
        </p>
      )}
      {tagList}
      <div
        className={`flex flex-wrap items-center gap-x-8 gap-y-3 ${centered ? "justify-center" : ""}`}
      >
        {authorBlock}
        {meta}
      </div>
    </div>
  );

  // ============================================
  // OVERLAY
  // ============================================
  if (isOverlay) {
    return (
      <header
        className={`relative flex min-h-[24rem] items-end overflow-hidden rounded-[var(--radius-xl)] border border-[var(--glass-border-strong)] md:min-h-[30rem] ${className}`}
      >
        {cover}
        <span
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, var(--color-bg-primary) 4%, color-mix(in srgb, var(--color-bg-primary) 70%, transparent) 45%, color-mix(in srgb, var(--color-bg-primary) 15%, transparent) 100%)",
          }}
        />
        <div className="relative z-10 w-full p-6 md:p-10">{text}</div>
      </header>
    );
  }

  // ============================================
  // STACKED
  // ============================================
  return (
    <header className={`flex flex-col gap-8 ${className}`}>
      {text}
      {cover}
    </header>
  );
};

PostHeader.displayName = "PostHeader";
export default PostHeader;
