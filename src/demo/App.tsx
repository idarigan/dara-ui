import { Suspense, lazy, useMemo, useState } from "react";
import {
  BackToTop,
  EmptyState,
  Footer,
  I18nProvider,
  LanguageChanger,
  Navbar,
  NoiseOverlay,
  PageLoader,
  PageLoaderProvider,
  SearchDialog,
  SearchTrigger,
  SocialMedia,
  ThemeChanger,
  ThemeProvider,
  ToastProvider,
  translations,
  useI18n,
} from "../index";
import type { LanguageOption, NavLink, SearchItem } from "../index";
import { BackgroundLayer, BackgroundProvider } from "./background";
import { blogTranslations } from "./blogTranslations";
import { carouselTranslations } from "./carouselTranslations";
import { demoTranslations } from "./demoTranslations";
import { DocsLayout } from "./DocsLayout";
import { engagementTranslations } from "./engagementTranslations";
import { HomeSkeleton } from "./PageSkeleton";
import { useBoot } from "./useBoot";
import { hrefFor, navigate, useLinkInterceptor, useRoute } from "./router";
import { findPage, firstPage, pageGroups, pages, pageText } from "./routes";
import { siteTranslations } from "./siteTranslations";

// ============================================
// NAVIGATION
// ============================================

const HomePage = lazy(() =>
  import("./pages/HomePage").then((module) => ({ default: module.HomePage })),
);

const STORYBOOK_URL = import.meta.env.DEV
  ? "http://localhost:6006"
  : "/storybook/";

const brand = (
  <a
    href="/"
    className="flex gap-2 font-heading font-extrabold text-lg tracking-tight text-gradient-primary"
  >
    <img src="/public/logo.svg" className="w-5" />
    DARA UI
  </a>
);

// ============================================
// TRANSLATIONS
// ============================================

type DemoBranch = { demo: Record<string, unknown> };

const mergeLanguage = (library: object, ...parts: DemoBranch[]) => ({
  ...library,
  demo: parts.reduce<Record<string, unknown>>(
    (merged, part) => ({
      ...merged,
      ...part.demo,
      sections: {
        ...(merged.sections as object | undefined),
        ...(part.demo.sections as object),
      },
    }),
    {},
  ),
});

const appTranslations = {
  en: mergeLanguage(
    translations.en,
    demoTranslations.en,
    blogTranslations.en,
    engagementTranslations.en,
    siteTranslations.en,
    carouselTranslations.en,
  ),
  fa: mergeLanguage(
    translations.fa,
    demoTranslations.fa,
    blogTranslations.fa,
    engagementTranslations.fa,
    siteTranslations.fa,
    carouselTranslations.fa,
  ),
  fr: mergeLanguage(
    translations.fr,
    demoTranslations.fr,
    blogTranslations.fr,
    engagementTranslations.fr,
    siteTranslations.fr,
    carouselTranslations.fr,
  ),
};

// ============================================
// LANGUAGES
// ============================================

const languages: LanguageOption[] = [
  { value: "fa", label: "فارسی", dir: "rtl" },
  { value: "en", label: "English", dir: "ltr" },
  { value: "fr", label: "Français", dir: "ltr" },
];

// ============================================
// SHELL
// ============================================

function Shell() {
  const { t, dir } = useI18n();
  const ready = useBoot(dir);
  const path = useRoute();
  const [searchOpen, setSearchOpen] = useState(false);
  const page = findPage(path);

  useLinkInterceptor();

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
        ]}
        position="left"
        size="md"
      />

      <BackToTop label={t("demo.backToTop")} />
    </>
  );
}

// ============================================
// APP
// ============================================

function App() {
  return (
    <ToastProvider>
      <I18nProvider
        translations={appTranslations}
        languages={languages}
        defaultLanguage="fa"
      >
        <ThemeProvider defaultTheme="nightfall">
          <BackgroundProvider>
            <PageLoaderProvider>
              <Shell />
            </PageLoaderProvider>
          </BackgroundProvider>
        </ThemeProvider>
      </I18nProvider>
    </ToastProvider>
  );
}

export default App;
