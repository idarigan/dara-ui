import {
  Callout,
  CodeBlock,
  LanguageChanger,
  Prose,
  ThemeChanger,
  useI18n,
} from "../../index";
import { hrefFor } from "../routing/router";
import { DocHeading, Preview, Section } from "../shared/Section";

// ============================================
// SNIPPETS
// ============================================

const peekCode = `import { Badge, Button, ThemeProvider } from "dara-ui";
import "dara-ui/style.css";

export default function App() {
  return (
    <ThemeProvider defaultTheme="nightfall">
      <Button variant="gradient" glow="primary">
        Get started
      </Button>
      <Badge variant="success" glow>
        Online
      </Badge>
    </ThemeProvider>
  );
}`;

const installCode = `npm install dara-ui
# or
pnpm add dara-ui
yarn add dara-ui`;

const plainCssCode = `// main.tsx
import "dara-ui/style.css";`;

const tailwindCode = `/* src/index.css */
@import "tailwindcss";
@import "dara-ui/tailwind.css";`;

const providersCode = `import {
  I18nProvider,
  PageLoaderProvider,
  ThemeProvider,
  ToastProvider,
  translations,
} from "dara-ui";

export default function App() {
  return (
    <ToastProvider>
      <I18nProvider translations={translations} defaultLanguage="en">
        <ThemeProvider defaultTheme="nightfall">
          <PageLoaderProvider>{/* your app */}</PageLoaderProvider>
        </ThemeProvider>
      </I18nProvider>
    </ToastProvider>
  );
}`;

const attributeCode = `<html data-theme="daylight"></html>`;

const switchCode = `import { ThemeChanger, ThemeProvider } from "dara-ui";

export default function App() {
  return (
    <ThemeProvider defaultTheme="nightfall">
      <ThemeChanger />
      <ThemeChanger iconOnly size="sm" />
    </ThemeProvider>
  );
}`;

const customThemeCss = `[data-theme="ocean"] {
  --theme-mode: dark;
  --color-bg-primary: #06141f;
  --color-primary: #38bdf8;
  --color-primary-solid: #0ea5e9;
  --gradient-primary: linear-gradient(135deg, #0ea5e9 0%, #22d3ee 100%);
}`;

const customThemeCode = `<ThemeProvider
  builtIn={["nightfall", "daylight"]}
  themes={[{ value: "ocean", label: "Ocean" }]}
>
  {/* your app */}
</ThemeProvider>`;

const i18nCode = `import { I18nProvider, LanguageChanger, translations } from "dara-ui";

export default function App() {
  return (
    <I18nProvider translations={translations} defaultLanguage="en">
      <LanguageChanger />
    </I18nProvider>
  );
}`;

const customStringsCode = `const appTranslations = {
  en: { ...translations.en, home: { title: "Welcome" } },
  fa: { ...translations.fa, home: { title: "خوش آمدید" } },
};

<I18nProvider
  translations={appTranslations}
  languages={[
    { value: "en", label: "English", dir: "ltr" },
    { value: "fa", label: "فارسی", dir: "rtl" },
  ]}
>
  {/* your app */}
</I18nProvider>`;

const hookCode = `const { t, language, dir, setLanguage } = useI18n();

<h1>{t("home.title")}</h1>
<p>{t("comments.title", { count: 3 })}</p>`;

// ============================================
// INTRODUCTION
// ============================================

export const IntroductionGuide = () => {
  const { t } = useI18n();
  const text = (key: string) => t(`demo.site.guides.introduction.${key}`);

  return (
    <Section
      id="introduction"
      title={text("title")}
      description={text("description")}
    >
      <Prose maxWidth="none">
        <p>{text("lead")}</p>
        <DocHeading>{text("whatTitle")}</DocHeading>
        <ul>
          <li>{text("pointGlass")}</li>
          <li>{text("pointThemes")}</li>
          <li>{text("pointRtl")}</li>
          <li>{text("pointMotion")}</li>
        </ul>
        <DocHeading>{text("peekTitle")}</DocHeading>
        <p>{text("peekText")}</p>
        <CodeBlock code={peekCode} filename="App.tsx" />
        <Callout variant="tip">{text("tip")}</Callout>
        <DocHeading>{text("nextTitle")}</DocHeading>
        <p>{text("nextText")}</p>
        <ul>
          <li>
            <a href={hrefFor("docs/installation")}>
              {t("demo.site.guides.installation.title")}
            </a>
          </li>
          <li>
            <a href={hrefFor("docs/theming")}>
              {t("demo.site.guides.theming.title")}
            </a>
          </li>
          <li>
            <a href={hrefFor("docs/localization")}>
              {t("demo.site.guides.localization.title")}
            </a>
          </li>
        </ul>
      </Prose>
    </Section>
  );
};

