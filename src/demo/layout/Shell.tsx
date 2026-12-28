import { Suspense, lazy, useEffect, useMemo, useState } from "react";
import {
  AnnouncementBanner,
  BackToTop,
  EmptyState,
  Footer,
  LanguageChanger,
  Navbar,
  NoiseOverlay,
  PageLoader,
  SearchDialog,
  SearchTrigger,
  SocialMedia,
  ThemeChanger,
  useI18n,
} from "../../index";
import type { NavLink, SearchItem } from "../../index";
import { BackgroundLayer } from "../background/BackgroundLayer";
import { languages, loadDictionary } from "../i18n";
import type { Dictionaries } from "../i18n";
import {
  hrefFor,
  navigate,
  useLinkInterceptor,
  useRoute,
} from "../routing/router";
import {
  findPage,
  firstPage,
  pageGroups,
  pages,
  pageText,
} from "../routing/routes";
import { useBoot } from "../shared/useBoot";
import { DocsLayout } from "./DocsLayout";
import { HomeSkeleton } from "./PageSkeleton";

// ============================================
// NAVIGATION
// ============================================

const HomePage = lazy(() =>
  import("../pages/HomePage").then((module) => ({ default: module.HomePage })),
);

const STORYBOOK_URL = import.meta.env.DEV
  ? "http://localhost:6006"
  : "/storybook/";

const brand = (
  <a
    href="/"
    className="flex gap-2 font-heading font-extrabold text-lg tracking-tight text-gradient-primary"
  >
    <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" className="w-5" />
    DARA UI
  </a>
);

// ============================================
// SHELL
// ============================================

interface ShellProps {
  dictionaries: Dictionaries;
  onLoad: (dictionary: Dictionaries) => void;
}

export function Shell({ dictionaries, onLoad }: ShellProps) {
  const { t, dir, language } = useI18n();
  const loaded = language in dictionaries;
  const fontsReady = useBoot(dir);
  const ready = fontsReady && loaded;
  const path = useRoute();
  const [searchOpen, setSearchOpen] = useState(false);
  const page = findPage(path);

  useLinkInterceptor();

  // Fetch a language the first time it is chosen
  useEffect(() => {
    if (!loaded)
      loadDictionary(language)
        .then(onLoad)
        .catch(() => undefined);
  }, [language, loaded, onLoad]);

  // Fetch the other languages after the first screen
  useEffect(() => {
    const prefetch = () =>
      languages.forEach(({ value }) =>
        loadDictionary(value)
          .then(onLoad)
          .catch(() => undefined),
      );

    const timer = window.setTimeout(prefetch, 3000);
    return () => window.clearTimeout(timer);
  }, [onLoad]);

  const navLinks: NavLink[] = useMemo(
    () =>
      pageGroups.map((group) => ({
        label: t(`demo.site.nav.${group === "guides" ? "docs" : group}`),
        href: hrefFor(firstPage(group).path),
        active: page?.group === group,
      })),
    [t, page],
  );

  const searchItems: SearchItem[] = useMemo(
    () =>
      pages.map((entry) => {
        const text = pageText(t, entry);
        return {
          id: entry.path,
          title: text.title,
          description: text.description,
          category: t(`demo.site.groups.${entry.group}`),
          href: hrefFor(entry.path),
        };
      }),
    [t],
  );

  const footerColumns = useMemo(
    () => [
      ...pageGroups.map((group) => ({
        title: t(`demo.site.groups.${group}`),
        links: pages
          .filter((entry) => entry.group === group)
          .map((entry) => ({
            label: pageText(t, entry).title,
            href: hrefFor(entry.path),
          })),
      })),
      {
        title: t("demo.footer.project"),
        links: [
          {
            label: "GitHub",
            href: "https://github.com/idarigan",
            external: true,
          },
          {
            label: "Storybook",
            href: STORYBOOK_URL,
            external: true,
          },
        ],
      },
    ],
    [t],
  );

  return (
    <>
      {/* Boot */}
      <PageLoader
        isLoading={!ready}
        shape="ring"
        showBrand
        blur={false}
        minDuration={350}
      />

      {/* Effects */}
      <NoiseOverlay />
      <BackgroundLayer />

      {/* Search */}
      <SearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        items={searchItems}
        recent={searchItems.slice(0, 4)}
        navigate={navigate}
      />

      {/* Announcement */}
      {ready && (
        <AnnouncementBanner
          id="banner-launch"
          badge={t("demo.banner.badge")}
          title={t("demo.banner.title")}
          description={t("demo.banner.description")}
          href={hrefFor(firstPage("components").path)}
          actionLabel={t("demo.banner.action")}
          welcomeModal
        />
      )}

      {/* Navbar */}
      <Navbar
        brand={brand}
        links={navLinks}
        showSearch={false}
        showLanguageChanger
        languageChanger={<LanguageChanger iconOnly />}
        languageChangerMobile={<LanguageChanger iconOnly openUpward />}
        showThemeChanger
        themeChanger={<ThemeChanger iconOnly />}
        themeChangerMobile={<ThemeChanger iconOnly openUpward />}
        rightContent={
          <SearchTrigger compact onClick={() => setSearchOpen(true)} />
        }
        drawerTop={
          <SearchTrigger
            className="w-full"
            onClick={() => setSearchOpen(true)}
          />
        }
      />

      <main className="relative z-10 overflow-x-clip">
        {path === "" ? (
          <Suspense fallback={<HomeSkeleton />}>
            <HomePage />
          </Suspense>
        ) : page ? (
          <DocsLayout page={page} />
        ) : (
          <div className="mx-auto max-w-3xl px-4 pt-24">
            <EmptyState variant="notFound" fullPage homeHref={hrefFor("")} />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        brand={brand}
        tagline={t("demo.hero.subtitle")}
        columns={footerColumns}
        bottomBar={<>{t("demo.footer.rights")}</>}
        search={
          <SearchTrigger
            className="w-full justify-start"
            onClick={() => setSearchOpen(true)}
          />
        }
      />

      <SocialMedia
        links={[
          { platform: "github", url: "https://github.com/idarigan" },
          { platform: "discord", url: "https://discord.gg/dara-ui" },
          { platform: "youtube", url: "https://youtube.com/@dara-ui" },
          { platform: "bale", url: "https://ble.ir" },
          { platform: "rubika", url: "https://rubika.ir" },
          { platform: "soroush", url: "https://splus.ir" },
        ]}
        position="right"
        size="md"
      />

      <BackToTop label={t("demo.backToTop")} />
    </>
  );
}
