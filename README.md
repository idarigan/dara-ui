# Dara UI

A modern React component library built for interfaces that feel refined and intentional.  
Glassmorphism surfaces, subtle cyberpunk accents, complete RTL support, and a flexible theming system - all in one cohesive package.

---

## Features

- **Glassmorphism design language** - soft translucency, layered depth, and restrained glow
- **Three built-in themes** - Nightfall, Daylight, and Dracula
- **Full RTL support** - layout, icons, scroll direction, and typography adapt automatically
- **Accessible by default** - keyboard navigation, focus states, and ARIA attributes
- **Tree-shakeable** - import only what you need
- **TypeScript-first** - complete type definitions out of the box
- **Zero-config theming** - CSS variables + simple provider pattern

---

## Installation

```bash
npm install dara-ui
```

or

```bash
yarn add dara-ui
pnpm add dara-ui
```

---

## Quick Start

### 1. Import styles

Add the stylesheet once at the root of your application:

```ts
import "dara-ui/style.css";
```

### 2. Wrap your app with providers

```tsx
import { ThemeProvider, I18nProvider, translations } from "dara-ui";

export default function Root() {
  return (
    <ThemeProvider defaultTheme="nightfall">
      <I18nProvider translations={translations} defaultLanguage="en">
        <App />
      </I18nProvider>
    </ThemeProvider>
  );
}
```

---

## Themes

Dara UI ships with three carefully tuned themes:

| Theme       | Description                             | Default |
| ----------- | --------------------------------------- | ------- |
| `nightfall` | Deep charcoal with cyan accents         | Yes     |
| `daylight`  | Soft light surfaces with muted contrast | No      |
| `dracula`   | High-contrast purple-tinted dark mode   | No      |

### Switching themes

**Option A - HTML attribute**

```html
<html data-theme="daylight"></html>
```

**Option B - Component**

```tsx
import { ThemeChanger } from "dara-ui";

<ThemeChanger />;
```

### Your own colors

Declare colors in your own CSS file, outside any `@layer`. Hover shades, borders, glass, gradients, glows and text on colored surfaces are calculated from them.

```css
/* every theme */
:root {
  --color-primary: #e11d48;
}

/* one theme, the other colors stay as they are */
[data-theme="daylight"] {
  --color-bg-primary: #fffaf5;
}

/* a new theme */
[data-theme="ocean"] {
  --color-bg-primary: #06141f;
  --color-primary: #38bdf8;
}
```

```tsx
import "dara-ui/style.css";
import "./themes.css";

<ThemeProvider themes={["ocean"]}>{children}</ThemeProvider>;
```

Missing colors come from `nightfall`. For a light theme use `themes={[{ value: "paper", base: "daylight" }]}`.

| Token | Used for |
| --- | --- |
| `--color-primary`, `secondary`, `accent`, `success`, `danger`, `warning`, `info` | Buttons, badges, glows, gradients |
| `--color-bg-primary`, `secondary`, `tertiary`, `elevated` | Page and surfaces |
| `--color-text-primary`, `secondary`, `tertiary` | Text, glass |
| `--color-border-primary` | Borders |

Any calculated token, such as `--color-primary-solid` or `--shadow-glow-primary`, can be declared too.

Calculated colors need Chrome 119, Safari 16.4 or Firefox 128 and newer.

---

## Components

### Core

Button · Badge · Input · Checkbox · Switch · Radio · Range · Avatar · Tooltip · Progress

### Layout & Navigation

Card · Tabs · Accordion · Dropdown · Modal · Navbar · Sidebar · Footer · BackToTop

### Data Display

XPBar · StatsWidget · QuestCard · CharacterCard · ProductCard · BlogCard

### Feedback & Utilities

Toast · PageLoader · ThemeChanger · LanguageChanger · SocialMedia · CustomCursor · ScrollReveal

### Visual Effects

Topography · Particles · AuroraBlobs · GradientRing · NoiseOverlay

All components accept standard React props and respect the active theme and text direction.

---

## Internationalization

Dara UI includes a lightweight `I18nProvider` that works with the built-in translation dictionaries or your own.

```tsx
import { I18nProvider, LanguageChanger, translations } from "dara-ui";

<I18nProvider translations={translations} defaultLanguage="en">
  <LanguageChanger />
  {/* your app */}
</I18nProvider>;
```

RTL is detected automatically from `document.documentElement.dir` and applied across layout, icons, scroll behavior, and spacing.

---

## Sidebar

The `Sidebar` component is fully responsive:

- **Desktop** - classic vertical navigation with collapse / expand, group labels, nested items, and icon-only mode
- **Mobile** - horizontal scrollable tab strip with edge arrows that appear only when scrolling is possible

```tsx
import { Sidebar } from "dara-ui";

<Sidebar
  groups={[
    {
      label: "Main",
      items: [
        { id: "dashboard", label: "Dashboard", icon: <IconHome /> },
        { id: "settings", label: "Settings", icon: <IconSettings /> },
      ],
    },
  ]}
  collapsible
  defaultCollapsed={false}
/>;
```

---

## AnnouncementBanner

A narrow banner for the top of the page. It shows a full background image, or a gradient from the theme colors when there is none. It stays pinned while the page scrolls, and the `Navbar` moves below it. Use `fixed={false}` to place it inside the content.

```tsx
import { AnnouncementBanner } from "dara-ui";

<AnnouncementBanner
  id="winter-sale"
  badge="New"
  title="Winter release is here"
  description="Everything that changed in this version."
  image="/banner.jpg"
  href="/changelog"
  actionLabel="Read more"
  welcomeModal
/>;
```

The dismissed state and the first visit are remembered per `id`.

---

## BackToTop

A floating button that scrolls the page to the top. It sits on the right in LTR and on the left in RTL.

```tsx
import { BackToTop } from "dara-ui";

<BackToTop showAfter={300} label="Back to top" />;
```

---

## Customization

All visual tokens are exposed as CSS variables. Override them globally or per component:

```css
:root {
  --color-primary: #00e5ff;
  --radius-md: 10px;
  --shadow-float: 0 12px 40px rgba(0, 0, 0, 0.35);
}
```

---

## Default Favicon

Call `applyDefaultFavicon` once if you want the Dara UI logo as the favicon of a page that declares no icon link.

```ts
import { applyDefaultFavicon } from "dara-ui";

applyDefaultFavicon();
```

---

## Development

```bash
npm run dev            # demo site
npm run storybook      # component docs
npm run build:demo     # build the demo site
npm run build          # build the library
npm test               # run the tests
```

---

## License

MIT © 2026 Dara

---

Built with 🖤 by Dara
