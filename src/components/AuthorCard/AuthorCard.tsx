import React, { useState } from "react";
import { Avatar } from "../Avatar/Avatar";
import { Button } from "../Button/Button";
import { IconButton } from "../IconButton/IconButton";
import { Tooltip } from "../Tooltip/Tooltip";
import {
  BlueskyIcon,
  DiscordIcon,
  GithubIcon,
  GlobeIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  TelegramIcon,
  XTwitterIcon,
  YoutubeIcon,
} from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export interface AuthorLink {
  /**
   * Platform name, detected from the url when omitted
   */
  platform?: string;
  /**
   * Link url, mailto: links get the mail icon
   */
  url: string;
  /**
   * Accessible label and tooltip text
   */
  label?: string;
  /**
   * Custom icon
   */
  icon?: React.ReactNode;
}

export interface AuthorCardProps {
  /**
   * Author name
   */
  name: string;
  /**
   * Avatar image URL
   */
  avatar?: string;
  /**
   * Role or short title
   */
  role?: string;
  /**
   * Short biography
   */
  bio?: string;
  /**
   * Author page link
   */
  href?: string;
  /**
   * Social and contact links
   */
  links?: AuthorLink[];
  /**
   * Number of posts
   */
  posts?: number;
  /**
   * Number of followers
   */
  followers?: number;
  /**
   * Layout
   * - card: glass card with everything stacked
   * - inline: row for the end of a post
   * - compact: avatar, name and role only
   * @default "card"
   */
  layout?: "card" | "inline" | "compact";
  /**
   * Show the follow button
   * @default false
   */
  showFollow?: boolean;
  /**
   * Following state (controlled)
   */
  following?: boolean;
  /**
   * Initial following state (uncontrolled)
   * @default false
   */
  defaultFollowing?: boolean;
  /**
   * Callback when the follow button is clicked
   */
  onFollowChange?: (following: boolean) => void;
  /**
   * Glow variant color of the card layout
   * @default "none"
   */
  glow?: "primary" | "secondary" | "accent" | "none";
  /**
   * Heading above the card, pass false to hide it
   */
  title?: React.ReactNode;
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

const detectPlatform = (url: string): string => {
  const value = url.toLowerCase();
  if (value.startsWith("mailto:")) return "email";
  if (value.includes("github.com")) return "github";
  if (value.includes("twitter.com") || value.includes("x.com"))
    return "twitter";
  if (value.includes("discord.com") || value.includes("discord.gg"))
    return "discord";
  if (value.includes("youtube.com") || value.includes("youtu.be"))
    return "youtube";
  if (value.includes("instagram.com")) return "instagram";
  if (value.includes("linkedin.com")) return "linkedin";
  if (value.includes("bsky.app") || value.includes("bluesky")) return "bluesky";
  if (value.includes("t.me") || value.includes("telegram")) return "telegram";
  return "website";
};

const platformLabels: Record<string, string> = {
  github: "GitHub",
  twitter: "X",
  discord: "Discord",
  youtube: "YouTube",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  bluesky: "Bluesky",
  telegram: "Telegram",
  email: "Email",
};

const platformIcons: Record<string, React.ReactNode> = {
  github: <GithubIcon />,
  twitter: <XTwitterIcon />,
  discord: <DiscordIcon />,
  youtube: <YoutubeIcon />,
  instagram: <InstagramIcon />,
  linkedin: <LinkedinIcon />,
  bluesky: <BlueskyIcon />,
  telegram: <TelegramIcon />,
  email: <MailIcon />,
  website: <GlobeIcon />,
};

const glowStyles = {
  primary: "glow-primary",
  secondary: "glow-secondary",
  accent: "glow-accent",
  none: "",
};

/**
 * Dara UI AuthorCard - Author profile with bio, stats and social links
 *
 * Features:
 * - Card, inline and compact layouts
 * - Avatar with initials fallback, name link, role and bio
 * - Social links with detected icons and tooltips, mail and website included
 * - Post and follower counts formatted for the page language
 * - Working follow button, controlled or uncontrolled
 * - Optional glow, mirrors in RTL
 */
export const AuthorCard: React.FC<AuthorCardProps> = ({
  name,
  avatar,
  role,
  bio,
  href,
  links = [],
  posts,
  followers,
  layout = "card",
  showFollow = false,
  following: controlledFollowing,
  defaultFollowing = false,
  onFollowChange,
  glow = "none",
  title,
  className = "",
}) => {
  const { t, language } = useI18n();
  const locale = localeMap[language] || language;
  const isControlled = controlledFollowing !== undefined;
  const [internalFollowing, setInternalFollowing] = useState(defaultFollowing);
  const following = isControlled ? controlledFollowing : internalFollowing;

  const format = (value: number) =>
    new Intl.NumberFormat(locale, { notation: "compact" }).format(value);

  const toggleFollow = () => {
    const next = !following;
    if (!isControlled) setInternalFollowing(next);
    onFollowChange?.(next);
  };

  // ============================================
  // PARTS
  // ============================================
  const nameNode = href ? (
    <a
      href={href}
      className="font-heading font-bold !text-[var(--color-text-primary)] no-underline hover:!text-[var(--color-primary)]"
    >
      {name}
    </a>
  ) : (
    <span className="font-heading font-bold text-[var(--color-text-primary)]">
      {name}
    </span>
  );

  const socials = links.length > 0 && (
    <div className="flex flex-wrap items-center gap-1.5">
      {links.map((link) => {
        const platform =
          link.platform?.toLowerCase() ?? detectPlatform(link.url);
        const label =
          link.label ??
          (platform === "website"
            ? t("author.website")
            : (platformLabels[platform] ?? platform));

        return (
          <Tooltip key={link.url} content={label}>
            <IconButton
              href={link.url}
              target={platform === "email" ? undefined : "_blank"}
              variant="ghost"
              size="sm"
              label={label}
              icon={link.icon ?? platformIcons[platform] ?? <GlobeIcon />}
            />
          </Tooltip>
        );
      })}
    </div>
  );

  const stats = (posts !== undefined || followers !== undefined) && (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[var(--color-text-tertiary)]">
      {posts !== undefined && (
        <span>{t("author.posts", { count: format(posts) })}</span>
      )}
      {followers !== undefined && (
        <span>{t("author.followers", { count: format(followers) })}</span>
      )}
    </div>
  );

  const follow = showFollow && (
    <Button
      size="sm"
      variant={following ? "outline" : "primary"}
      onClick={toggleFollow}
      aria-pressed={following}
    >
      {following ? t("author.following") : t("author.follow")}
    </Button>
  );

  // ============================================
  // COMPACT
  // ============================================
  if (layout === "compact") {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <Avatar src={avatar} fallbackText={name} size="md" bordered />
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm" dir="auto">
            {nameNode}
          </p>
          {role && (
            <p
              className="truncate text-xs text-[var(--color-text-tertiary)]"
              dir="auto"
            >
              {role}
            </p>
          )}
        </div>
      </div>
    );
  }

