import type { ReactNode } from "react";
import {
  AnalyticsIcon,
  BellIcon,
  Button,
  Card,
  ChartBarIcon,
  CheckIcon,
  ChevronRightIcon,
  CodeBlock,
  DocsIcon,
  FolderIcon,
  GlobeIcon,
  GradientRing,
  HeartIcon,
  PackageIcon,
  RocketIcon,
  SparkleIcon,
  SunIcon,
  useI18n,
  version,
} from "../../index";
import { BackgroundControls } from "../background/BackgroundControls";
import { hrefFor } from "../routing/router";
import { firstPage, pages, pageText } from "../routing/routes";

// ============================================
// ICONS
// ============================================

const iconClass = "h-5 w-5";

const pageIcons: Record<string, ReactNode> = {
  actions: <RocketIcon className={iconClass} />,
  forms: <CheckIcon className={iconClass} />,
  display: <ChartBarIcon className={iconClass} />,
  feedback: <BellIcon className={iconClass} />,
  cards: <PackageIcon className={iconClass} />,
  blog: <DocsIcon className={iconClass} />,
  engagement: <HeartIcon className={iconClass} />,
  carousel: <ChevronRightIcon className={`${iconClass} rtl:-scale-x-100`} />,
  layout: <FolderIcon className={iconClass} />,
  effects: <SparkleIcon className={iconClass} />,
  "blog-post": <DocsIcon className={iconClass} />,
  dashboard: <AnalyticsIcon className={iconClass} />,
  landing: <RocketIcon className={iconClass} />,
};

const features = [
  { key: "glass", icon: <SparkleIcon className={iconClass} /> },
  { key: "themes", icon: <SunIcon className={iconClass} /> },
  { key: "rtl", icon: <GlobeIcon className={iconClass} /> },
  { key: "effects", icon: <RocketIcon className={iconClass} /> },
];

// ============================================
// PARTS
// ============================================

const HomeHeading = ({ title, text }: { title: string; text: string }) => (
  <header className="mb-8 text-center">
    <h2 className="font-heading text-3xl font-bold text-gradient-primary">
      {title}
    </h2>
    <p className="mx-auto mt-2 max-w-2xl text-[var(--color-text-secondary)]">
      {text}
    </p>
  </header>
);

const IconBadge = ({ children }: { children: ReactNode }) => (
  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
    {children}
  </span>
);

// ============================================
// HOME PAGE
// ============================================

export const HomePage = () => {
  const { t } = useI18n();
  const componentPages = pages.filter((page) => page.group === "components");
  const examplePages = pages.filter((page) => page.group === "examples");

  return (
    <div className="mx-auto max-w-6xl px-4 pt-32 pb-24">
      {/* Hero */}
      <section className="relative mb-24 text-center">
        <GradientRing />
        <span className="section-label block mb-4">
          {t("demo.hero.version", { version })}
        </span>
        <h1 className="font-heading text-6xl md:text-8xl font-bold mb-6 tracking-tight text-gradient-hero">
          {t("demo.hero.title")}
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-lg md:text-xl leading-relaxed text-[var(--color-text-secondary)]">
          {t("demo.hero.subtitle")}
        </p>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          <Button
            as="a"
            href={hrefFor(firstPage("guides").path)}
            variant="gradient"
            glow="primary"
            rightIcon={
              <ChevronRightIcon className="h-4 w-4 rtl:-scale-x-100" />
            }
          >
            {t("demo.site.home.start")}
          </Button>
          <Button
            as="a"
            href={hrefFor(firstPage("components").path)}
            variant="glass"
          >
            {t("demo.site.home.browse")}
          </Button>
        </div>

        <div className="mx-auto mb-12 max-w-sm text-start">
          <CodeBlock
            language="bash"
            code="npm install dara-ui"
            showLineNumbers={false}
          />
        </div>

        <BackgroundControls className="mx-auto max-w-3xl" />
      </section>

      {/* Features */}
      <section className="mb-24">
        <HomeHeading
          title={t("demo.site.home.featuresTitle")}
          text={t("demo.site.home.featuresText")}
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.key} float className="h-full">
              <IconBadge>{feature.icon}</IconBadge>
              <h3 className="font-heading font-bold">
                {t(`demo.site.home.features.${feature.key}.title`)}
              </h3>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                {t(`demo.site.home.features.${feature.key}.text`)}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Components */}
      <section className="mb-24">
        <HomeHeading
          title={t("demo.site.home.componentsTitle")}
          text={t("demo.site.home.componentsText")}
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {componentPages.map((page) => {
            const text = pageText(t, page);

            return (
              <a
                key={page.path}
                href={hrefFor(page.path)}
                className="block h-full no-underline"
              >
                <Card float className="h-full">
                  <IconBadge>{pageIcons[page.key]}</IconBadge>
                  <h3 className="font-heading font-bold">{text.title}</h3>
                  <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    {text.description}
                  </p>
                </Card>
              </a>
            );
          })}
        </div>
      </section>

      {/* Examples */}
      <section>
        <HomeHeading
          title={t("demo.site.home.examplesTitle")}
          text={t("demo.site.home.examplesText")}
        />
        <div className="grid gap-4 md:grid-cols-3">
          {examplePages.map((page) => {
            const text = pageText(t, page);

            return (
              <a
                key={page.path}
                href={hrefFor(page.path)}
                className="block h-full no-underline"
              >
                <Card float glow="primary" className="h-full">
                  <IconBadge>{pageIcons[page.key]}</IconBadge>
                  <h3 className="font-heading font-bold">{text.title}</h3>
                  <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    {text.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-primary)]">
                    {t("demo.site.home.open")}
                    <ChevronRightIcon className="h-4 w-4 rtl:-scale-x-100" />
                  </span>
                </Card>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
