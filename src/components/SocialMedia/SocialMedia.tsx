import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  BaleIcon,
  BlueskyIcon,
  DiscordIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  RubikaIcon,
  SoroushPlusIcon,
  TelegramIcon,
  XTwitterIcon,
  YoutubeIcon,
} from "../Icons";

export interface SocialLink {
  platform: string;
  url: string;
  label?: string;
  icon?: React.ReactNode;
  color?: string;
}

export interface SocialMediaProps {
  links: SocialLink[];
  /**
   * Screen edge the panel is attached to on wide screens, mirrored in RTL
   * @default "right"
   */
  position?: "left" | "right";
  /**
   * Vertical position of the panel on wide screens
   * @default "50%"
   */
  verticalOffset?: string | number;
  /**
   * Icon size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Show the platform name beside each icon
   * @default false
   */
  showLabels?: boolean;
  className?: string;
}

// ============================================
// CONSTANTS
// ============================================

const HANDLE = 26;
const SWIPE = 28;

const BUTTON_SIZES = { sm: 36, md: 44, lg: 52 };

type IconComponent = React.FC<{ className?: string }>;

const PLATFORMS: Record<
  string,
  { Icon: IconComponent; color: string; name?: string }
> = {
  github: { Icon: GithubIcon, color: "var(--color-text-primary)" },
  twitter: { Icon: XTwitterIcon, color: "var(--color-text-primary)" },
  discord: { Icon: DiscordIcon, color: "var(--color-brand-discord, #5865F2)" },
  youtube: { Icon: YoutubeIcon, color: "var(--color-brand-youtube, #FF0000)" },
  instagram: {
    Icon: InstagramIcon,
    color: "var(--color-brand-instagram, #E4405F)",
  },
  linkedin: {
    Icon: LinkedinIcon,
    color: "var(--color-brand-linkedin, #0A66C2)",
  },
  bluesky: { Icon: BlueskyIcon, color: "var(--color-brand-bluesky, #1185FE)" },
  telegram: {
    Icon: TelegramIcon,
    color: "var(--color-brand-telegram, #229ED9)",
  },
  bale: { Icon: BaleIcon, color: "var(--color-brand-bale, #00B894)" },
  rubika: { Icon: RubikaIcon, color: "var(--color-brand-rubika, #EE7415)" },
  soroush: {
    Icon: SoroushPlusIcon,
    color: "var(--color-brand-soroush, #196FEE)",
    name: "Soroush+",
  },
};

// ============================================
// HELPERS
// ============================================

const detectPlatform = (url: string): string => {
  const value = url.toLowerCase();
  if (value.includes("github.com")) return "github";
  if (value.includes("twitter.com") || value.includes("x.com"))
    return "twitter";
  if (value.includes("discord.com") || value.includes("discord.gg"))
    return "discord";
  if (value.includes("youtube.com") || value.includes("youtu.be"))
    return "youtube";
  if (value.includes("instagram.com")) return "instagram";
  if (value.includes("linkedin.com")) return "linkedin";
  if (value.includes("t.me") || value.includes("telegram")) return "telegram";
  if (value.includes("bsky.app") || value.includes("bluesky")) return "bluesky";
  if (value.includes("//ble.ir") || value.includes("bale.ai")) return "bale";
  if (value.includes("rubika.ir")) return "rubika";
  if (value.includes("splus.ir") || value.includes("sapp.ir")) return "soroush";
  return "website";
};

/**
 * Dara UI SocialMedia - Edge panel of social links that slides out on demand
 *
 * Features:
 * - Tucked against the screen edge with only a small tab showing
 * - Takes no space while closed, the page underneath stays fully clickable
 * - Slides out on mouse hover or keyboard focus, and the tab click pins it open
 * - Becomes a bottom sheet on narrow screens that slides up from the bottom edge
 * - On touch screens a tap or a swipe toward the screen opens it and a swipe back closes it
 * - Outside click and Escape close a pinned panel
 * - Icons use the text color and take their own platform color and glow on hover or focus
 * - Optional labels beside the icons
 * - Mirrors to the opposite edge in RTL, with the tab and the links swapping sides
 */
