import { useMemo } from "react";
import {
  Card,
  DiscordIcon,
  FolderIcon,
  Footer,
  GithubIcon,
  HomeIcon,
  LanguageChanger,
  SettingsIcon,
  Sidebar,
  ThemeChanger,
  useI18n,
} from "../../index";
import type { SidebarGroup } from "../../index";
import { Preview, Section } from "../shared/Section";

const sizes = ["sm", "md", "lg"] as const;

const brand = (
  <span
    className="font-heading font-bold text-lg tracking-tight truncate text-gradient-primary"
    dir="ltr"
  >
    DARA UI
  </span>
);

export const LayoutSection = () => {
  const { t } = useI18n();

  const groups: SidebarGroup[] = useMemo(
    () => [
      {
        label: t("demo.layout.sidebar.main"),
        defaultExpanded: true,
        items: [
          {
            id: "dashboard",
            label: t("demo.layout.sidebar.dashboard"),
            icon: <HomeIcon />,
            content: (
              <Card glow="primary">
                <h3 className="font-heading font-bold" dir="auto">
                  {t("demo.layout.sidebar.dashboard")}
                </h3>
                <p
                  className="text-sm text-[var(--color-text-secondary)]"
                  dir="auto"
                >
                  {t("demo.layout.sidebar.dashboardContent")}
                </p>
              </Card>
            ),
          },
          {
            id: "projects",
            label: t("demo.layout.sidebar.projects"),
            icon: <FolderIcon />,
            badge: 12,
            content: (
              <Card glow="secondary">
                <h3 className="font-heading font-bold" dir="auto">
                  {t("demo.layout.sidebar.projects")}
                </h3>
                <p
                  className="text-sm text-[var(--color-text-secondary)]"
                  dir="auto"
                >
                  {t("demo.layout.sidebar.projectsContent")}
                </p>
              </Card>
            ),
          },
        ],
      },
      {
        label: t("demo.layout.sidebar.management"),
        items: [
          {
            id: "settings",
            label: t("demo.layout.sidebar.settings"),
            icon: <SettingsIcon />,
            content: (
              <Card glow="accent">
                <h3 className="font-heading font-bold" dir="auto">
                  {t("demo.layout.sidebar.settings")}
                </h3>
                <p
                  className="text-sm text-[var(--color-text-secondary)]"
                  dir="auto"
                >
                  {t("demo.layout.sidebar.settingsContent")}
                </p>
              </Card>
            ),
          },
        ],
      },
    ],
    [t],
  );

  return (
    <Section
      id="layout"
      title={t("demo.sections.layout.title")}
      description={t("demo.sections.layout.description")}
    >
      <Preview title={t("demo.layout.sidebar.title")}>
        <div className="h-[380px] w-full overflow-hidden rounded-[var(--radius-large)] border border-[var(--color-border-primary)]">
          <Sidebar
            groups={groups}
            defaultActiveItemId="dashboard"
            height="380px"
            brand={brand}
          />
        </div>
      </Preview>

      <Preview title={t("demo.layout.footer.title")}>
        <div className="w-full overflow-hidden rounded-[var(--radius-standard)] border border-[var(--color-border-secondary)]">
          <Footer
            variant="minimal"
            brand={brand}
            social={
              <>
                <a
                  href="https://github.com/idarigan"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex"
                >
                  <GithubIcon className="h-5 w-5" />
                </a>
                <a
                  href="https://discord.gg/dara-ui"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Discord"
                  className="inline-flex"
                >
                  <DiscordIcon className="h-5 w-5" />
                </a>
              </>
            }
            bottomBar={t("demo.footer.rights")}
          />
        </div>
      </Preview>

      <Preview title={t("demo.layout.changers.title")}>
        <div className="flex w-full flex-wrap items-center gap-4">
          <ThemeChanger />
          {sizes.map((size) => (
            <ThemeChanger key={size} iconOnly size={size} />
          ))}
        </div>
        <div className="flex w-full flex-wrap items-center gap-4">
          <LanguageChanger />
          {sizes.map((size) => (
            <LanguageChanger key={size} iconOnly size={size} />
          ))}
        </div>
      </Preview>
    </Section>
  );
};
