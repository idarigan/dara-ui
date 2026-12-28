import React, { useEffect, useRef, useState } from "react";
import Button from "../Button/Button";
import { useI18n } from "../LanguageChanger/LanguageChanger";
import { Modal } from "../Modal/Modal";
import { useIsoLayoutEffect } from "../shared/useIsoLayoutEffect";

// ============================================
// TYPES
// ============================================

export interface WelcomeModalOptions {
  /**
   * Modal title, the banner title by default
   */
  title?: string;
  /**
   * Modal message, the banner description by default
   */
  description?: React.ReactNode;
  /**
   * Text of the close button under the message
   */
  dismissText?: string;
  /**
   * Time to wait before the modal opens (ms)
   * @default 800
   */
  delay?: number;
}

export interface AnnouncementBannerProps {
  /**
   * Unique id of the announcement, change it to show a new one again
   */
  id: string;
  /**
   * Banner title
   */
  title: string;
  /**
   * Longer message, shown on wide screens and in the modal
   */
  description?: React.ReactNode;
  /**
   * Small label before the title
   */
  badge?: React.ReactNode;
  /**
   * Full background image, the theme gradient is used when missing or broken
   */
  image?: string;
  /**
   * Link of the action
   */
  href?: string;
  /**
   * Text of the action link
   */
  actionLabel?: string;
  /**
   * Keep the banner pinned to the top of the page while scrolling
   * @default true
   */
  fixed?: boolean;
  /**
   * Show the dismiss button
   * @default true
   */
  dismissible?: boolean;
  /**
   * Callback when the banner is dismissed
   */
  onDismiss?: () => void;
  /**
   * Open a modal on the first visit
   * @default false
   */
  welcomeModal?: boolean | WelcomeModalOptions;
  /**
   * Additional className
   */
  className?: string;
}

// ============================================
// STORAGE
// ============================================

const dismissedKey = (id: string) => `dara-banner-dismissed:${id}`;
const welcomedKey = (id: string) => `dara-banner-welcome:${id}`;