export const SocialMedia: React.FC<SocialMediaProps> = ({
  links,
  position = "right",
  verticalOffset = "50%",
  size = "md",
  showLabels = false,
  className = "",
}) => {
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [isRTL, setIsRTL] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number; moved: boolean } | null>(null);

  const open = pinned || hovered || focused;
  const side = isRTL ? (position === "left" ? "right" : "left") : position;
  const isLeft = side === "left";
  const px = BUTTON_SIZES[size];

  // Live RTL detection
  useEffect(() => {
    const updateDir = () => setIsRTL(document.documentElement.dir === "rtl");
    updateDir();
    const observer = new MutationObserver(updateDir);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["dir"],
    });
    return () => observer.disconnect();
  }, []);

  // Narrow screen detection
  useEffect(() => {
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Outside click and Escape close the panel
  useEffect(() => {
    if (!pinned) return;

    const onPointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setPinned(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPinned(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pinned]);

  // ============================================
  // SWIPE
  // ============================================
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    swipe.current = { x: e.clientX, y: e.clientY, moved: false };
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const start = swipe.current;
    if (!start) return;

    swipe.current = null;
    const delta = isMobile ? e.clientY - start.y : e.clientX - start.x;
    if (Math.abs(delta) < SWIPE) return;

    start.moved = true;
    swipe.current = start;
    window.setTimeout(() => {
      swipe.current = null;
    }, 0);

    const inward = isMobile ? delta < 0 : isLeft ? delta > 0 : delta < 0;
    setPinned(inward);
  };

  const onHandleClick = useCallback(() => {
    if (swipe.current?.moved) return;
    setPinned((current) => !current);
  }, []);

  // ============================================
  // RENDER
  // ============================================
  const closedShift = isMobile
    ? `translateY(calc(100% - ${HANDLE}px))`
    : isLeft
      ? `translateX(calc(-100% + ${HANDLE}px))`
      : `translateX(calc(100% - ${HANDLE}px))`;

  const edgeRadius = isMobile
    ? "18px 18px 0 0"
    : isLeft
      ? "0 18px 18px 0"
      : "18px 0 0 18px";

  const chevronRotation = isMobile
    ? open
      ? 90
      : -90
    : (isLeft ? open : !open)
      ? 180
      : 0;

  const rootStyle: React.CSSProperties = isMobile
    ? {
        bottom: 0,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
      }
    : {
        top:
          typeof verticalOffset === "number"
            ? `${verticalOffset}px`
            : verticalOffset,
        transform: "translateY(-50%)",
        ...(isLeft ? { left: 0 } : { right: 0 }),
      };

  return (
    <div
      ref={rootRef}
      className={`pointer-events-none fixed z-40 ${className}`}
      style={rootStyle}
    >
      <div
        dir="ltr"
        className="pointer-events-auto flex items-stretch"
        style={{
          direction: "ltr",
          flexDirection: isMobile ? "column" : isLeft ? "row" : "row-reverse",
          alignItems: isMobile ? "center" : undefined,
          maxWidth: isMobile ? "100vw" : undefined,
          transform: open ? "translate(0, 0)" : closedShift,
          transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
          touchAction: isMobile ? "pan-x" : "pan-y",
        }}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
        onFocus={(e) => {
          if ((e.target as HTMLElement).matches(":focus-visible")) {
            setFocused(true);
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setFocused(false);
          }
        }}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          swipe.current = null;
        }}
      >
        {/* Links */}
        <div
          className={`glass flex gap-2 p-2 ${isMobile ? "flex-row flex-wrap justify-center" : "flex-col"}`}
          style={{
            borderRadius: 0,
            order: isMobile ? 2 : undefined,
            paddingBottom: isMobile
              ? "calc(0.5rem + env(safe-area-inset-bottom))"
              : undefined,
          }}
          aria-hidden={!open}
        >
          {links.map((link, index) => {
            const platform =
              link.platform?.toLowerCase() || detectPlatform(link.url);
            const data = PLATFORMS[platform] ?? PLATFORMS.github;
            const color = link.color ?? data.color;
            const label =
              link.label ||
              PLATFORMS[platform]?.name ||
              platform.charAt(0).toUpperCase() + platform.slice(1);

            return (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in new tab)`}
                tabIndex={open ? 0 : -1}
                className="group flex flex-shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--glass-border-strong)] bg-[var(--glass-bg)] !text-[var(--color-text-primary)] no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--c)] hover:!text-[var(--c)] hover:shadow-[0_0_18px_color-mix(in_srgb,var(--c)_40%,transparent)] focus-visible:border-[var(--c)] focus-visible:!text-[var(--c)] focus-visible:shadow-[0_0_18px_color-mix(in_srgb,var(--c)_40%,transparent)]"
                style={
                  {
                    "--c": color,
                    height: px,
                    minWidth: px,
                    paddingInline: showLabels ? 14 : 0,
                  } as React.CSSProperties
                }
              >
                <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center transition-[filter] duration-200 group-hover:[filter:drop-shadow(0_0_6px_var(--c))] group-focus-visible:[filter:drop-shadow(0_0_6px_var(--c))] [&>svg]:h-full [&>svg]:w-full">
                  {link.icon ?? <data.Icon className="h-5 w-5" />}
                </span>
                {showLabels && (
                  <span
                    className="whitespace-nowrap text-xs font-medium text-[var(--color-text-primary)]"
                    dir="auto"
                  >
                    {label}
                  </span>
                )}
              </a>
            );
          })}
        </div>

        {/* Handle */}
        <button
          type="button"
          onClick={onHandleClick}
          aria-expanded={open}
          aria-label={open ? "Close social menu" : "Open social menu"}
          className="glass flex flex-shrink-0 cursor-pointer items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
          style={{
            width: isMobile ? "100%" : HANDLE,
            height: isMobile ? HANDLE : undefined,
            borderRadius: edgeRadius,
            padding: 0,
            order: isMobile ? 1 : undefined,
          }}
        >
          <svg
            className="h-4 w-4"
            style={{
              transform: `rotate(${chevronRotation}deg)`,
              transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

SocialMedia.displayName = "SocialMedia";
export default SocialMedia;
