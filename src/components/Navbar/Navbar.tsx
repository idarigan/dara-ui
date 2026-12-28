import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { Input } from "../Input/Input";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export interface NavLink {
  label: string;
  href: string;
  icon?: React.ReactNode;
  active?: boolean;
  subLinks?: NavLink[];
}

export interface NavbarProps {
  brand?: React.ReactNode;
  links?: NavLink[];
  /**
   * Show the more button with the secondary links
   */
  showSecondaryNav?: boolean;
  secondaryLinks?: NavLink[];
  showSearch?: boolean;
  searchPlaceholder?: string;
  onSearch?: (query: string) => void;
  showLanguageChanger?: boolean;
  showThemeChanger?: boolean;
  languageChanger?: React.ReactNode;
  themeChanger?: React.ReactNode;
  languageChangerMobile?: React.ReactNode;
  themeChangerMobile?: React.ReactNode;
  /**
   * Content on the end side of the bar, shown on every screen size
   */
  rightContent?: React.ReactNode;
  /**
   * Content at the top of the mobile menu, under the header and above the links
   * Tapping it closes the menu
   */
  drawerTop?: React.ReactNode;
  className?: string;
  /**
   * Enable IntersectionObserver-based scroll-spy.
   * Each link's `href` (e.g. "#about") is observed; the section closest to
   * the top of the viewport becomes active.
   * @default false
   */
  scrollSpy?: boolean;
  /**
   * Offset from viewport top (px) where a section is considered "active"
   * @default 140
   */
  scrollSpyOffset?: number;
  /**
   * Called with the currently-active section id whenever it changes
   */
  onActiveChange?: (id: string) => void;
  /**
   * Fade the bar out when at least half of the footer's height is visible
   * or the footer covers at least 70% of the viewport
   * Pass a CSS selector to watch another element, the last match is used
   * @default true
   */
  hideNearFooter?: boolean | string;
}

// ============================================
// GLASS SURFACES
// ============================================

const glassSurface: React.CSSProperties = {
  background:
    "linear-gradient(145deg, color-mix(in srgb, var(--color-bg-elevated) 82%, transparent), color-mix(in srgb, var(--color-bg-tertiary) 55%, transparent))",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  border: "1px solid var(--glass-border-strong)",
  boxShadow:
    "0 8px 26px color-mix(in srgb, var(--shadow-color) 16%, transparent), inset 0 1px 0 var(--glass-highlight)",
};

const glassSurfaceMerged: React.CSSProperties = {
  ...glassSurface,
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  boxShadow:
    "0 12px 34px color-mix(in srgb, var(--shadow-color) 20%, transparent), inset 0 1px 0 var(--glass-highlight)",
};

const SurfaceLayer: React.FC<{
  visible: boolean;
  style: React.CSSProperties;
}> = ({ visible, style }) => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 rounded-[inherit]"
    style={{
      ...style,
      opacity: visible ? 1 : 0,
      visibility: visible ? "visible" : "hidden",
      transition: visible
        ? "opacity 300ms ease, visibility 0s"
        : "opacity 300ms ease, visibility 0s linear 300ms",
    }}
  />
);

const SearchIconSvg = () => (
  <svg
    className="h-4 w-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

// ============================================
// GLIDE HOVER
// ============================================

interface GlidePillState {
  left: number;
  top: number;
  width: number;
  height: number;
  visible: boolean;
  animate: boolean;
}

const useGlide = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<GlidePillState>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    visible: false,
    animate: false,
  });

  const show = useCallback(
    (e: React.MouseEvent<HTMLElement> | React.FocusEvent<HTMLElement>) => {
      const el = e.currentTarget;
      const next = {
        left: el.offsetLeft,
        top: el.offsetTop,
        width: el.offsetWidth,
        height: el.offsetHeight,
      };
      setPill((prev) => ({ ...next, visible: true, animate: prev.visible }));
    },
    [],
  );

  const hide = useCallback(() => {
    setPill((prev) => ({ ...prev, visible: false, animate: false }));
  }, []);

  return { ref, pill, show, hide };
};

const GlidePill: React.FC<{ pill: GlidePillState }> = ({ pill }) => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute rounded-full"
    style={{
      left: pill.left,
      top: pill.top,
      width: pill.width,
      height: pill.height,
      opacity: pill.visible ? 1 : 0,
      background:
        "color-mix(in srgb, var(--color-bg-elevated) 70%, transparent)",
      border: "1px solid var(--glass-border-strong)",
      boxShadow: "inset 0 1px 0 var(--glass-highlight)",
      transition: pill.animate
        ? "left 320ms cubic-bezier(0.22, 1, 0.36, 1), top 320ms cubic-bezier(0.22, 1, 0.36, 1), width 320ms cubic-bezier(0.22, 1, 0.36, 1), height 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease"
        : "opacity 180ms ease",
    }}
  />
);

