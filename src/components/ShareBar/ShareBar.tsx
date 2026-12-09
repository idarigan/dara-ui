import React, { useEffect, useRef, useState } from "react";
import { IconButton } from "../IconButton/IconButton";
import { Tooltip } from "../Tooltip/Tooltip";
import {
  CheckIcon,
  LinkIcon,
  LinkedinIcon,
  ShareIcon,
  TelegramIcon,
  XTwitterIcon,
} from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";
import { useOptionalToast } from "../Toast";
import { copyText } from "../shared/copyText";

export type SharePlatform = "x" | "linkedin" | "telegram" | "copy" | "native";

export interface ShareBarProps {
  /**
   * Link to share, defaults to the current page
   */
  url?: string;
  /**
   * Post title, used as the share text
   */
  title?: string;
  /**
   * Extra text added to the share message
   */
  text?: string;
  /**
   * Buttons to show, in order
   * The native share button only appears on devices that support it
   * @default ["x", "linkedin", "telegram", "copy"]
   */
  platforms?: SharePlatform[];
  /**
   * Direction of the bar
   * @default "horizontal"
   */
  layout?: "horizontal" | "vertical";
  /**
   * Button style
   * @default "glass"
   */
  variant?: "glass" | "ghost" | "solid" | "outline";
  /**
   * Button size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Show text next to the icons
   * @default false
   */
  showLabels?: boolean;
  /**
   * Heading above the buttons, pass false to hide it
   */
  label?: React.ReactNode;
  /**
   * Callback after a share action was started
   */
  onShare?: (platform: SharePlatform, url: string) => void;
  /**
   * Additional className
   */
  className?: string;
}

// ============================================
// HELPERS
// ============================================

const buildUrl = (
  platform: "x" | "linkedin" | "telegram",
  url: string,
  message: string,
) => {
  const link = encodeURIComponent(url);
  const text = encodeURIComponent(message);

  switch (platform) {
    case "x":
      return `https://twitter.com/intent/tweet?url=${link}&text=${text}`;
    case "linkedin":
      return `https://www.linkedin.com/sharing/share-offsite/?url=${link}`;
    default:
      return `https://t.me/share/url?url=${link}&text=${text}`;
  }
};

const canShareNatively = () =>
  typeof navigator !== "undefined" && typeof navigator.share === "function";

/**
 * Dara UI ShareBar - Share buttons for X, LinkedIn, Telegram, native share and copy link
 *
 * Features:
 * - Share links that open in a new tab with the post url and title filled in
 * - Copy link with a toast when a ToastProvider exists, otherwise an inline check mark
 * - Clipboard fallback for browsers that block the clipboard API
 * - Native share sheet on devices that support it
 * - Horizontal or vertical layout, icon only with tooltips or with labels
 * - Translated labels and a share callback
 */
export const ShareBar: React.FC<ShareBarProps> = ({
  url,
  title,
  text,
  platforms = ["x", "linkedin", "telegram", "copy"],
  layout = "horizontal",
  variant = "glass",
  size = "md",
  showLabels = false,
  label,
  onShare,
  className = "",
}) => {
  const { t } = useI18n();
  const toast = useOptionalToast();
  const [copied, setCopied] = useState(false);
  const [native, setNative] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setNative(canShareNatively());
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const currentUrl = () =>
    url ?? (typeof window !== "undefined" ? window.location.href : "");
  const message = [title, text].filter(Boolean).join(" - ");

  const handleCopy = async () => {
    const link = currentUrl();
    const done = await copyText(link);

    if (done) {
      toast?.success(t("share.copied"));
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
      onShare?.("copy", link);
    } else {
      toast?.error(t("share.copyFailed"));
    }
  };

  const handleNative = async () => {
    const link = currentUrl();

    try {
      await navigator.share({ url: link, title, text });
      onShare?.("native", link);
    } catch {
      // share sheet dismissed
    }
  };

  const items = platforms.filter((p) => p !== "native" || native);
  const heading = label === undefined ? t("share.title") : label;
  const iconClass = "h-full w-full";

  const render = (platform: SharePlatform) => {
    const common = { variant, size } as const;

    switch (platform) {
      case "x":
      case "linkedin":
      case "telegram": {
        const names = {
          x: t("share.x"),
          linkedin: t("share.linkedin"),
          telegram: t("share.telegram"),
        };
        const icons = {
          x: <XTwitterIcon className={iconClass} />,
          linkedin: <LinkedinIcon className={iconClass} />,
          telegram: <TelegramIcon className={iconClass} />,
        };
        const full = t("share.shareOn", { platform: names[platform] });

        return (
          <IconButton
            {...common}
            href={buildUrl(platform, currentUrl(), message)}
            target="_blank"
            label={full}
            icon={icons[platform]}
            onClick={() => onShare?.(platform, currentUrl())}
          >
            {showLabels ? names[platform] : undefined}
          </IconButton>
        );
      }
      case "copy":
        return (
          <IconButton
            {...common}
            color={copied ? "success" : "primary"}
            label={t("share.copy")}
            icon={copied ? <CheckIcon /> : <LinkIcon />}
            onClick={handleCopy}
          >
            {showLabels ? t("share.copy") : undefined}
          </IconButton>
        );
      default:
        return (
          <IconButton
            {...common}
            label={t("share.native")}
            icon={<ShareIcon />}
            onClick={handleNative}
          >
            {showLabels ? t("share.native") : undefined}
          </IconButton>
        );
    }
  };

  const tooltipText = (platform: SharePlatform) =>
    ({
      x: t("share.x"),
      linkedin: t("share.linkedin"),
      telegram: t("share.telegram"),
      copy: copied ? t("share.copied") : t("share.copy"),
      native: t("share.native"),
    })[platform];

  return (
    <div
      className={`flex gap-3 ${layout === "vertical" ? "flex-col items-start" : "flex-col"} ${className}`}
    >
      {heading !== false && heading !== null && (
        <p
          className="font-heading text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]"
          dir="auto"
        >
          {heading}
        </p>
      )}
      <div
        className={`flex gap-2 ${layout === "vertical" ? "flex-col" : "flex-wrap items-center"}`}
      >
        {items.map((platform) => {
          const button = render(platform);

          return showLabels ? (
            <React.Fragment key={platform}>{button}</React.Fragment>
          ) : (
            <Tooltip
              key={platform}
              content={tooltipText(platform)}
              placement={layout === "vertical" ? "right" : "top"}
            >
              {button}
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
};

ShareBar.displayName = "ShareBar";
export default ShareBar;
