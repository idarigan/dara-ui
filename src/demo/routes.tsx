import type { ReactNode } from "react";
import { ActionsSection } from "./sections/ActionsSection";
import { BlogSection } from "./sections/BlogSection";
import { CarouselSection } from "./sections/CarouselSection";
import { CardsSection } from "./sections/CardsSection";
import { DisplaySection } from "./sections/DisplaySection";
import { EffectsSection } from "./sections/EffectsSection";
import { EngagementSection } from "./sections/EngagementSection";
import { FeedbackSection } from "./sections/FeedbackSection";
import { FormsSection } from "./sections/FormsSection";
import { LayoutSection } from "./sections/LayoutSection";
import {
  InstallationGuide,
  IntroductionGuide,
  LocalizationGuide,
  ThemingGuide,
} from "./pages/guides";
import { ExamplePage } from "./pages/ExamplePage";
import { BlogPostExample } from "./examples/BlogPostExample";
import { DashboardExample } from "./examples/DashboardExample";
import { LandingExample } from "./examples/LandingExample";
import blogPostSource from "./examples/BlogPostExample.tsx?raw";
import dashboardSource from "./examples/DashboardExample.tsx?raw";
import landingSource from "./examples/LandingExample.tsx?raw";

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
    render: () => (
      <ExamplePage
        name="blog-post"
        source={blogPostSource}
        filename="BlogPostExample.tsx"
      >
        <BlogPostExample />
      </ExamplePage>
    ),
  },
  {
    path: "examples/dashboard",
    key: "dashboard",
    group: "examples",
    render: () => (
      <ExamplePage
        name="dashboard"
        source={dashboardSource}
        filename="DashboardExample.tsx"
      >
        <DashboardExample />
      </ExamplePage>
    ),
  },
  {
    path: "examples/landing",
    key: "landing",
    group: "examples",
    render: () => (
      <ExamplePage
        name="landing"
        source={landingSource}
        filename="LandingExample.tsx"
      >
        <LandingExample />
      </ExamplePage>
    ),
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
