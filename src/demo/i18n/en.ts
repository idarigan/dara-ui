// ============================================
// DEMO TRANSLATIONS - ENGLISH
// ============================================

const en = {
  hero: {
    version: "v{{version}} - Glass design system",
    title: "DARA UI",
    subtitle:
      "A glass-first React design system with soft glow, calm motion and full right-to-left support.",
  },
  navLabel: "Sections",
  docs: "Storybook docs",
  banner: {
    badge: "New",
    title: "Dara UI has an announcement banner",
    description:
      "A background image or your theme colors, with an optional welcome modal.",
    action: "See components",
  },
  backToTop: "Back to top",
  sections: {
    actions: {
      title: "Actions",
      description:
        "Buttons, badges, avatars and tooltips for everyday interface actions.",
    },
    forms: {
      title: "Forms",
      description:
        "Inputs and controls that share the same glass surface and focus glow.",
    },
    display: {
      title: "Data display",
      description:
        "Tabs, accordions, progress bars and scroll reveals for structured content.",
    },
    feedback: {
      title: "Feedback",
      description:
        "Toasts, modals and loaders that react to what the user just did.",
    },
    cards: {
      title: "Cards",
      description:
        "Hover any card: the glow eases toward your cursor and icons finish their pop.",
    },
    layout: {
      title: "Layout",
      description:
        "The sidebar, the footer and the theme and language switchers.",
    },
    blog: {
      title: "Blog",
      description:
        "Everything a post page needs: header, typography, code, callouts, outline, tags, pagination and form pieces.",
    },
    engagement: {
      title: "Engagement",
      description:
        "Authors, sharing, navigation, loading states, search, comments, newsletter, reactions and reader tools.",
    },
    effects: {
      title: "Effects",
      description:
        "Animated backgrounds, cursors and decorations that sit behind the interface.",
    },
    carousel: {
      title: "Carousel",
      description:
        "Card rows that snap and fade stages that cross over, made to be swiped, clicked or left to play.",
    },
  },
  controls: {
    background: "Background",
    customCursor: "Custom cursor",
    opacity: "Opacity",
    density: "Density",
    blur: "Blur",
    lightning: "Lightning",
    sound: "Sound",
    volume: "Volume",
  },
  backgrounds: {
    topography: "Topography",
    particles: "Particles",
    rain: "Rain",
    tetris: "Tetris",
    matrix: "Matrix",
    globe: "Globe",
    aurora: "Aurora",
    glow: "Glow",
    none: "None",
  },
  footer: {
    components: "Components",
    project: "Project",
    rights: "© 2026 Dara UI",
  },
  labels: {
    primary: "Primary",
    secondary: "Secondary",
    accent: "Accent",
    gradient: "Gradient",
    glass: "Glass",
    solid: "Solid",
    outline: "Outline",
    danger: "Danger",
    success: "Success",
    warning: "Warning",
    small: "Small",
    medium: "Medium",
    large: "Large",
    disabled: "Disabled",
    loading: "Loading",
    error: "Error",
    top: "Top",
    bottom: "Bottom",
    left: "Left",
    right: "Right",
  },
  actions: {
    buttons: {
      variants: "Button variants",
      sizes: "Button sizes and icons",
      states: "Button states",
      launch: "Launch",
      next: "Next",
      link: "Open as a link",
      fullWidth: "Full width",
      glowPrimary: "Primary glow",
      glowAccent: "Accent glow",
    },
    badges: {
      title: "Badges",
    },
    avatar: {
      title: "Avatars",
      profile: "Profile block",
      name: "Profile name",
      bio: "Designer and developer who enjoys building calm, accessible interfaces.",
    },
    tooltip: {
      title: "Tooltips",
      hint: "{{variant}} tooltip",
    },
  },
  forms: {
    inputs: {
      title: "Inputs",
      sizes: "Input sizes",
      username: "Username",
      usernamePlaceholder: "Enter your username",
      email: "Email",
      emailPlaceholder: "Enter your email",
      emailHelper: "We'll never share your email.",
      password: "Password",
      passwordPlaceholder: "Enter your password",
      search: "Search",
      successMessage: "Looks good!",
      errorMessage: "Something went wrong",
    },
    dropdown: {
      title: "Dropdowns",
      framework: "Framework",
      selectFramework: "Select a framework...",
      searchPlaceholder: "Search frameworks...",
      icons: "With icons",
      selectOption: "Select an option...",
      profile: "Profile",
      settings: "Settings",
      favorites: "Favorites",
      errorMessage: "Please choose an option",
    },
    checkbox: {
      title: "Checkboxes",
      unchecked: "Unchecked",
      checked: "Checked with glow",
    },
    switch: {
      title: "Switches",
      off: "Off",
      glowOn: "On with glow",
      icons: "With icons",
    },
    radio: {
      title: "Radio buttons",
      free: "Free",
      pro: "Pro",
      enterprise: "Enterprise",
    },
    range: {
      title: "Range sliders",
      volume: "Volume",
      brightness: "Brightness",
      contrast: "Contrast",
      price: "Price",
    },
  },
  display: {
    tabs: {
      title: "Tabs",
      archive: "Files",
      quests: "Tasks",
      stats: "Reports",
      settings: "Settings",
      archiveContent:
        "Browse shared files, recent uploads and documents from your workspace.",
      questsContent:
        "Open tasks, due dates and assignments are collected here.",
      statsContent: "Track weekly activity, completed work and team progress.",
      settingsContent:
        "Configure notifications, theme mode and privacy preferences.",
    },
    accordion: {
      title: "Accordions",
      single: "Single",
      multiple: "Multiple",
      q1: "What is Dara UI?",
      a1: "Dara UI is a React design system built around glass surfaces, soft glow and calm motion. Every component reads its colors from the active theme.",
      q2: "Which themes are available?",
      a2: "Nightfall (default), Daylight (light) and Dracula (purple).",
      q3: "How do I install it?",
      a3: "Run npm install dara-ui, then import { Button, Card, Input } from 'dara-ui'. It works with Vite, Next.js and other React setups.",
    },
    progress: {
      title: "Progress",
    },
    xpbar: {
      title: "XP bar and ranks",
      rankProgress: "RANK PROGRESS",
      tier: "Tier",
      points: "Points",
      common: "Common",
      uncommon: "Uncommon",
      rare: "Rare",
      epic: "Epic",
    },
    reveal: {
      title: "Scroll reveal",
      hook: "useScrollReveal hook",
      hookText: "This card fades in through the hook.",
      hint: "Scroll away and back to replay the animations.",
    },
  },
  feedback: {
    banner: {
      title: "Announcement banner",
      gradient: "Theme gradient when there is no image",
      image: "Full background image",
      welcome: "Open welcome modal",
      restore: "Restore banners",
    },
    toast: {
      title: "Toast notifications",
      success: "Success toast",
      error: "Error toast",
      warning: "Warning toast",
      info: "Info toast",
      successMessage: "Task complete! +300 XP earned.",
      errorMessage: "Connection lost. Retrying...",
      warningMessage: "Please check your connection.",
      infoMessage: "Files are being indexed.",
    },
    modal: {
      title: "Modals",
      open: "Open modal",
      openLarge: "Open large modal",
      archiveAccess: "Confirm action",
      accept: "Confirm",
      description:
        "This modal uses a heavy glass surface with a 30px blur, a scale-in animation and renders through a React portal.",
      largeTitle: "Large modal",
      largeDescription:
        "Close it with the cross, the backdrop or the Escape key.",
    },
    pageLoader: {
      shapes: "Page loader shapes",
      overlay: "Full-screen loader",
      spinner: "Spinner",
      ring: "Ring",
      dots: "Dots",
      pulse: "Pulse",
      bars: "Bars",
      route: "Simulate route change",
      fetch: "Simulate data fetch",
      upload: "Simulate upload",
      navigating: "Navigating...",
      fetching: "Fetching data...",
      uploading: "Uploading...",
    },
  },
  cards: {
    variants: "Card variants",
    glow: "Card glow",
    hover: "Hover to float",
    quest: {
      title: "Quest cards",
      buildCMS: "Build the CMS",
      buildCMSDesc:
        "Ship the new content manager before the end of the sprint.",
      secureArchives: "Secure storage",
      secureArchivesDesc: "Add end-to-end encryption for every stored file.",
      reviews: "Complete 3 code reviews",
      tests: "Write 5 unit tests",
    },
    character: {
      title: "Character cards",
      explorerName: "Explorer",
      explorerSubtitle: "Field researcher",
      explorerQuote: "Every question is a door worth opening.",
      builderName: "Builder",
      builderSubtitle: "Systems engineer",
      builderQuote: "Good tools disappear while you use them.",
      curious: "Curious",
      patient: "Patient",
      precise: "Precise",
      calm: "Calm",
      focus: "Focus",
      speed: "Speed",
      logic: "Logic",
      insight: "Insight",
      coding: "Coding",
      precision: "Precision",
      agility: "Agility",
    },
    stats: {
      title: "Stats widgets",
      skills: "SKILL STATS",
      vitals: "VITALS",
      health: "Health",
      mana: "Energy",
      stamina: "Stamina",
    },
    product: {
      title: "Product cards",
      layouts: "Product layouts",
      limited: "Limited",
      items: {
        box: {
          title: "Collector's box set",
          description:
            "Limited box set with an art book, a metal case and bonus digital content.",
          category: "Gaming",
        },
        lamp: {
          title: "Smart desk lamp",
          description:
            "Adjustable desk lamp with warm and cool light modes and a touch dimmer.",
          category: "Home",
        },
        controller: {
          title: "Wireless controller",
          description:
            "Wireless controller with RGB lighting, programmable back buttons and low latency.",
          category: "Accessories",
        },
        drive: {
          title: "Portable drive",
          description:
            "Compact encrypted drive with fast transfers and a rugged shell.",
          category: "Storage",
        },
      },
    },
    blog: {
      title: "Blog cards",
      layouts: "Blog layouts",
      tagDesign: "design",
      tagTutorial: "tutorial",
      items: {
        glass: {
          title: "The Future of Glassmorphism in UI Design",
          excerpt:
            "Explore how glassmorphism is evolving and why it has become a go-to style for modern interfaces.",
          author: "Guest writer",
          category: "Design",
        },
        system: {
          title: "Building a Design System from Scratch",
          excerpt:
            "A practical guide to building a design system that scales, from tokens to components.",
          author: "Staff writer",
          category: "Development",
        },
        tilt: {
          title: "Mastering 3D Hover Effects in React",
          excerpt:
            "Learn how to build smooth 3D tilt effects for cards, images and interactive elements.",
          author: "Front-end team",
          category: "React",
        },
        motion: {
          title: "Designing Motion That Explains",
          excerpt:
            "How short, purposeful animations help people understand what just happened.",
          author: "Design team",
          category: "Motion",
        },
      },
    },
  },
  layout: {
    sidebar: {
      title: "Sidebar",
      main: "Main",
      management: "Management",
      dashboard: "Dashboard",
      projects: "Projects",
      settings: "Settings",
      dashboardContent:
        "Welcome to your dashboard. Here you get an overview of your projects and team activity.",
      projectsContent:
        "Manage all your projects in one place. You have 12 active projects.",
      settingsContent:
        "Configure your application preferences and account settings.",
    },
    footer: {
      title: "Footer",
    },
    changers: {
      title: "Theme and language changers",
    },
  },
  blog: {
    header: {
      title: "Post header",
      overlay: "Overlay post header",
      postTitle: "Building a calm glass interface",
      excerpt:
        "A walk through the tokens, the blur and the glow that make a dark reading experience feel calm.",
      category: "Design",
      author: "Site editor",
      role: "Design lead",
      tagOne: "glass",
      tagTwo: "typography",
      tagThree: "dark mode",
      home: "Home",
      blog: "Blog",
    },
    article: {
      title: "Article, code, callouts and outline",
      hint: "A thin bar at the top of the page follows your reading progress.",
      heading1: "Why glass works at night",
      intro:
        "Translucent layers keep the background alive without taking attention away from the text. Wrap any content in",
      link: "read the full guide",
      heading2: "What you get",
      paragraph2:
        "Every element below is styled by the same typography wrapper, so nothing needs extra classes.",
      listOne: "Readable contrast on every theme",
      listTwo: "Logical spacing that mirrors in RTL",
      listThree: "Headings that leave room for a sticky navbar",
      caption: "A cover image inside the article",
      quote: "Good interfaces stay quiet until you need them.",
      quoteAuthor: "Design notes",
      heading3: "Code and notes",
      paragraph3:
        "Code stays left-to-right even on right-to-left pages, and callouts keep the same glass surface.",
      infoText: "Dara UI ships three themes out of the box.",
      tipText: "Use the glow prop sparingly for emphasis.",
      warningText: "Blur is expensive on very large layers.",
      dangerText: "Never put secrets in a public component.",
      pull: "Calm interfaces are built from small, quiet decisions.",
      pullAuthor: "Style guide",
    },
    textarea: {
      title: "Textarea",
      label: "Comment",
      placeholder: "Write your comment...",
      helper: "Be kind, be clear.",
      error: "A comment needs at least 10 characters",
      success: "Ready to send",
      grow: "Grows with the text",
    },
    tags: {
      title: "Tags",
      reset: "Restore tags",
    },
    pagination: {
      title: "Pagination",
    },
    breadcrumbs: {
      title: "Breadcrumbs",
      home: "Home",
      blog: "Blog",
      guides: "Guides",
      theming: "Theming",
      design: "Design",
      post: "Building a calm glass interface",
    },
  },
  engagement: {
    author: {
      title: "Author card",
      name: "Site editor",
      role: "Design lead",
      bio: "Writes about interface design, accessibility and the small details that make software feel calm.",
    },
    share: {
      title: "Share bar",
      postTitle: "Building a calm glass interface",
    },
    buttons: {
      title: "Icon buttons and toggles",
      like: "Like",
      save: "Save",
      share: "Share",
      loading: "Loading",
      variants: "Variants",
    },
    reactions: {
      title: "Reactions",
    },
    postNav: {
      title: "Post navigation",
      previousTitle: "Designing calm dark interfaces",
      previousExcerpt: "Contrast, glow and quiet motion.",
      nextTitle: "A field guide to glassmorphism",
      nextExcerpt: "When blur helps and when it hurts.",
      related1Title: "Building a design system from scratch",
      related1Excerpt: "From tokens to components.",
      related2Title: "Mastering 3D hover effects",
      related2Excerpt: "Smooth tilt for cards and images.",
      category: "Design",
    },
    skeleton: {
      title: "Skeleton loading",
      switch: "Loading",
      cardTitle: "The Future of Glassmorphism in UI Design",
      cardExcerpt:
        "Explore how glassmorphism is evolving and why it has become a go-to style.",
      cardAuthor: "Guest writer",
      article: "Article placeholder",
    },
    emptyState: {
      title: "Empty states",
      query: "glassmorphism",
    },
    search: {
      title: "Search dialog",
      open: "Open the search dialog",
      hint: "Press Ctrl+K anywhere on this page to open the global search.",
      categoryPosts: "Posts",
      categoryPages: "Pages",
      post1: "Building a calm glass interface",
      post1Desc: "Tokens, blur and glow",
      post2: "Designing calm dark interfaces",
      post2Desc: "Contrast and quiet motion",
      post3: "RTL layouts that mirror",
      post3Desc: "Logical properties",
      page1: "Components",
      page1Desc: "Every Dara UI component",
      page2: "Themes",
      page2Desc: "Nightfall, Daylight and Dracula",
    },
    comments: {
      title: "Comments",
      author1: "First reader",
      body1:
        "The glow on the cards is perfect. Did you tune the blur per theme?",
      author2: "Site editor",
      badge: "Author",
      body2: "Yes, daylight uses a softer blur and a brighter highlight.",
      author3: "Second reader",
      body3: "Loved the RTL section, the threads mirror really well.",
    },
    newsletter: {
      title: "Newsletter",
    },
    table: {
      title: "Table",
      component: "Component",
      category: "Category",
      size: "Size (KB)",
      status: "Status",
      stable: "Stable",
      beta: "Beta",
      caption: "Components",
      categories: {
        actions: "Actions",
        forms: "Forms",
        effects: "Effects",
        feedback: "Feedback",
        blog: "Blog",
      },
    },
    zoom: {
      title: "Image zoom",
      alt: "A calm landscape",
      caption: "Click the image to open the lightbox",
    },
    divider: {
      title: "Dividers",
      label: "Continue reading",
    },
    reader: {
      title: "Reader controls",
      heading: "Reading in the dark",
      paragraph1:
        "Change the text size and the line width and watch this article follow. Glass surfaces, soft glow and calm motion make long reading comfortable.",
      paragraph2:
        "Settings are applied through two CSS variables, so any element that reads them works, not only Prose.",
    },
  },
  site: {
    jumpTo: "Jump to page",
    groups: {
      guides: "Getting started",
      components: "Components",
      examples: "Examples",
    },
    nav: {
      home: "Home",
      docs: "Docs",
      components: "Components",
      examples: "Examples",
    },
    home: {
      start: "Get started",
      browse: "Browse components",
      featuresTitle: "Built for calm interfaces",
      featuresText:
        "Every piece shares the same tokens, so pages stay consistent without extra work.",
      features: {
        glass: {
          title: "Glass surfaces",
          text: "Translucent layers, soft borders and a shared glow layer that never gets clipped.",
        },
        themes: {
          title: "Three themes",
          text: "Switch between dark, light and purple themes or add your own with CSS variables.",
        },
        rtl: {
          title: "Right-to-left ready",
          text: "Logical spacing and live direction detection mirror every layout.",
        },
        effects: {
          title: "Living backgrounds",
          text: "Terrain, rain, particles and more, tuned to stay out of the way.",
        },
      },
      componentsTitle: "Explore by category",
      componentsText:
        "Each page shows live examples together with the code that produced them.",
      examplesTitle: "Built with Dara UI",
      examplesText:
        "Full layouts made only from the components in this library.",
      open: "Open example",
    },
    effects: {
      controls: "Background playground",
      decorations: "Decorations",
      ring: "Gradient ring",
    },
    guides: {
      introduction: {
        title: "Introduction",
        description: "What Dara UI is and how its pieces fit together.",
        lead: "Dara UI is a React component library built around glass surfaces, soft glow and calm motion. Every component reads its colors from CSS variables, so the whole interface follows the active theme.",
        whatTitle: "What you get",
        pointGlass:
          "Forms, navigation, feedback, cards and article components that share one visual language",
        pointThemes: "Three built-in themes and a simple way to add more",
        pointRtl: "Translations and full right-to-left support out of the box",
        pointMotion:
          "Animated backgrounds and micro-interactions that respect reduced motion",
        peekTitle: "A quick look",
        peekText:
          "Wrap your app with the providers once, then use any component.",
        tip: "Every example on these pages is a live component. Change the theme or the language from the navbar and watch them update.",
        nextTitle: "Next steps",
        nextText:
          "Install the package, then pick a theme and a language setup.",
      },
      installation: {
        title: "Installation",
        description: "Add the package, load the styles and wrap your app.",
        installTitle: "Install the package",
        installText: "React 18 or newer is required as a peer dependency.",
        stylesTitle: "Load the styles",
        stylesText:
          "Projects without Tailwind import the prebuilt stylesheet once, at the root of the app.",
        tailwindText:
          "Projects that already use Tailwind v4 import the Tailwind entry from their main CSS file instead.",
        warning:
          "Don't load both files. The prebuilt stylesheet carries its own copy of the Tailwind utilities and can override your responsive classes.",
        providersTitle: "Add the providers",
        providersText:
          "Providers are optional, but they enable theme switching, translations, toasts and the page loader.",
        doneTitle: "You're ready",
        doneText: "Pick any category and copy its examples. Start with",
      },
      theming: {
        title: "Theming",
        description: "Switch between built-in themes or create your own.",
        builtInTitle: "Built-in themes",
        builtInText:
          "Themes are applied with the data-theme attribute on the html element.",
        nightfall:
          "Nightfall: the default dark theme with violet and cyan accents",
        daylight: "Daylight: a light theme with the same accent language",
        dracula: "Dracula: a soft purple dark theme",
        switchTitle: "Switching themes",
        switchText:
          "ThemeProvider stores the choice and ThemeChanger lets visitors pick one.",
        live: "Live theme switcher",
        customTitle: "Custom themes",
        customText:
          "Declare colors in CSS and pass the theme names to the provider. For a built-in name, only the colors you declare change and its icon stays.",
        tip: "Keep only the themes you need with the builtIn prop. With a single theme, ThemeChanger hides itself.",
      },
      localization: {
        title: "Localization",
        description:
          "Translate the built-in labels and support right-to-left languages.",
        setupTitle: "Set up translations",
        setupText:
          "I18nProvider sets the lang and dir attributes on the html element and remembers the choice.",
        customTitle: "Your own strings",
        customText:
          "Merge your keys with the built-in ones. Missing keys fall back to English.",
        rtlTitle: "Right-to-left layouts",
        rtlText:
          "Components use logical properties and watch the document direction, so they mirror as soon as a right-to-left language is active.",
        live: "Live language switcher",
        hookTitle: "Reading translations",
        hookText: "useI18n works anywhere, even without a provider.",
        tip: "Pass a single language to the provider to build a one-language app. LanguageChanger hides itself.",
      },
    },
    examples: {
      preview: "Preview",
      code: "Code",
      "blog-post": {
        title: "Blog post",
        description:
          "An article page with a header, typography, reactions, sharing and an author card.",
      },
      dashboard: {
        title: "Dashboard",
        description:
          "An overview screen with key numbers, a sortable table and weekly goals.",
      },
      landing: {
        title: "Landing page",
        description:
          "A product page with a hero, features, pricing and a newsletter form.",
      },
    },
    content: {
      blog: {
        title: "A calmer way to design dark interfaces",
        excerpt:
          "Small decisions about contrast, spacing and motion that make long sessions easier on the eyes.",
        category: "Design",
        tagOne: "interface",
        tagTwo: "accessibility",
        author: "Site editor",
        role: "Design lead",
        intro:
          "Dark interfaces are easy to get wrong. Pure black backgrounds and bright text tire the eyes, while too little contrast makes everything blur together. A few simple rules keep the balance.",
        headingOne: "Start with soft contrast",
        paragraphOne:
          "Use a deep but not black background and slightly dimmed text. Save the brightest color for the things people need to act on.",
        tip: "Check every color pair in both themes before you ship it.",
        headingTwo: "Let motion explain",
        paragraphTwo:
          "Animations should answer an action, not decorate the page.",
        pointOne: "Keep transitions short",
        pointTwo: "Fade large surfaces instead of sliding them",
        pointThree: "Turn effects off for people who prefer less motion",
        end: "Thanks for reading",
        bio: "Writes about interface design, accessibility and the small details that make software feel calm.",
      },
      dashboard: {
        title: "Overview",
        subtitle: "A summary of this week's activity.",
        export: "Export",
        create: "New project",
        visitors: "Visitors",
        revenue: "Revenue",
        tickets: "Open tickets",
        goals: "WEEKLY GOALS",
        caption: "Active projects",
        project: "Project",
        team: "Team",
        progress: "Progress",
        status: "Status",
        onTrack: "On track",
        atRisk: "At risk",
        done: "Done",
        rowOne: "Website refresh",
        rowTwo: "Mobile app",
        rowThree: "Help center",
        rowFour: "Billing update",
        teamDesign: "Design",
        teamProduct: "Product",
        teamSupport: "Support",
        teamFinance: "Finance",
        goalReviews: "Reviews",
        goalReleases: "Releases",
        goalReplies: "Replies",
      },
      landing: {
        badge: "New release",
        title: "Build interfaces that feel calm",
        subtitle:
          "A complete set of glass components, themes and effects for React apps.",
        primary: "Start free",
        secondary: "View components",
        featuresTitle: "Everything in one place",
        featureOneTitle: "Ready to use",
        featureOneText: "Dozens of components that work together from day one.",
        featureTwoTitle: "Any language",
        featureTwoText: "Built-in translations and full right-to-left support.",
        featureThreeTitle: "Fast by default",
        featureThreeText:
          "Effects pause when hidden and respect reduced motion.",
        pricingTitle: "Simple pricing",
        popular: "Popular",
        perMonth: "/ month",
        starter: "Starter",
        pro: "Pro",
        team: "Team",
        choose: "Choose plan",
        planOne: "One project",
        planTwo: "Unlimited projects",
        planThree: "Shared workspace",
        supportBasic: "Community support",
        supportPriority: "Priority support",
        supportDedicated: "Dedicated support",
      },
    },
  },
  carousel: {
    cardsTitle: "Card carousel",
    productsTitle: "Product carousel",
    fadeTitle: "Fade carousel",
    hint: "Swipe, use the arrow keys or press the buttons. Slides per view follow the width of the container.",
    fadeHint:
      "This one plays by itself, pauses on hover and while it is out of view.",
    slides: {
      one: {
        title: "Glass at night",
        text: "Translucent layers keep the background alive without stealing attention from the text.",
      },
      two: {
        title: "Glow with purpose",
        text: "Soft light marks focus, progress and success, and stays quiet the rest of the time.",
      },
      three: {
        title: "Calm motion",
        text: "Every animation answers an action and steps aside for people who prefer less movement.",
      },
    },
  },
};

export default en;
