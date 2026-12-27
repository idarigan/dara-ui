import { GradientRing, useI18n } from "../../index";
import { BackgroundControls } from "../background/BackgroundControls";
import { Preview, Section } from "../shared/Section";

const ringSizes = [100, 140, 180];

export const EffectsSection = () => {
  const { t } = useI18n();

  return (
    <Section
      id="effects"
      title={t("demo.sections.effects.title")}
      description={t("demo.sections.effects.description")}
    >
      <Preview
        title={t("demo.site.effects.controls")}
        code={`<Topography opacity={0.3} lineCount={14} blur={2} />\n<Rain count={240} lightning sound volume={0.5} />`}
      >
        <BackgroundControls framed={false} className="w-full" />
      </Preview>

      <Preview
        title={t("demo.site.effects.decorations")}
        grid
        code={`<div className="relative isolate">\n  <GradientRing size={140} />\n</div>`}
      >
        {ringSizes.map((size) => (
          <div
            key={size}
            className="relative isolate flex h-52 items-center justify-center overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border-secondary)]"
          >
            <GradientRing size={size} />
            <span
              className="text-xs text-[var(--color-text-secondary)]"
              dir="ltr"
            >
              {t("demo.site.effects.ring")} · {size}px
            </span>
          </div>
        ))}
      </Preview>
    </Section>
  );
};
