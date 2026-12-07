import React from "react";
import { Avatar } from "../Avatar/Avatar";

export interface BlockquoteProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "cite"
> {
  /**
   * Quote style
   * @default "default"
   */
  variant?: "default" | "pull";
  /**
   * Quote author
   */
  author?: React.ReactNode;
  /**
   * Where the quote comes from
   */
  source?: React.ReactNode;
  /**
   * Author avatar URL
   */
  avatar?: string;
  /**
   * Quote text
   */
  children?: React.ReactNode;
}

/**
 * Dara UI Blockquote - Styled quote and pull quote
 *
 * Features:
 * - Default quote with a gradient edge on the inline-start side
 * - Pull quote with large gradient text, quote mark and divider lines
 * - Optional author, source and avatar
 * - Text direction follows the content
 * - Semantic figure, blockquote and figcaption markup
 */
export const Blockquote = React.forwardRef<HTMLElement, BlockquoteProps>(
  (
    {
      variant = "default",
      author,
      source,
      avatar,
      className = "",
      children,
      ...props
    },
    ref,
  ) => {
    const isPull = variant === "pull";

    const caption = (author || source) && (
      <figcaption
        className={`mt-4 flex items-center gap-3 text-sm ${isPull ? "justify-center" : ""}`}
      >
        {avatar && author && (
          <Avatar
            src={avatar}
            fallbackText={typeof author === "string" ? author : undefined}
            size="sm"
          />
        )}
        <span className="text-[var(--color-text-secondary)]" dir="auto">
          {author && (
            <span className="font-medium text-[var(--color-text-primary)]">
              {author}
            </span>
          )}
          {author && source && " · "}
          {source && <cite className="not-italic">{source}</cite>}
        </span>
      </figcaption>
    );

    if (isPull) {
      return (
        <figure
          ref={ref}
          className={`relative m-0 px-4 py-10 text-center ${className}`}
          {...props}
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent opacity-60"
          />
          <span
            aria-hidden="true"
            className="block h-10 font-heading text-7xl leading-none text-[var(--color-primary)] opacity-50"
          >
            {"\u201C"}
          </span>
          <blockquote className="m-0">
            <div
              className="text-gradient-hero font-heading text-2xl font-bold leading-snug md:text-3xl"
              dir="auto"
            >
              {children}
            </div>
          </blockquote>
          {caption}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[var(--color-secondary)] to-transparent opacity-60"
          />
        </figure>
      );
    }

    return (
      <figure ref={ref} className={`relative m-0 ps-5 ${className}`} {...props}>
        <span
          aria-hidden="true"
          className="absolute inset-y-0 start-0 w-[3px] rounded-full bg-gradient-to-b from-[var(--color-primary)] to-[var(--color-secondary)]"
        />
        <blockquote
          className="m-0 text-lg leading-relaxed text-[var(--color-text-primary)]"
          dir="auto"
        >
          {children}
        </blockquote>
        {caption}
      </figure>
    );
  },
);

Blockquote.displayName = "Blockquote";
export default Blockquote;
