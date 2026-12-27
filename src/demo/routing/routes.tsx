import { lazy } from "react";
import type { ComponentType, ReactNode } from "react";
import { ExamplePage } from "../pages/ExamplePage";

// ============================================
// TYPES
// ============================================

export type PageGroup = "guides" | "components" | "examples";

export interface PageEntry {
  path: string;
  key: string;
  group: PageGroup;
  render: () => ReactNode;
}

type Translate = (
  key: string,
  params?: Record<string, string | number>,
) => string;

// ============================================
// LOADERS
// ============================================

const named = <K extends string>(
  load: () => Promise<Record<K, ComponentType>>,
  key: K,
) => lazy(() => load().then((module) => ({ default: module[key] })));

const example = (
  name: string,
  filename: string,
  loadComponent: () => Promise<{ default: ComponentType }>,
  loadSource: () => Promise<{ default: string }>,
) =>
  lazy(async () => {
    const [component, source] = await Promise.all([
      loadComponent(),
      loadSource(),
    ]);
    const Example = component.default;

    return {
      default: () => (
        <ExamplePage
          name={name}
          source={source.default.replace(/"\.\.\/\.\.\/index"/g, '"dara-ui"')}
          filename={filename}
        >
          <Example />
        </ExamplePage>
      ),
    };
  });

const IntroductionGuide = named(
  () => import("../pages/guides"),
  "IntroductionGuide",
);
const InstallationGuide = named(
  () => import("../pages/guides"),
  "InstallationGuide",
);
const ThemingGuide = named(() => import("../pages/guides"), "ThemingGuide");
const LocalizationGuide = named(
  () => import("../pages/guides"),
  "LocalizationGuide",
);

const ActionsSection = named(
  () => import("../sections/ActionsSection"),
  "ActionsSection",
);
const FormsSection = named(
  () => import("../sections/FormsSection"),
  "FormsSection",
);
const DisplaySection = named(
  () => import("../sections/DisplaySection"),
  "DisplaySection",
);
const FeedbackSection = named(
  () => import("../sections/FeedbackSection"),
  "FeedbackSection",
);
const CardsSection = named(
  () => import("../sections/CardsSection"),
  "CardsSection",
);
const BlogSection = named(
  () => import("../sections/BlogSection"),
  "BlogSection",
);
const EngagementSection = named(
  () => import("../sections/EngagementSection"),
  "EngagementSection",
);
const CarouselSection = named(
  () => import("../sections/CarouselSection"),
  "CarouselSection",
);
const LayoutSection = named(
  () => import("../sections/LayoutSection"),
  "LayoutSection",
);
const EffectsSection = named(
  () => import("../sections/EffectsSection"),
  "EffectsSection",
);

const BlogPostExample = example(
  "blog-post",
  "BlogPostExample.tsx",
  () => import("../examples/BlogPostExample"),
  () => import("../examples/BlogPostExample.tsx?raw"),
);
const DashboardExample = example(
  "dashboard",
  "DashboardExample.tsx",
  () => import("../examples/DashboardExample"),
  () => import("../examples/DashboardExample.tsx?raw"),
);
const LandingExample = example(
  "landing",
  "LandingExample.tsx",
  () => import("../examples/LandingExample"),
  () => import("../examples/LandingExample.tsx?raw"),
);

// ============================================
// PAGES
// ============================================

export const pageGroups: PageGroup[] = ["guides", "components", "examples"];

export const pages: PageEntry[] = [
  {
    path: "docs/introduction",
    key: "introduction",
    group: "guides",
    render: () => <IntroductionGuide />,
  },
  {
    path: "docs/installation",
    key: "installation",
    group: "guides",
    render: () => <InstallationGuide />,
  },
  {
    path: "docs/theming",
    key: "theming",
    group: "guides",
    render: () => <ThemingGuide />,
  },
  {
    path: "docs/localization",
    key: "localization",
    group: "guides",
    render: () => <LocalizationGuide />,
  },
  {
    path: "components/actions",
    key: "actions",
    group: "components",
    render: () => <ActionsSection />,
  },
  {
    path: "components/forms",
    key: "forms",
    group: "components",
    render: () => <FormsSection />,
  },
  {
    path: "components/display",
    key: "display",
    group: "components",
    render: () => <DisplaySection />,
  },
  {
    path: "components/feedback",
    key: "feedback",
    group: "components",
    render: () => <FeedbackSection />,
  },
  {
    path: "components/cards",
    key: "cards",
    group: "components",
    render: () => <CardsSection />,
  },
  {
    path: "components/blog",
    key: "blog",
    group: "components",
    render: () => <BlogSection />,
  },
  {
    path: "components/engagement",
    key: "engagement",
    group: "components",
    render: () => <EngagementSection />,
  },
  {
    path: "components/carousel",
    key: "carousel",
    group: "components",
    render: () => <CarouselSection />,
  },
  {
    path: "components/layout",
    key: "layout",
    group: "components",
    render: () => <LayoutSection />,
  },
  {
    path: "components/effects",
    key: "effects",
    group: "components",
    render: () => <EffectsSection />,
  },
  {
    path: "examples/blog-post",
    key: "blog-post",
    group: "examples",
    render: () => <BlogPostExample />,
  },
  {
    path: "examples/dashboard",
    key: "dashboard",
    group: "examples",
    render: () => <DashboardExample />,
  },
  {
    path: "examples/landing",
    key: "landing",
    group: "examples",
    render: () => <LandingExample />,
  },
];

// ============================================
// HELPERS
// ============================================

export const findPage = (path: string) =>
  pages.find((page) => page.path === path);

export const firstPage = (group: PageGroup) =>
  pages.find((page) => page.group === group) ?? pages[0];

export const pageText = (t: Translate, page: PageEntry) => {
  const base =
    page.group === "components"
      ? `demo.sections.${page.key}`
      : `demo.site.${page.group}.${page.key}`;

  return {
    title: t(`${base}.title`),
    description: t(`${base}.description`),
  };
};
