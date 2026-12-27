import type { ReactNode } from "react";
import { CodeBlock, Tabs, useI18n } from "../../index";
import { Section } from "../shared/Section";

// ============================================
// EXAMPLE PAGE
// ============================================

interface ExamplePageProps {
  name: string;
  source: string;
  filename: string;
  children: ReactNode;
}

export const ExamplePage = ({
  name,
  source,
  filename,
  children,
}: ExamplePageProps) => {
  const { t } = useI18n();

  return (
    <Section
      id={name}
      title={t(`demo.site.examples.${name}.title`)}
      description={t(`demo.site.examples.${name}.description`)}
    >
      <Tabs
        items={[
          {
            label: t("demo.site.examples.preview"),
            value: "preview",
            content: <div className="glass p-4 md:p-8">{children}</div>,
          },
          {
            label: t("demo.site.examples.code"),
            value: "code",
            content: (
              <CodeBlock code={source} filename={filename} maxHeight={640} />
            ),
          },
        ]}
      />
    </Section>
  );
};

export default ExamplePage;