// ============================================
// INSTALLATION
// ============================================

export const InstallationGuide = () => {
  const { t } = useI18n();
  const text = (key: string) => t(`demo.site.guides.installation.${key}`);

  return (
    <Section
      id="installation"
      title={text("title")}
      description={text("description")}
    >
      <Prose maxWidth="none">
        <DocHeading>{text("installTitle")}</DocHeading>
        <p>{text("installText")}</p>
        <CodeBlock code={installCode} language="bash" showLineNumbers={false} />
        <DocHeading>{text("stylesTitle")}</DocHeading>
        <p>{text("stylesText")}</p>
        <CodeBlock code={plainCssCode} showLineNumbers={false} />
        <p>{text("tailwindText")}</p>
        <CodeBlock code={tailwindCode} language="css" showLineNumbers={false} />
        <Callout variant="warning">{text("warning")}</Callout>
        <DocHeading>{text("providersTitle")}</DocHeading>
        <p>{text("providersText")}</p>
        <CodeBlock code={providersCode} filename="App.tsx" />
        <DocHeading>{text("doneTitle")}</DocHeading>
        <p>
          {text("doneText")}{" "}
          <a href={hrefFor("components/actions")}>
            {t("demo.sections.actions.title")}
          </a>
        </p>
      </Prose>
    </Section>
  );
};

// ============================================
// THEMING
// ============================================

export const ThemingGuide = () => {
  const { t } = useI18n();
  const text = (key: string) => t(`demo.site.guides.theming.${key}`);

  return (
    <Section
      id="theming"
      title={text("title")}
      description={text("description")}
    >
      <Prose maxWidth="none">
        <DocHeading>{text("builtInTitle")}</DocHeading>
        <p>{text("builtInText")}</p>
        <ul>
          <li>{text("nightfall")}</li>
          <li>{text("daylight")}</li>
          <li>{text("dracula")}</li>
        </ul>
        <CodeBlock
          code={attributeCode}
          language="html"
          showLineNumbers={false}
        />
        <DocHeading>{text("switchTitle")}</DocHeading>
        <p>{text("switchText")}</p>
        <CodeBlock code={switchCode} filename="App.tsx" />
      </Prose>

      <Preview title={text("live")}>
        <ThemeChanger />
        <ThemeChanger iconOnly size="sm" />
        <ThemeChanger iconOnly size="md" />
      </Preview>

      <Prose maxWidth="none">
        <DocHeading>{text("customTitle")}</DocHeading>
        <p>{text("customText")}</p>
        <CodeBlock code={customThemeCss} language="css" filename="themes.css" />
        <CodeBlock code={customThemeCode} showLineNumbers={false} />
        <Callout variant="tip">{text("tip")}</Callout>
      </Prose>
    </Section>
  );
};

// ============================================
// LOCALIZATION
// ============================================

export const LocalizationGuide = () => {
  const { t } = useI18n();
  const text = (key: string) => t(`demo.site.guides.localization.${key}`);

  return (
    <Section
      id="localization"
      title={text("title")}
      description={text("description")}
    >
      <Prose maxWidth="none">
        <DocHeading>{text("setupTitle")}</DocHeading>
        <p>{text("setupText")}</p>
        <CodeBlock code={i18nCode} filename="App.tsx" />
        <DocHeading>{text("customTitle")}</DocHeading>
        <p>{text("customText")}</p>
        <CodeBlock code={customStringsCode} showLineNumbers={false} />
        <DocHeading>{text("rtlTitle")}</DocHeading>
        <p>{text("rtlText")}</p>
      </Prose>

      <Preview title={text("live")}>
        <LanguageChanger />
        <LanguageChanger iconOnly size="sm" />
        <LanguageChanger iconOnly size="md" />
      </Preview>

      <Prose maxWidth="none">
        <DocHeading>{text("hookTitle")}</DocHeading>
        <p>{text("hookText")}</p>
        <CodeBlock code={hookCode} showLineNumbers={false} />
        <Callout variant="tip">{text("tip")}</Callout>
      </Prose>
    </Section>
  );
};