export const Navbar: React.FC<NavbarProps> = ({
  brand,
  links = [],
  showSecondaryNav = false,
  secondaryLinks = [],
  showSearch = true,
  searchPlaceholder = "Search...",
  onSearch,
  showLanguageChanger = false,
  showThemeChanger = false,
  languageChanger,
  themeChanger,
  languageChangerMobile,
  themeChangerMobile,
  rightContent,
  drawerTop,
  className = "",
  scrollSpy = false,
  scrollSpyOffset = 140,
  onActiveChange,
  hideNearFooter = true,
}) => {
  const { t } = useI18n();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [hidden, setHidden] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  const primaryGlide = useGlide();

  // RTL detection
  const isRTL =
    typeof document !== "undefined" && document.documentElement.dir === "rtl";

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Merge on the very first scroll event, no debounce
  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // ============================================
  // FOOTER
  // ============================================
  useEffect(() => {
    if (!hideNearFooter || typeof window === "undefined") return;

    const selector =
      typeof hideNearFooter === "string" ? hideNearFooter : "footer";
    let raf = 0;

    const measure = () => {
      raf = 0;
      const all = document.querySelectorAll<HTMLElement>(selector);
      const el = all[all.length - 1];
      let next = false;

      if (el && getComputedStyle(el).position !== "fixed") {
        const rect = el.getBoundingClientRect();
        const viewport = window.innerHeight;
        const visible = Math.max(
          0,
          Math.min(rect.bottom, viewport) - Math.max(rect.top, 0),
        );

        next =
          rect.height > 0 &&
          (visible / rect.height >= 0.5 || visible / viewport >= 0.7);
      }

      setHidden(next);
      if (next) setIsMoreOpen(false);
    };

    const request = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);

    const observer = new ResizeObserver(request);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      observer.disconnect();
      setHidden(false);
    };
  }, [hideNearFooter]);

  // ============================================
  // SCROLL SPY
  // ============================================
  useEffect(() => {
    if (!scrollSpy || typeof window === "undefined") return;

    // Collect all sections referenced by nav links (#id)
    const sectionIds = links
      .map((link) => link.href.replace(/^#/, ""))
      .filter(Boolean);

    if (sectionIds.length === 0) return;

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    // Track visibility ratios for all sections; the most-visible section wins
    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id;
          ratios.set(id, entry.intersectionRatio);
        });

        // Find the section with the highest intersection ratio that's
        // currently above the scrollSpyOffset line
        let best: { id: string; score: number } | null = null;

        sections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          const ratio = ratios.get(section.id) ?? 0;

          // Section must be at or below the navbar and visible
          if (rect.bottom < scrollSpyOffset) return;
          if (rect.top > window.innerHeight) return;

          // Score prioritizes sections whose top is closest to the offset line
          const distanceFromOffset = Math.abs(rect.top - scrollSpyOffset);
          const score = ratio * 1000 - distanceFromOffset;

          if (!best || score > best.score) {
            best = { id: section.id, score };
          }
        });

        if (best && (best as { id: string }).id !== activeSection) {
          const nextId = (best as { id: string }).id;
          setActiveSection(nextId);
          onActiveChange?.(nextId);
        }
      },
      {
        rootMargin: `-${scrollSpyOffset}px 0px -50% 0px`,
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [scrollSpy, scrollSpyOffset, links, activeSection, onActiveChange]);

  // Escape closes mobile menu
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isMobileMenuOpen]);

  // Outside click and Escape close the more menu
  useEffect(() => {
    if (!isMoreOpen) return;

    const handlePointer = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMoreOpen(false);
    };

    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isMoreOpen]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (isSearchExpanded && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchExpanded]);

  const handleSearchSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (searchQuery.trim() && onSearch) {
        onSearch(searchQuery);
      }
    },
    [searchQuery, onSearch],
  );

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const toggleSearch = useCallback(() => {
    setIsSearchExpanded((prev) => !prev);
    if (!isSearchExpanded) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [isSearchExpanded]);

  const handleSearchBlur = useCallback(() => {
    if (isMobile && !searchQuery) {
      setIsSearchExpanded(false);
    }
  }, [isMobile, searchQuery]);

  const handleLinkClick = useCallback(() => {
    setIsMobileMenuOpen(false);
    setIsMoreOpen(false);
  }, []);

  // Compute link.active dynamically when scrollSpy is on
  const isLinkActive = useCallback(
    (link: NavLink) => {
      if (!scrollSpy) return !!link.active;
      const id = link.href.replace(/^#/, "");
      return id !== "" && id === activeSection;
    },
    [scrollSpy, activeSection],
  );

  const defaultBrand = useMemo(
    () => (
      <span
        className="font-heading font-bold text-lg tracking-tight"
        style={{
          background: "var(--gradient-primary)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        DARA UI
      </span>
    ),
    [],
  );

  const renderBrand = useCallback(() => {
    if (brand) {
      if (typeof brand === "string") {
        return (
          <span className="font-heading font-bold text-lg tracking-tight text-[var(--color-text-primary)]">
            {brand}
          </span>
        );
      }
      return brand;
    }
    return defaultBrand;
  }, [brand, defaultBrand]);

  const hasMore = showSecondaryNav && secondaryLinks.length > 0;
  const hasChangers = showLanguageChanger || showThemeChanger;
  const hasDrawerTop = !!drawerTop || showSearch;

  // The menu button stands alone on small screens
  const isPlainToggle = !isScrolled && !showSearch && !rightContent;

  return (
    <>
      {/* MAIN NAVBAR */}
      <nav
        className={`fixed top-[calc(0.75rem+var(--dara-banner-offset,0px))] left-0 right-0 z-50 px-4 pointer-events-none ${className}`}
        aria-hidden={hidden || undefined}
        {...(hidden ? ({ inert: "" } as Record<string, string>) : {})}
        style={{
          opacity: hidden ? 0 : 1,
          transform: hidden ? "translateY(-14px)" : "none",
          visibility: hidden ? "hidden" : "visible",
          transition: hidden
            ? "opacity 400ms ease, transform 400ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s linear 400ms"
            : "opacity 400ms ease, transform 400ms cubic-bezier(0.22, 1, 0.36, 1), visibility 0s",
        }}
      >
        <div
          className="relative mx-auto flex items-center justify-between gap-2.5 p-1.5 rounded-full pointer-events-auto"
          style={{
            maxWidth: "1800px",
            width: isScrolled ? "min(960px, 100%)" : "100%",
            transition: "width 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Merged pill surface */}
          <SurfaceLayer visible={isScrolled} style={glassSurfaceMerged} />

          {/* LEFT capsule - brand */}
          <div className="relative flex-shrink-0 flex items-center rounded-full px-5 min-h-12">
            <SurfaceLayer visible={!isScrolled} style={glassSurface} />
            <a
              href="/"
              className="relative z-[1] block"
              onClick={handleLinkClick}
            >
              {renderBrand()}
            </a>
          </div>

          {/* RIGHT capsule - links + controls */}
          <div className="relative flex items-center rounded-full px-2 md:px-3 py-1.5 min-h-12">
            <SurfaceLayer visible={!isScrolled} style={glassSurface} />

            <div className="relative z-[1] flex items-center gap-1">
              {/* Desktop links */}
              <div
                ref={primaryGlide.ref}
                className="relative hidden md:flex items-center gap-1"
                onMouseLeave={primaryGlide.hide}
                onBlur={primaryGlide.hide}
              >
                <GlidePill pill={primaryGlide.pill} />
                {links.map((link, index) => {
                  const active = isLinkActive(link);
                  return (
                    <a
                      key={index}
                      href={link.href}
                      className={`
                        relative z-[1]
                        px-4 py-1.5 rounded-full text-sm font-medium
                        transition-all duration-180
                        flex items-center gap-2
                        ${
                          active
                            ? "bg-[var(--color-primary-solid)] !text-[var(--color-on-primary)] shadow-[var(--shadow-glow-primary)] hover:bg-[var(--color-primary-hover)]"
                            : "!text-[var(--color-text-secondary)] hover:!text-[var(--color-text-primary)]"
                        }
                      `}
                      onClick={handleLinkClick}
                      onMouseEnter={primaryGlide.show}
                      onFocus={primaryGlide.show}
                    >
                      {link.icon && (
                        <span className="flex-shrink-0">{link.icon}</span>
                      )}
                      {link.label}
                    </a>
                  );
                })}
              </div>

              {/* Right-side controls */}
              <div className="flex items-center gap-2 justify-end md:ms-2">
                {/* Search - Desktop */}
                {showSearch && !isMobile && (
                  <form onSubmit={handleSearchSubmit} className="relative">
                    <Input
                      ref={searchInputRef}
                      type="search"
                      placeholder={searchPlaceholder}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      size="sm"
                      className="w-44 lg:w-56"
                      leftIcon={<SearchIconSvg />}
                    />
                  </form>
                )}

                {/* Search - Mobile expandable */}
                {showSearch && isMobile && (
                  <div
                    className={`
                      flex items-center transition-all duration-300 ease-[var(--ease-in-out)]
                      ${isSearchExpanded ? "w-40" : "w-8"}
                    `}
                  >
                    {isSearchExpanded && (
                      <form
                        onSubmit={handleSearchSubmit}
                        className="w-full mr-1"
                      >
                        <Input
                          ref={searchInputRef}
                          type="search"
                          placeholder={searchPlaceholder}
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          onBlur={handleSearchBlur}
                          size="sm"
                          className="w-full"
                        />
                      </form>
                    )}
                    <button
                      onClick={toggleSearch}
                      className="glass glass-control flex h-8 w-8 flex-shrink-0 items-center justify-center"
                      aria-label={
                        isSearchExpanded ? "Close search" : "Open search"
                      }
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        {isSearchExpanded ? (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18L18 6M6 6l12 12"
                          />
                        ) : (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                          />
                        )}
                      </svg>
                    </button>
                  </div>
                )}

                {/* Language & Theme - ONLY on desktop */}
                {!isMobile && showLanguageChanger && languageChanger}
                {!isMobile && showThemeChanger && themeChanger}

                {/* More - Desktop */}
                {hasMore && !isMobile && (
                  <div ref={moreRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setIsMoreOpen((open) => !open)}
                      aria-expanded={isMoreOpen}
                      aria-haspopup="menu"
                      aria-label={t("navbar.more")}
                      className="glass glass-control flex h-10 w-10 items-center justify-center"
                    >
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <circle cx="5" cy="12" r="1.8" />
                        <circle cx="12" cy="12" r="1.8" />
                        <circle cx="19" cy="12" r="1.8" />
                      </svg>
                    </button>
                    <div
                      role="menu"
                      aria-hidden={!isMoreOpen}
                      className={`absolute end-0 top-full mt-3 flex min-w-44 flex-col gap-0.5 rounded-[var(--radius-md)] p-1.5 transition-all duration-200 ${
                        isMoreOpen
                          ? "visible translate-y-0 opacity-100"
                          : "pointer-events-none invisible -translate-y-1 opacity-0"
                      }`}
                      style={glassSurfaceMerged}
                    >
                      {secondaryLinks.map((link, index) => {
                        const external = /^https?:\/\//.test(link.href);

                        return (
                          <a
                            key={index}
                            href={link.href}
                            role="menuitem"
                            target={external ? "_blank" : undefined}
                            rel={external ? "noopener noreferrer" : undefined}
                            tabIndex={isMoreOpen ? 0 : -1}
                            onClick={handleLinkClick}
                            className={`flex items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                              link.active
                                ? "bg-[var(--color-primary-solid)] !text-[var(--color-on-primary)]"
                                : "!text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-elevated)] hover:!text-[var(--color-text-primary)]"
                            }`}
                          >
                            {link.icon && (
                              <span className="flex-shrink-0">{link.icon}</span>
                            )}
                            {link.label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Right Content */}
                {rightContent}

                {/* Hamburger - Mobile only */}
                <button
                  onClick={toggleMobileMenu}
                  className={`${
                    isPlainToggle
                      ? "cursor-pointer rounded-full text-[var(--color-text-primary)]"
                      : "glass glass-control"
                  } md:hidden relative flex h-10 w-10 flex-shrink-0 items-center justify-center`}
                  aria-label="Toggle menu"
                  aria-expanded={isMobileMenuOpen}
                >
                  <span
                    className={`absolute block w-5 h-0.5 rounded-full bg-current transition-all duration-300 ease-[var(--ease-in-out)] ${
                      isMobileMenuOpen ? "rotate-45" : "-translate-y-1.5"
                    }`}
                  />
                  <span
                    className={`absolute block w-5 h-0.5 rounded-full bg-current transition-all duration-300 ease-[var(--ease-in-out)] ${
                      isMobileMenuOpen ? "opacity-0 scale-0" : "opacity-100"
                    }`}
                  />
                  <span
                    className={`absolute block w-5 h-0.5 rounded-full bg-current transition-all duration-300 ease-[var(--ease-in-out)] ${
                      isMobileMenuOpen ? "-rotate-45" : "translate-y-1.5"
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE OVERLAY */}
      <div
        className={`
          fixed inset-0 z-[55]
          bg-[color-mix(in_srgb,var(--color-scrim)_70%,transparent)]
          transition-opacity duration-300 ease-[var(--ease-in-out)]
          md:hidden
          ${isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
        onClick={toggleMobileMenu}
        aria-hidden="true"
      />

      {/* MOBILE DRAWER - RTL AWARE */}
      <div
        ref={mobileMenuRef}
        className={`
          fixed top-0 z-[60]
          ${isRTL ? "left-0 rounded-r-[var(--radius-large)]" : "right-0 rounded-l-[var(--radius-large)]"}
          w-80 max-w-[85vw] h-full
          bg-[var(--color-bg-secondary)]
          border-l border-[var(--color-border-primary)]
          shadow-[var(--shadow-float)]
          md:hidden
          flex flex-col
        `}
        style={{
          transform: isMobileMenuOpen
            ? "translateX(0)"
            : isRTL
              ? "translateX(-100%)"
              : "translateX(100%)",
          visibility: isMobileMenuOpen ? "visible" : "hidden",
          transition: isMobileMenuOpen
            ? "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), visibility 0s"
            : "transform 0.35s cubic-bezier(0.4, 0, 0.2, 1), visibility 0s linear 0.35s",
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-5 border-b border-[var(--color-border-primary)]">
          <a href="/" className="block" onClick={handleLinkClick}>
            {renderBrand()}
          </a>
          <button
            onClick={toggleMobileMenu}
            className="glass glass-control flex h-9 w-9 items-center justify-center"
            aria-label="Close menu"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Drawer Search */}
        {hasDrawerTop && (
          <div className="flex flex-col gap-3 px-4 pt-4">
            {drawerTop && <div onClick={handleLinkClick}>{drawerTop}</div>}
            {showSearch && (
              <form onSubmit={handleSearchSubmit}>
                <Input
                  type="search"
                  placeholder={searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  size="sm"
                  className="w-full"
                  leftIcon={<SearchIconSvg />}
                />
              </form>
            )}
          </div>
        )}

        {/* Drawer Links */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {links.map((link, index) => {
            const active = isLinkActive(link);
            return (
              <a
                key={index}
                href={link.href}
                className={`
                  flex items-center gap-3 px-4 py-3.5 rounded-[var(--radius-md)]
                  transition-all duration-180
                  ${
                    active
                      ? "bg-[var(--color-primary-solid)] !text-[var(--color-on-primary)] shadow-[var(--shadow-glow-primary)]"
                      : "!text-[var(--color-text-secondary)] hover:!text-[var(--color-text-primary)] hover:bg-[var(--color-bg-elevated)]/30"
                  }
                `}
                onClick={handleLinkClick}
              >
                {link.icon && (
                  <span className="flex-shrink-0">{link.icon}</span>
                )}
                <span className="font-medium">{link.label}</span>
              </a>
            );
          })}

          {hasMore && (
            <div className="mt-6 pt-4 border-t border-[var(--color-border-primary)] space-y-1">
              <p
                className="text-[10px] uppercase tracking-wider text-[var(--color-text-tertiary)] font-mono px-4 mb-2"
                dir="auto"
              >
                {t("navbar.more")}
              </p>
              {secondaryLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-[var(--radius-md)]
                    transition-all duration-180
                    ${
                      link.active
                        ? "bg-[var(--color-primary-solid)] !text-[var(--color-on-primary)]"
                        : "!text-[var(--color-text-secondary)] hover:!text-[var(--color-text-primary)] hover:bg-[var(--color-bg-elevated)]/30"
                    }
                  `}
                  onClick={handleLinkClick}
                >
                  {link.icon && (
                    <span className="flex-shrink-0">{link.icon}</span>
                  )}
                  <span className="font-medium">{link.label}</span>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer - Language & Theme */}
        {hasChangers && (
          <div className="flex items-center justify-center gap-3 p-4 border-t border-[var(--color-border-primary)]">
            {showLanguageChanger && (languageChangerMobile || languageChanger)}
            {showThemeChanger && (themeChangerMobile || themeChanger)}
          </div>
        )}
      </div>
    </>
  );
};

Navbar.displayName = "Navbar";
export default Navbar;
