import { useMemo, useState } from "react";
import {
  Accordion,
  Card,
  ChartSmallIcon,
  FolderSmallIcon,
  Progress,
  ScrollReveal,
  SettingsGearIcon,
  SwordsSmallIcon,
  Tabs,
  XPBar,
  useI18n,
  useScrollReveal,
} from "../../index";
import { Preview, Section } from "../shared/Section";

const tabKeys = ["archive", "quests", "stats", "settings"] as const;

const tabIcons = {
  archive: <FolderSmallIcon className="h-4 w-4" />,
  quests: <SwordsSmallIcon className="h-4 w-4" />,
  stats: <ChartSmallIcon className="h-4 w-4" />,
  settings: <SettingsGearIcon className="h-4 w-4" />,
};

const reveals = [
  "fade-up",
  "fade-left",
  "fade-right",
  "zoom-in",
  "flip-up",
  "slide-down",
] as const;

// ============================================
// HOOK REVEAL
// ============================================

const HookReveal = ({ title, text }: { title: string; text: string }) => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ once: false });

  return (
    <div
      ref={ref}
      className="glass p-4"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "none" : "scale(0.94)",
        transition: "opacity 700ms ease, transform 700ms ease",
      }}
    >
      <p className="font-heading text-sm font-semibold text-[var(--color-primary)]">
        {title}
      </p>
      <p className="mt-1 text-xs text-[var(--color-text-secondary)]">{text}</p>
    </div>
  );
};

// ============================================
// SECTION
// ============================================

export const DisplaySection = () => {
  const { t } = useI18n();
  const [tab, setTab] = useState("archive");

  const tabItems = useMemo(
    () =>
      tabKeys.map((key) => ({
        label: t(`demo.display.tabs.${key}`),
        value: key,
        icon: tabIcons[key],
        content: (
          <div className="py-4 text-[var(--color-text-secondary)]" dir="auto">
            {t(`demo.display.tabs.${key}Content`)}
          </div>
        ),
      })),
    [t],
  );

  const accordionItems = useMemo(
    () =>
      (["1", "2", "3"] as const).map((n) => ({
        id: n,
        title: t(`demo.display.accordion.q${n}`),
        content: <div dir="auto">{t(`demo.display.accordion.a${n}`)}</div>,
      })),
    [t],
  );

  const captionClass =
    "text-xs uppercase tracking-wider text-[var(--color-text-tertiary)]";

  return (
    <Section
      id="display"
      title={t("demo.sections.display.title")}
      description={t("demo.sections.display.description")}
    >
      <Preview title={t("demo.display.tabs.title")}>
        <div className="w-full">
          <Tabs items={tabItems} activeValue={tab} onChange={setTab} />
        </div>
      </Preview>

      <Preview title={t("demo.display.accordion.title")} grid>
        <div className="flex flex-col gap-2">
          <p className={captionClass}>{t("demo.display.accordion.single")}</p>
          <Accordion items={accordionItems} defaultOpenItems={["1"]} />
        </div>
        <div className="flex flex-col gap-2">
          <p className={captionClass}>{t("demo.display.accordion.multiple")}</p>
          <Accordion
            items={accordionItems}
            defaultOpenItems={["1", "2"]}
            multiple
          />
        </div>
      </Preview>

      <Preview title={t("demo.display.progress.title")} grid>
        <div className="flex flex-col gap-4">
          <Progress
            value={75}
            color="primary"
            labelPosition="right"
            showLabel
          />
          <Progress
            value={55}
            color="gradient"
            labelPosition="right"
            showLabel
          />
          <Progress
            value={30}
            color="danger"
            labelPosition="inside"
            showLabel
          />
          <Progress value={60} color="warning" labelPosition="top" showLabel />
        </div>
        <div className="flex items-center gap-6">
          <Progress
            variant="radial"
            value={75}
            color="primary"
            showLabel
            glow
          />
          <Progress variant="radial" value={45} color="accent" showLabel />
          <Progress variant="radial" value={90} color="success" showLabel />
        </div>
      </Preview>

      <Preview title={t("demo.display.xpbar.title")}>
        <div className="w-full">
          <XPBar
            value={3400}
            max={5000}
            level={14}
            levelLabel={t("demo.display.xpbar.tier")}
            xpLabel={t("demo.display.xpbar.points")}
            customLabel={t("demo.display.xpbar.rankProgress")}
            ranks={[
              { label: t("demo.display.xpbar.common"), requiredXP: 0 },
              { label: t("demo.display.xpbar.uncommon"), requiredXP: 1000 },
              { label: t("demo.display.xpbar.rare"), requiredXP: 2500 },
              { label: t("demo.display.xpbar.epic"), requiredXP: 4000 },
            ]}
          />
        </div>
      </Preview>

      <Preview
        title={t("demo.display.reveal.title")}
        grid
        code={`<ScrollReveal animation="fade-up" delay={80}>...</ScrollReveal>`}
      >
        {reveals.map((animation, index) => (
          <ScrollReveal
            key={animation}
            animation={animation}
            delay={index * 80}
            once={false}
          >
            <Card padding="sm">
              <p className="font-mono text-xs text-[var(--color-primary)]">
                {animation}
              </p>
            </Card>
          </ScrollReveal>
        ))}
        <HookReveal
          title={t("demo.display.reveal.hook")}
          text={t("demo.display.reveal.hookText")}
        />
        <p className="col-span-full text-xs text-[var(--color-text-tertiary)]">
          {t("demo.display.reveal.hint")}
        </p>
      </Preview>
    </Section>
  );
};