  // ============================================
  // INLINE
  // ============================================
  if (layout === "inline") {
    return (
      <div
        className={`flex flex-col gap-4 border-y border-[var(--color-border-secondary)] py-5 sm:flex-row sm:items-center ${className}`}
      >
        <Avatar
          src={avatar}
          fallbackText={name}
          size="xl"
          bordered
          glow="primary"
        />
        <div className="min-w-0 flex-1">
          <p className="text-lg" dir="auto">
            {nameNode}
          </p>
          {role && (
            <p className="text-xs text-[var(--color-primary)]" dir="auto">
              {role}
            </p>
          )}
          {bio && (
            <p
              className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]"
              dir="auto"
            >
              {bio}
            </p>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            {socials}
            {stats}
          </div>
        </div>
        {follow}
      </div>
    );
  }

  // ============================================
  // CARD
  // ============================================
  return (
    <section className={className}>
      {title !== false && (
        <p
          className="mb-3 font-heading text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]"
          dir="auto"
        >
          {title ?? t("author.about")}
        </p>
      )}
      <div
        className={`glass flex flex-col items-center gap-4 p-6 text-center ${glowStyles[glow]}`}
      >
        <Avatar
          src={avatar}
          fallbackText={name}
          size="xl"
          bordered
          glow="primary"
        />
        <div className="min-w-0">
          <p className="text-xl" dir="auto">
            {nameNode}
          </p>
          {role && (
            <p
              className="mt-0.5 text-xs text-[var(--color-primary)]"
              dir="auto"
            >
              {role}
            </p>
          )}
        </div>
        {bio && (
          <p
            className="text-sm leading-relaxed text-[var(--color-text-secondary)]"
            dir="auto"
          >
            {bio}
          </p>
        )}
        {stats}
        {socials}
        {follow}
      </div>
    </section>
  );
};

AuthorCard.displayName = "AuthorCard";
export default AuthorCard;