const readFlag = (key: string): boolean => {
  try {
    return localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
};

const writeFlag = (key: string) => {
  try {
    localStorage.setItem(key, "1");
  } catch {
    // storage unavailable
  }
};

// ============================================
// BACKGROUND
// ============================================

// Darkened theme colors keep the white text readable
const themeGradient = `linear-gradient(110deg,
  color-mix(in srgb, var(--color-primary-solid) 80%, var(--color-scrim)),
  color-mix(in srgb, var(--color-secondary) 50%, var(--color-scrim)) 55%,
  color-mix(in srgb, var(--color-accent) 60%, var(--color-scrim)))`;

const shade = "color-mix(in srgb, var(--color-scrim) 55%, transparent)";
const imageShade = `linear-gradient(${shade}, ${shade})`;

// True only after the image has really loaded
const useLoadedImage = (src?: string) => {
  const [loaded, setLoaded] = useState<string>();

  useEffect(() => {
    if (!src) return;

    const image = new Image();
    image.onload = () => setLoaded(src);
    image.src = src;

    return () => {
      image.onload = null;
    };
  }, [src]);

  return src && loaded === src ? src : undefined;
};

// ============================================
// COMPONENT
// ============================================

/**
 * Dara UI AnnouncementBanner - Narrow banner for the top of a website
 *
 * Features:
 * - Full background image with a theme gradient fallback
 * - Badge, title, description and action link
 * - Remembers when it was dismissed
 * - Optional welcome modal on the first visit
 * - Pinned to the top, with its own space above the Navbar
 */
export const AnnouncementBanner: React.FC<AnnouncementBannerProps> = ({
  id,
  title,
  description,
  badge,
  image,
  href,
  actionLabel,
  fixed = true,
  dismissible = true,
  onDismiss,
  welcomeModal = false,
  className = "",
}) => {
  const { t } = useI18n();
  const bannerRef = useRef<HTMLElement>(null);
  const [height, setHeight] = useState(0);
  const loadedImage = useLoadedImage(image);

  const [visible, setVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const modal = typeof welcomeModal === "object" ? welcomeModal : {};
  const hasModal = !!welcomeModal;
  const delay = modal.delay ?? 800;
  const external = !!href && /^https?:\/\//.test(href);

  // Read storage before the first paint to avoid a flash
  useIsoLayoutEffect(() => {
    setVisible(!readFlag(dismissedKey(id)));
  }, [id]);

  // Open the modal once per announcement
  useEffect(() => {
    if (!hasModal || readFlag(welcomedKey(id))) return;

    const timer = setTimeout(() => setModalOpen(true), delay);
    return () => clearTimeout(timer);
  }, [id, hasModal, delay]);

  // Reserve the banner height for the page and other pinned elements
  useIsoLayoutEffect(() => {
    const banner = bannerRef.current;
    if (!visible || !fixed || !banner) return;

    const root = document.documentElement;
    const update = () => {
      setHeight(banner.offsetHeight);
      root.style.setProperty(
        "--dara-banner-offset",
        `${banner.offsetHeight}px`,
      );
    };

    update();

    const observer =
      typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    observer?.observe(banner);

    return () => {
      observer?.disconnect();
      root.style.removeProperty("--dara-banner-offset");
    };
  }, [visible, fixed]);

  const closeModal = () => {
    writeFlag(welcomedKey(id));
    setModalOpen(false);
  };

  const dismiss = () => {
    writeFlag(dismissedKey(id));
    setVisible(false);
    onDismiss?.();
  };

  const background: React.CSSProperties = {
    backgroundImage: loadedImage
      ? `${imageShade}, url("${loadedImage}")`
      : themeGradient,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };

  const actionLink = (extra: string, onClick?: () => void) =>
    href &&
    actionLabel && (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={onClick}
        className={`inline-flex flex-shrink-0 items-center justify-center rounded-full font-sans font-semibold transition-opacity hover:opacity-85 ${extra}`}
      >
        {actionLabel}
      </a>
    );

  const badgePill = badge && (
    <span className="inline-flex flex-shrink-0 items-center rounded-full border border-[color-mix(in_srgb,var(--color-on-media)_35%,transparent)] bg-[color-mix(in_srgb,var(--color-on-media)_15%,transparent)] px-2.5 py-0.5 font-sans text-xs font-semibold text-[var(--color-on-media)]">
      {badge}
    </span>
  );

  return (
    <>
      {/* Banner */}
      {visible && (
        <aside
          ref={bannerRef}
          aria-label={title}
          className={`${fixed ? "fixed inset-x-0 top-0 z-[52]" : "relative"} flex min-h-11 w-full items-center gap-3 px-3 py-2 text-[var(--color-on-media)] ${className}`}
          style={background}
        >
          <div className="flex min-w-0 flex-1 items-center justify-center gap-2 sm:gap-3">
            {badgePill}
            <p className="line-clamp-2 min-w-0 font-sans text-sm font-semibold sm:line-clamp-1">
              {title}
              {description && (
                <span className="hidden font-normal opacity-85 lg:inline">
                  {" · "}
                  {description}
                </span>
              )}
            </p>
            {actionLink(
              "bg-[var(--color-on-media)] px-3 py-1 text-xs !text-[var(--color-scrim)]",
            )}
          </div>

          {dismissible && (
            <button
              type="button"
              onClick={dismiss}
              aria-label={t("banner.dismiss")}
              className="flex h-7 w-7 flex-shrink-0 cursor-pointer items-center justify-center rounded-full text-lg leading-none text-[var(--color-on-media)] transition-colors hover:bg-[color-mix(in_srgb,var(--color-on-media)_20%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-on-media)]"
            >
              &times;
            </button>
          )}
        </aside>
      )}

      {/* Space under the pinned banner */}
      {visible && fixed && <div aria-hidden="true" style={{ height }} />}

      {/* Welcome modal */}
      {hasModal && (
        <Modal
          isOpen={modalOpen}
          onClose={closeModal}
          title={modal.title ?? title}
          closeLabel={t("banner.close")}
          bare
        >
          <div
            className="flex min-h-40 flex-col items-start justify-end gap-3 p-6 text-[var(--color-on-media)]"
            style={background}
          >
            {badgePill}
            <p aria-hidden="true" className="font-sans text-2xl font-bold">
              {modal.title ?? title}
            </p>
          </div>

          <div className="flex flex-col gap-5 p-6">
            {(modal.description ?? description) && (
              <div className="text-justify font-sans text-sm leading-7 text-[var(--color-text-secondary)]">
                {modal.description ?? description}
              </div>
            )}
            <div className="flex flex-wrap items-center justify-end gap-3">
              <Button variant="glass" onClick={closeModal}>
                {modal.dismissText ?? t("banner.close")}
              </Button>
              {actionLink(
                "bg-[var(--color-primary-solid)] px-5 py-2.5 text-sm !text-[var(--color-on-primary)]",
                closeModal,
              )}
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

AnnouncementBanner.displayName = "AnnouncementBanner";
export default AnnouncementBanner;
