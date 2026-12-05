// ========================================
// DEMO TRANSLATIONS
// ========================================

export const demoTranslations = {
  // ============================================
  // ENGLISH
  // ============================================
  en: {
    demo: {
      hero: {
        version: "v{{version}} - The Digital Archives",
        title: "DARA UI",
        subtitle:
          "A design system discovered inside a futuristic archive hidden beneath the snow.",
      },
      navLabel: "Sections",
      docs: "Storybook docs",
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
          name: "Dara",
          bio: "Building futuristic interfaces one glass card at a time. Archivist of the digital snowstorm.",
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
          archive: "Archive",
          quests: "Quests",
          stats: "Stats",
          settings: "Settings",
          archiveContent:
            "Browse encrypted Jedi records, holocrons and mission logs from the archive.",
          questsContent:
            "Active missions, bounties and side quests await your attention, Padawan.",
          statsContent:
            "Track your Force alignment, XP gains and cybernetic enhancement levels.",
          settingsContent:
            "Configure your HUD, theme mode and archive encryption preferences.",
        },
        accordion: {
          title: "Accordions",
          single: "Single",
          multiple: "Multiple",
          q1: "What is Dara UI?",
          a1: "Dara UI is a design system that feels like an interface discovered inside a futuristic archive hidden beneath the snow. It blends glassmorphism, cyberpunk, gothic aesthetics, Apple minimalism and anime HUD elements.",
          q2: "Which themes are available?",
          a2: "Nightfall (default), Daylight (light) and Dracula (purple).",
          q3: "How do I install it?",
          a3: "Run npm install dara-ui, then import { Button, Card, Input } from 'dara-ui'. It works with Vite, Next.js and CRA.",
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
        toast: {
          title: "Toast notifications",
          success: "Success toast",
          error: "Error toast",
          warning: "Warning toast",
          info: "Info toast",
          successMessage: "Mission complete! +300 XP earned.",
          errorMessage: "Connection lost. Retrying...",
          warningMessage: "Please check your connection.",
          infoMessage: "Archives are being indexed.",
        },
        modal: {
          title: "Modals",
          open: "Open modal",
          openLarge: "Open large modal",
          archiveAccess: "Archive access",
          accept: "Accept mission",
          description:
            "You've discovered a sealed Jedi archive fragment. This modal uses a heavy glass surface with a 30px blur, a scale-in animation and renders through a React portal.",
          largeTitle: "Sealed vault",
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
          buildCMS: "Build CMS",
          buildCMSDesc:
            "Deploy the encrypted Jedi archive interface before the snow melts.",
          secureArchives: "Secure archives",
          secureArchivesDesc:
            "Implement end-to-end encryption for all data stored in the archive.",
          reviews: "Complete 3 code reviews",
          tests: "Write 5 unit tests",
        },
        character: {
          title: "Character cards",
          daraName: "Dara",
          daraSubtitle: "Jedi Archivist",
          daraQuote: "The dark is not to be feared - it is to be archived.",
          humanCyborg: "Human/Cyborg",
          jediOrder: "Jedi Order",
          cipherName: "Cipher",
          cipherSubtitle: "Netrunner",
          cipherQuote: "The code is the key to everything.",
          cyborg: "Cyborg",
          netwatch: "Netwatch",
          force: "Force",
          combat: "Combat",
          intelligence: "Intelligence",
          wisdom: "Wisdom",
          hacking: "Hacking",
          stealth: "Stealth",
          agility: "Agility",
        },
        stats: {
          title: "Stats widgets",
          force: "FORCE STATS",
          vitals: "VITALS",
          health: "Health",
          mana: "Mana",
          stamina: "Stamina",
        },
        product: {
          title: "Product cards",
          layouts: "Product layouts",
          limited: "Limited",
          items: {
            cyberpunk: {
              title: "Cyberpunk 2077 - Collector's Edition",
              description:
                "Limited edition collector's set with art book, steelbook case and exclusive digital content.",
              category: "Gaming",
            },
            holocron: {
              title: "Jedi Holocron - Limited Run",
              description:
                "Authentic Jedi holocron replica with light and sound effects. Limited to 500 units worldwide.",
              category: "Collectibles",
            },
            controller: {
              title: "Neon Samurai Controller",
              description:
                "Wireless controller with RGB lighting, programmable back buttons and a low-latency connection.",
              category: "Accessories",
            },
            shard: {
              title: "Data Shard - Encrypted",
              description:
                "Encrypted data shard holding classified archive fragments. Requires level 5 clearance.",
              category: "Data",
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
                "Explore how glassmorphism is evolving and why it has become the go-to aesthetic for modern interfaces.",
              author: "Jane Doe",
              category: "Design",
            },
            system: {
              title: "Building a Design System from Scratch",
              excerpt:
                "A practical guide to building a design system that scales, from tokens to components.",
              author: "John Smith",
              category: "Development",
            },
            tilt: {
              title: "Mastering 3D Hover Effects in React",
              excerpt:
                "Learn how to build smooth 3D tilt effects for cards, images and interactive elements.",
              author: "Alex Rivers",
              category: "React",
            },
            cyberpunk: {
              title: "The Art of Cyberpunk Aesthetics",
              excerpt:
                "Dive into the cyberpunk aesthetic and how it shapes modern UI design.",
              author: "Taylor Night",
              category: "Aesthetics",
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
    },
  },

  // ============================================
  // PERSIAN
  // ============================================
  fa: {
    demo: {
      hero: {
        version: "نسخه {{version}} - آرشیو دیجیتال",
        title: "دارا UI",
        subtitle:
          "یک سیستم طراحی که در آرشیوی آینده‌نگرانه و پنهان‌شده زیر برف کشف شده است.",
      },
      navLabel: "بخش‌ها",
      docs: "مستندات استوری‌بوک",
      backToTop: "بازگشت به بالا",
      sections: {
        actions: {
          title: "اقدامات",
          description:
            "دکمه‌ها، نشان‌ها، آواتارها و راهنماها برای کنش‌های روزمره‌ی رابط کاربری.",
        },
        forms: {
          title: "فرم‌ها",
          description:
            "ورودی‌ها و کنترل‌هایی که سطح شیشه‌ای و درخشش فوکوس یکسانی دارند.",
        },
        display: {
          title: "نمایش داده",
          description:
            "تب‌ها، آکاردئون‌ها، نوارهای پیشرفت و نمایش با اسکرول برای محتوای ساختارمند.",
        },
        feedback: {
          title: "بازخورد",
          description:
            "توست‌ها، مودال‌ها و لودرهایی که به کار تازه‌ی کاربر واکنش نشان می‌دهند.",
        },
        cards: {
          title: "کارت‌ها",
          description:
            "روی هر کارت نشانگر را ببرید: درخشش نرم به سمت نشانگر می‌لغزد و آیکون‌ها جهش خود را کامل می‌کنند.",
        },
        layout: {
          title: "چیدمان",
          description: "سایدبار، فوتر و تغییردهنده‌های تم و زبان.",
        },
      },
      controls: {
        background: "پس‌زمینه",
        customCursor: "مکان‌نمای سفارشی",
        opacity: "شفافیت",
        density: "تراکم",
        blur: "محوشدگی",
        lightning: "رعد و برق",
        sound: "صدا",
        volume: "بلندی صدا",
      },
      backgrounds: {
        topography: "توپوگرافی",
        particles: "ذرات",
        rain: "باران",
        tetris: "تتریس",
        matrix: "ماتریکس",
        globe: "کره زمین",
        aurora: "شفق",
        glow: "درخشش",
        none: "هیچ‌کدام",
      },
      footer: {
        components: "کامپوننت‌ها",
        project: "پروژه",
        rights: "© ۲۰۲۶ دارا UI",
      },
      labels: {
        primary: "اصلی",
        secondary: "ثانویه",
        accent: "تأکیدی",
        gradient: "گرادیان",
        glass: "شیشه‌ای",
        solid: "توپر",
        outline: "خطی",
        danger: "خطر",
        success: "موفق",
        warning: "هشدار",
        small: "کوچک",
        medium: "متوسط",
        large: "بزرگ",
        disabled: "غیرفعال",
        loading: "در حال بارگذاری",
        error: "خطا",
        top: "بالا",
        bottom: "پایین",
        left: "چپ",
        right: "راست",
      },
      actions: {
        buttons: {
          variants: "انواع دکمه",
          sizes: "اندازه‌ها و آیکون‌های دکمه",
          states: "حالت‌های دکمه",
          launch: "اجرا",
          next: "بعدی",
          link: "باز کردن به‌عنوان لینک",
          fullWidth: "عرض کامل",
          glowPrimary: "درخشش اصلی",
          glowAccent: "درخشش تأکیدی",
        },
        badges: {
          title: "نشان‌ها",
        },
        avatar: {
          title: "آواتارها",
          profile: "بلوک پروفایل",
          name: "دارا",
          bio: "ساخت رابط‌های آینده‌نگرانه، هر بار با یک کارت شیشه‌ای. بایگان طوفان برفی دیجیتال.",
        },
        tooltip: {
          title: "راهنماها",
          hint: "راهنمای {{variant}}",
        },
      },
      forms: {
        inputs: {
          title: "ورودی‌ها",
          sizes: "اندازه‌های ورودی",
          username: "نام کاربری",
          usernamePlaceholder: "نام کاربری را وارد کنید",
          email: "ایمیل",
          emailPlaceholder: "ایمیل را وارد کنید",
          emailHelper: "ما ایمیل شما را هرگز با کسی به اشتراک نمی‌گذاریم.",
          password: "رمز عبور",
          passwordPlaceholder: "رمز عبور را وارد کنید",
          search: "جستجو",
          successMessage: "عالی به نظر می‌رسد!",
          errorMessage: "مشکلی پیش آمده است",
        },
        dropdown: {
          title: "منوهای کشویی",
          framework: "فریم‌ورک",
          selectFramework: "یک فریم‌ورک انتخاب کنید...",
          searchPlaceholder: "جستجوی فریم‌ورک...",
          icons: "با آیکون",
          selectOption: "یک گزینه انتخاب کنید...",
          profile: "پروفایل",
          settings: "تنظیمات",
          favorites: "علاقه‌مندی‌ها",
          errorMessage: "لطفاً یک گزینه انتخاب کنید",
        },
        checkbox: {
          title: "چک‌باکس‌ها",
          unchecked: "بدون تیک",
          checked: "تیک‌خورده با درخشش",
        },
        switch: {
          title: "سوئیچ‌ها",
          off: "خاموش",
          glowOn: "روشن با درخشش",
          icons: "با آیکون",
        },
        radio: {
          title: "دکمه‌های رادیویی",
          free: "رایگان",
          pro: "حرفه‌ای",
          enterprise: "سازمانی",
        },
        range: {
          title: "لغزنده‌ها",
          volume: "صدا",
          brightness: "روشنایی",
          contrast: "کنتراست",
          price: "قیمت",
        },
      },
      display: {
        tabs: {
          title: "تب‌ها",
          archive: "آرشیو",
          quests: "ماموریت‌ها",
          stats: "آمار",
          settings: "تنظیمات",
          archiveContent:
            "سوابق رمزگذاری‌شده‌ی جدای، هولوکرون‌ها و گزارش ماموریت‌های آرشیو را مرور کنید.",
          questsContent:
            "ماموریت‌های فعال، جایزه‌ها و ماموریت‌های فرعی منتظر شما هستند، پادوان.",
          statsContent:
            "هم‌ترازی نیرو، افزایش XP و سطح ارتقاهای سایبرنتیک خود را دنبال کنید.",
          settingsContent:
            "رابط HUD، حالت تم و تنظیمات رمزگذاری آرشیو را پیکربندی کنید.",
        },
        accordion: {
          title: "آکاردئون‌ها",
          single: "تکی",
          multiple: "چندگانه",
          q1: "دارا UI چیست؟",
          a1: "دارا UI یک سیستم طراحی است که حس رابطی را دارد که در آرشیوی آینده‌نگرانه و پنهان‌شده زیر برف کشف شده است. این سیستم شیشه‌ای‌گرایی، سایبرپانک، زیبایی‌شناسی گوتیک، مینیمالیسم اپل و عناصر HUD انیمه را با هم ترکیب می‌کند.",
          q2: "چه تم‌هایی در دسترس است؟",
          a2: "Nightfall (پیش‌فرض)، Daylight (روشن) و Dracula (بنفش).",
          q3: "چگونه آن را نصب کنم؟",
          a3: "دستور npm install dara-ui را اجرا کنید، سپس import { Button, Card, Input } from 'dara-ui' را بنویسید. با Vite، Next.js و CRA کار می‌کند.",
        },
        progress: {
          title: "پیشرفت",
        },
        xpbar: {
          title: "نوار تجربه و رتبه‌ها",
          rankProgress: "پیشرفت رتبه",
          tier: "سطح",
          points: "امتیاز",
          common: "معمولی",
          uncommon: "غیرمعمول",
          rare: "کمیاب",
          epic: "حماسی",
        },
        reveal: {
          title: "نمایش با اسکرول",
          hook: "هوک useScrollReveal",
          hookText: "این کارت از طریق هوک ظاهر می‌شود.",
          hint: "برای پخش دوباره‌ی انیمیشن‌ها، اسکرول کنید و برگردید.",
        },
      },
      feedback: {
        toast: {
          title: "اعلان‌های توست",
          success: "توست موفقیت",
          error: "توست خطا",
          warning: "توست هشدار",
          info: "توست اطلاعات",
          successMessage: "ماموریت انجام شد! +300 XP دریافت شد.",
          errorMessage: "اتصال قطع شد. در حال تلاش مجدد...",
          warningMessage: "لطفاً اتصال خود را بررسی کنید.",
          infoMessage: "آرشیوها در حال نمایه‌سازی هستند.",
        },
        modal: {
          title: "مودال‌ها",
          open: "باز کردن مودال",
          openLarge: "باز کردن مودال بزرگ",
          archiveAccess: "دسترسی به آرشیو",
          accept: "پذیرش ماموریت",
          description:
            "شما یک قطعه‌ی مهروموم‌شده از آرشیو جدای را کشف کرده‌اید. این مودال از سطح شیشه‌ای ضخیم با محوشدگی ۳۰ پیکسل و انیمیشن بزرگ‌شدن استفاده می‌کند و از طریق پورتال ری‌اکت رندر می‌شود.",
          largeTitle: "طاق مهروموم‌شده",
          largeDescription:
            "آن را با دکمه‌ی بستن، کلیک روی پس‌زمینه یا کلید Escape ببندید.",
        },
        pageLoader: {
          shapes: "شکل‌های لودر صفحه",
          overlay: "لودر تمام‌صفحه",
          spinner: "چرخان",
          ring: "حلقه‌ای",
          dots: "نقطه‌ای",
          pulse: "ضربانی",
          bars: "میله‌ای",
          route: "شبیه‌سازی تغییر مسیر",
          fetch: "شبیه‌سازی دریافت داده",
          upload: "شبیه‌سازی آپلود",
          navigating: "در حال انتقال...",
          fetching: "در حال دریافت داده...",
          uploading: "در حال آپلود...",
        },
      },
      cards: {
        variants: "انواع کارت",
        glow: "درخشش کارت",
        hover: "برای شناور شدن، نشانگر را روی آن ببرید",
        quest: {
          title: "کارت‌های ماموریت",
          buildCMS: "ساخت CMS",
          buildCMSDesc:
            "رابط آرشیو رمزگذاری‌شده‌ی جدای را پیش از آب‌شدن برف‌ها مستقر کنید.",
          secureArchives: "ایمن‌سازی آرشیو",
          secureArchivesDesc:
            "رمزگذاری سرتاسری را برای همه‌ی داده‌های ذخیره‌شده در آرشیو پیاده کنید.",
          reviews: "انجام ۳ بازبینی کد",
          tests: "نوشتن ۵ تست واحد",
        },
        character: {
          title: "کارت‌های شخصیت",
          daraName: "دارا",
          daraSubtitle: "بایگان جدای",
          daraQuote: "از تاریکی نباید ترسید - باید آن را بایگانی کرد.",
          humanCyborg: "انسان/سایبورگ",
          jediOrder: "فرقه‌ی جدای",
          cipherName: "سایفر",
          cipherSubtitle: "نت‌رانر",
          cipherQuote: "کد، کلید همه‌چیز است.",
          cyborg: "سایبورگ",
          netwatch: "نت‌واچ",
          force: "نیرو",
          combat: "رزم",
          intelligence: "هوش",
          wisdom: "خرد",
          hacking: "هک",
          stealth: "پنهان‌کاری",
          agility: "چابکی",
        },
        stats: {
          title: "ویجت‌های آمار",
          force: "آمار نیرو",
          vitals: "نشانه‌های حیاتی",
          health: "سلامت",
          mana: "مانا",
          stamina: "استقامت",
        },
        product: {
          title: "کارت‌های محصول",
          layouts: "چیدمان‌های محصول",
          limited: "محدود",
          items: {
            cyberpunk: {
              title: "سایبرپانک ۲۰۷۷ - نسخه‌ی کلکسیونی",
              description:
                "مجموعه‌ی کلکسیونی نسخه‌ی محدود با کتاب هنری، قاب فلزی و محتوای دیجیتال اختصاصی.",
              category: "بازی",
            },
            holocron: {
              title: "هولوکرون جدای - نسخه‌ی محدود",
              description:
                "نمونه‌ی بازسازی‌شده‌ی اصیل هولوکرون جدای با جلوه‌های نور و صدا. محدود به ۵۰۰ عدد در سراسر جهان.",
              category: "کلکسیونی",
            },
            controller: {
              title: "کنترلر سامورایی نئون",
              description:
                "کنترلر بی‌سیم با نورپردازی RGB، دکمه‌های پشتی قابل برنامه‌ریزی و تأخیر کم.",
              category: "لوازم جانبی",
            },
            shard: {
              title: "شارد داده - رمزگذاری‌شده",
              description:
                "شارد داده‌ی رمزگذاری‌شده شامل قطعه‌های طبقه‌بندی‌شده‌ی آرشیو. نیازمند مجوز سطح ۵.",
              category: "داده",
            },
          },
        },
        blog: {
          title: "کارت‌های وبلاگ",
          layouts: "چیدمان‌های وبلاگ",
          tagDesign: "طراحی",
          tagTutorial: "آموزشی",
          items: {
            glass: {
              title: "آینده‌ی شیشه‌ای‌گرایی در طراحی رابط کاربری",
              excerpt:
                "بررسی می‌کنیم شیشه‌ای‌گرایی چگونه تکامل می‌یابد و چرا به زیبایی‌شناسی اصلی رابط‌های مدرن تبدیل شده است.",
              author: "جین دو",
              category: "طراحی",
            },
            system: {
              title: "ساخت یک سیستم طراحی از صفر",
              excerpt:
                "راهنمای عملی ساخت سیستم طراحی مقیاس‌پذیر، از توکن‌ها تا کامپوننت‌ها.",
              author: "جان اسمیت",
              category: "توسعه",
            },
            tilt: {
              title: "تسلط بر جلوه‌های هاور سه‌بعدی در ری‌اکت",
              excerpt:
                "یاد بگیرید جلوه‌های چرخش سه‌بعدی نرم را برای کارت‌ها، تصاویر و عناصر تعاملی بسازید.",
              author: "الکس ریورز",
              category: "ری‌اکت",
            },
            cyberpunk: {
              title: "هنر زیبایی‌شناسی سایبرپانک",
              excerpt:
                "به زیبایی‌شناسی سایبرپانک و تأثیر آن بر طراحی رابط کاربری مدرن می‌پردازیم.",
              author: "تیلور نایت",
              category: "زیبایی‌شناسی",
            },
          },
        },
      },
      layout: {
        sidebar: {
          title: "سایدبار",
          main: "اصلی",
          management: "مدیریت",
          dashboard: "داشبورد",
          projects: "پروژه‌ها",
          settings: "تنظیمات",
          dashboardContent:
            "به داشبورد خود خوش آمدید. در اینجا نمای کلی پروژه‌ها و فعالیت تیم را می‌بینید.",
          projectsContent:
            "همه‌ی پروژه‌های خود را یک‌جا مدیریت کنید. شما ۱۲ پروژه‌ی فعال دارید.",
          settingsContent:
            "ترجیحات برنامه و تنظیمات حساب کاربری را پیکربندی کنید.",
        },
        footer: {
          title: "فوتر",
        },
        changers: {
          title: "تغییردهنده‌های تم و زبان",
        },
      },
    },
  },

  // ============================================
  // FRENCH
  // ============================================
  fr: {
    demo: {
      hero: {
        version: "v{{version}} - Les Archives Numériques",
        title: "DARA UI",
        subtitle:
          "Un système de design découvert dans une archive futuriste cachée sous la neige.",
      },
      navLabel: "Sections",
      docs: "Documentation Storybook",
      backToTop: "Retour en haut",
      sections: {
        actions: {
          title: "Actions",
          description:
            "Boutons, badges, avatars et infobulles pour les actions courantes de l'interface.",
        },
        forms: {
          title: "Formulaires",
          description:
            "Champs et contrôles partageant la même surface en verre et la même lueur de focus.",
        },
        display: {
          title: "Affichage des données",
          description:
            "Onglets, accordéons, barres de progression et révélations au défilement pour du contenu structuré.",
        },
        feedback: {
          title: "Retours",
          description:
            "Toasts, modales et chargeurs qui réagissent à l'action de l'utilisateur.",
        },
        cards: {
          title: "Cartes",
          description:
            "Survolez une carte : la lueur suit doucement votre curseur et les icônes terminent leur animation.",
        },
        layout: {
          title: "Disposition",
          description:
            "La barre latérale, le pied de page et les sélecteurs de thème et de langue.",
        },
      },
      controls: {
        background: "Arrière-plan",
        customCursor: "Curseur personnalisé",
        opacity: "Opacité",
        density: "Densité",
        blur: "Flou",
        lightning: "Éclairs",
        sound: "Son",
        volume: "Volume",
      },
      backgrounds: {
        topography: "Topographie",
        particles: "Particules",
        rain: "Pluie",
        tetris: "Tetris",
        matrix: "Matrix",
        globe: "Globe",
        aurora: "Aurore",
        glow: "Lueur",
        none: "Aucun",
      },
      footer: {
        components: "Composants",
        project: "Projet",
        rights: "© 2026 Dara UI",
      },
      labels: {
        primary: "Primaire",
        secondary: "Secondaire",
        accent: "Accent",
        gradient: "Dégradé",
        glass: "Verre",
        solid: "Plein",
        outline: "Contour",
        danger: "Danger",
        success: "Succès",
        warning: "Avertissement",
        small: "Petit",
        medium: "Moyen",
        large: "Grand",
        disabled: "Désactivé",
        loading: "Chargement",
        error: "Erreur",
        top: "Haut",
        bottom: "Bas",
        left: "Gauche",
        right: "Droite",
      },
      actions: {
        buttons: {
          variants: "Variantes de boutons",
          sizes: "Tailles et icônes des boutons",
          states: "États des boutons",
          launch: "Lancer",
          next: "Suivant",
          link: "Ouvrir comme lien",
          fullWidth: "Pleine largeur",
          glowPrimary: "Lueur primaire",
          glowAccent: "Lueur accent",
        },
        badges: {
          title: "Badges",
        },
        avatar: {
          title: "Avatars",
          profile: "Bloc de profil",
          name: "Dara",
          bio: "Construction d'interfaces futuristes, une carte en verre à la fois. Archiviste de la tempête de neige numérique.",
        },
        tooltip: {
          title: "Infobulles",
          hint: "Infobulle {{variant}}",
        },
      },
      forms: {
        inputs: {
          title: "Champs de saisie",
          sizes: "Tailles des champs",
          username: "Nom d'utilisateur",
          usernamePlaceholder: "Entrez votre nom d'utilisateur",
          email: "E-mail",
          emailPlaceholder: "Entrez votre e-mail",
          emailHelper: "Nous ne partagerons jamais votre e-mail.",
          password: "Mot de passe",
          passwordPlaceholder: "Entrez votre mot de passe",
          search: "Recherche",
          successMessage: "Tout est bon !",
          errorMessage: "Une erreur s'est produite",
        },
        dropdown: {
          title: "Listes déroulantes",
          framework: "Framework",
          selectFramework: "Sélectionnez un framework...",
          searchPlaceholder: "Rechercher un framework...",
          icons: "Avec icônes",
          selectOption: "Sélectionnez une option...",
          profile: "Profil",
          settings: "Paramètres",
          favorites: "Favoris",
          errorMessage: "Veuillez choisir une option",
        },
        checkbox: {
          title: "Cases à cocher",
          unchecked: "Décochée",
          checked: "Cochée avec lueur",
        },
        switch: {
          title: "Interrupteurs",
          off: "Désactivé",
          glowOn: "Activé avec lueur",
          icons: "Avec icônes",
        },
        radio: {
          title: "Boutons radio",
          free: "Gratuit",
          pro: "Pro",
          enterprise: "Entreprise",
        },
        range: {
          title: "Curseurs",
          volume: "Volume",
          brightness: "Luminosité",
          contrast: "Contraste",
          price: "Prix",
        },
      },
      display: {
        tabs: {
          title: "Onglets",
          archive: "Archives",
          quests: "Quêtes",
          stats: "Statistiques",
          settings: "Paramètres",
          archiveContent:
            "Parcourez les enregistrements Jedi chiffrés, les holocrons et les journaux de mission de l'archive.",
          questsContent:
            "Missions actives, primes et quêtes secondaires attendent votre attention, Padawan.",
          statsContent:
            "Suivez votre alignement avec la Force, vos gains d'XP et vos niveaux d'amélioration cybernétique.",
          settingsContent:
            "Configurez votre HUD, votre mode de thème et vos préférences de chiffrement d'archive.",
        },
        accordion: {
          title: "Accordéons",
          single: "Unique",
          multiple: "Multiple",
          q1: "Qu'est-ce que Dara UI ?",
          a1: "Dara UI est un système de design qui donne l'impression d'une interface découverte dans une archive futuriste cachée sous la neige. Il mêle glassmorphisme, cyberpunk, esthétique gothique, minimalisme d'Apple et éléments de HUD d'anime.",
          q2: "Quels thèmes sont disponibles ?",
          a2: "Nightfall (par défaut), Daylight (clair) et Dracula (violet).",
          q3: "Comment l'installer ?",
          a3: "Lancez npm install dara-ui, puis import { Button, Card, Input } from 'dara-ui'. Compatible avec Vite, Next.js et CRA.",
        },
        progress: {
          title: "Progression",
        },
        xpbar: {
          title: "Barre d'XP et rangs",
          rankProgress: "PROGRESSION DE RANG",
          tier: "Niveau",
          points: "Points",
          common: "Commun",
          uncommon: "Peu commun",
          rare: "Rare",
          epic: "Épique",
        },
        reveal: {
          title: "Révélation au défilement",
          hook: "Hook useScrollReveal",
          hookText: "Cette carte apparaît grâce au hook.",
          hint: "Faites défiler puis revenez pour rejouer les animations.",
        },
      },
      feedback: {
        toast: {
          title: "Notifications toast",
          success: "Toast de succès",
          error: "Toast d'erreur",
          warning: "Toast d'avertissement",
          info: "Toast d'information",
          successMessage: "Mission terminée ! +300 XP gagnés.",
          errorMessage: "Connexion perdue. Nouvelle tentative...",
          warningMessage: "Veuillez vérifier votre connexion.",
          infoMessage: "Les archives sont en cours d'indexation.",
        },
        modal: {
          title: "Modales",
          open: "Ouvrir la modale",
          openLarge: "Ouvrir la grande modale",
          archiveAccess: "Accès aux archives",
          accept: "Accepter la mission",
          description:
            "Vous avez découvert un fragment d'archive Jedi scellé. Cette modale utilise une surface de verre épaisse avec un flou de 30 px, une animation d'apparition et un rendu via un portail React.",
          largeTitle: "Chambre forte scellée",
          largeDescription:
            "Fermez-la avec la croix, l'arrière-plan ou la touche Échap.",
        },
        pageLoader: {
          shapes: "Formes du chargeur de page",
          overlay: "Chargeur plein écran",
          spinner: "Rotation",
          ring: "Anneau",
          dots: "Points",
          pulse: "Pulsation",
          bars: "Barres",
          route: "Simuler un changement de route",
          fetch: "Simuler une récupération de données",
          upload: "Simuler un envoi",
          navigating: "Navigation...",
          fetching: "Récupération des données...",
          uploading: "Envoi en cours...",
        },
      },
      cards: {
        variants: "Variantes de carte",
        glow: "Lueur des cartes",
        hover: "Survolez pour flotter",
        quest: {
          title: "Cartes de quête",
          buildCMS: "Construire le CMS",
          buildCMSDesc:
            "Déployez l'interface d'archive Jedi chiffrée avant la fonte des neiges.",
          secureArchives: "Sécuriser les archives",
          secureArchivesDesc:
            "Mettez en place un chiffrement de bout en bout pour toutes les données de l'archive.",
          reviews: "Terminer 3 revues de code",
          tests: "Écrire 5 tests unitaires",
        },
        character: {
          title: "Cartes de personnage",
          daraName: "Dara",
          daraSubtitle: "Archiviste Jedi",
          daraQuote: "L'obscurité n'est pas à craindre - elle est à archiver.",
          humanCyborg: "Humain/Cyborg",
          jediOrder: "Ordre Jedi",
          cipherName: "Cipher",
          cipherSubtitle: "Netrunner",
          cipherQuote: "Le code est la clé de tout.",
          cyborg: "Cyborg",
          netwatch: "Netwatch",
          force: "Force",
          combat: "Combat",
          intelligence: "Intelligence",
          wisdom: "Sagesse",
          hacking: "Piratage",
          stealth: "Furtivité",
          agility: "Agilité",
        },
        stats: {
          title: "Widgets de statistiques",
          force: "STATS DE LA FORCE",
          vitals: "CONSTANTES",
          health: "Santé",
          mana: "Mana",
          stamina: "Endurance",
        },
        product: {
          title: "Cartes produit",
          layouts: "Dispositions produit",
          limited: "Édition limitée",
          items: {
            cyberpunk: {
              title: "Cyberpunk 2077 - Édition Collector",
              description:
                "Coffret collector en édition limitée avec artbook, boîtier steelbook et contenu numérique exclusif.",
              category: "Jeux",
            },
            holocron: {
              title: "Holocron Jedi - Édition limitée",
              description:
                "Réplique authentique d'holocron Jedi avec effets lumineux et sonores. Limitée à 500 exemplaires dans le monde.",
              category: "Objets de collection",
            },
            controller: {
              title: "Manette Samouraï Néon",
              description:
                "Manette sans fil avec éclairage RGB, boutons arrière programmables et connexion à faible latence.",
              category: "Accessoires",
            },
            shard: {
              title: "Fragment de données - Chiffré",
              description:
                "Fragment de données chiffré contenant des extraits d'archives classifiés. Nécessite une habilitation de niveau 5.",
              category: "Données",
            },
          },
        },
        blog: {
          title: "Cartes de blog",
          layouts: "Dispositions de blog",
          tagDesign: "design",
          tagTutorial: "tutoriel",
          items: {
            glass: {
              title: "L'avenir du glassmorphisme dans le design d'interface",
              excerpt:
                "Découvrez comment le glassmorphisme évolue et pourquoi il est devenu l'esthétique de référence des interfaces modernes.",
              author: "Jane Doe",
              category: "Design",
            },
            system: {
              title: "Construire un système de design de zéro",
              excerpt:
                "Un guide pratique pour bâtir un système de design évolutif, des tokens aux composants.",
              author: "John Smith",
              category: "Développement",
            },
            tilt: {
              title: "Maîtriser les effets de survol 3D dans React",
              excerpt:
                "Apprenez à créer des effets d'inclinaison 3D fluides pour les cartes, images et éléments interactifs.",
              author: "Alex Rivers",
              category: "React",
            },
            cyberpunk: {
              title: "L'art de l'esthétique cyberpunk",
              excerpt:
                "Plongez dans l'esthétique cyberpunk et son influence sur le design d'interface moderne.",
              author: "Taylor Night",
              category: "Esthétique",
            },
          },
        },
      },
      layout: {
        sidebar: {
          title: "Barre latérale",
          main: "Principal",
          management: "Gestion",
          dashboard: "Tableau de bord",
          projects: "Projets",
          settings: "Paramètres",
          dashboardContent:
            "Bienvenue sur votre tableau de bord. Vous y trouvez un aperçu de vos projets et de l'activité de votre équipe.",
          projectsContent:
            "Gérez tous vos projets au même endroit. Vous avez 12 projets actifs.",
          settingsContent:
            "Configurez les préférences de votre application et les paramètres de votre compte.",
        },
        footer: {
          title: "Pied de page",
        },
        changers: {
          title: "Sélecteurs de thème et de langue",
        },
      },
    },
  },
};
