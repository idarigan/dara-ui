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
        version: "v{{version}} - Glass design system",
        title: "DARA UI",
        subtitle:
          "A glass-first React design system with soft glow, calm motion and full right-to-left support.",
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
          statsContent:
            "Track weekly activity, completed work and team progress.",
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
          secureArchivesDesc:
            "Add end-to-end encryption for every stored file.",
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
    },
  },

  // ============================================
  // PERSIAN
  // ============================================
  fa: {
    demo: {
      hero: {
        version: "نسخه {{version}} - سیستم طراحی شیشه‌ای",
        title: "دارا UI",
        subtitle:
          "یک سیستم طراحی ری‌اکت با سطح‌های شیشه‌ای، درخشش نرم، حرکت آرام و پشتیبانی کامل راست‌به‌چپ.",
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
          name: "نام پروفایل",
          bio: "طراح و توسعه‌دهنده‌ای که از ساخت رابط‌های آرام و دسترس‌پذیر لذت می‌برد.",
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
          archive: "فایل‌ها",
          quests: "کارها",
          stats: "گزارش‌ها",
          settings: "تنظیمات",
          archiveContent:
            "فایل‌های مشترک، بارگذاری‌های اخیر و اسناد فضای کاری خود را مرور کنید.",
          questsContent: "کارهای باز، سررسیدها و وظایف اینجا جمع شده‌اند.",
          statsContent:
            "فعالیت هفتگی، کارهای انجام‌شده و پیشرفت تیم را دنبال کنید.",
          settingsContent:
            "اعلان‌ها، حالت تم و تنظیمات حریم خصوصی را پیکربندی کنید.",
        },
        accordion: {
          title: "آکاردئون‌ها",
          single: "تکی",
          multiple: "چندگانه",
          q1: "دارا UI چیست؟",
          a1: "دارا UI یک سیستم طراحی ری‌اکت است که بر پایه‌ی سطح‌های شیشه‌ای، درخشش نرم و حرکت آرام ساخته شده است. هر کامپوننت رنگ‌هایش را از تم فعال می‌خواند.",
          q2: "چه تم‌هایی در دسترس است؟",
          a2: "Nightfall (پیش‌فرض)، Daylight (روشن) و Dracula (بنفش).",
          q3: "چگونه آن را نصب کنم؟",
          a3: "دستور npm install dara-ui را اجرا کنید، سپس import { Button, Card, Input } from 'dara-ui' را بنویسید. با Vite، Next.js و دیگر پروژه‌های ری‌اکت کار می‌کند.",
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
          successMessage: "کار انجام شد! +300 XP دریافت شد.",
          errorMessage: "اتصال قطع شد. در حال تلاش مجدد...",
          warningMessage: "لطفاً اتصال خود را بررسی کنید.",
          infoMessage: "فایل‌ها در حال نمایه‌سازی هستند.",
        },
        modal: {
          title: "مودال‌ها",
          open: "باز کردن مودال",
          openLarge: "باز کردن مودال بزرگ",
          archiveAccess: "تأیید عملیات",
          accept: "تأیید",
          description:
            "این مودال از سطح شیشه‌ای ضخیم با محوشدگی ۳۰ پیکسل و انیمیشن بزرگ‌شدن استفاده می‌کند و از طریق پورتال ری‌اکت رندر می‌شود.",
          largeTitle: "مودال بزرگ",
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
          buildCMS: "ساخت سیستم مدیریت محتوا",
          buildCMSDesc: "مدیر محتوای تازه را پیش از پایان اسپرینت منتشر کنید.",
          secureArchives: "ایمن‌سازی فضای ذخیره",
          secureArchivesDesc:
            "رمزگذاری سرتاسری را برای همه‌ی فایل‌های ذخیره‌شده اضافه کنید.",
          reviews: "انجام ۳ بازبینی کد",
          tests: "نوشتن ۵ تست واحد",
        },
        character: {
          title: "کارت‌های شخصیت",
          explorerName: "کاوشگر",
          explorerSubtitle: "پژوهشگر میدانی",
          explorerQuote: "هر پرسش، دری است که ارزش باز کردن دارد.",
          builderName: "سازنده",
          builderSubtitle: "مهندس سیستم",
          builderQuote: "ابزار خوب هنگام استفاده دیده نمی‌شود.",
          curious: "کنجکاو",
          patient: "صبور",
          precise: "دقیق",
          calm: "آرام",
          focus: "تمرکز",
          speed: "سرعت",
          logic: "منطق",
          insight: "بینش",
          coding: "برنامه‌نویسی",
          precision: "دقت",
          agility: "چابکی",
        },
        stats: {
          title: "ویجت‌های آمار",
          skills: "آمار مهارت",
          vitals: "نشانه‌های حیاتی",
          health: "سلامت",
          mana: "انرژی",
          stamina: "استقامت",
        },
        product: {
          title: "کارت‌های محصول",
          layouts: "چیدمان‌های محصول",
          limited: "محدود",
          items: {
            box: {
              title: "بسته‌ی کلکسیونی",
              description:
                "بسته‌ی محدود با کتاب هنری، قاب فلزی و محتوای دیجیتال اضافه.",
              category: "بازی",
            },
            lamp: {
              title: "چراغ مطالعه‌ی هوشمند",
              description:
                "چراغ مطالعه‌ی قابل تنظیم با نور گرم و سرد و کم‌نورکننده‌ی لمسی.",
              category: "خانه",
            },
            controller: {
              title: "کنترلر بی‌سیم",
              description:
                "کنترلر بی‌سیم با نورپردازی RGB، دکمه‌های پشتی قابل برنامه‌ریزی و تأخیر کم.",
              category: "لوازم جانبی",
            },
            drive: {
              title: "حافظه‌ی قابل حمل",
              description:
                "حافظه‌ی رمزگذاری‌شده‌ی کوچک با انتقال سریع و بدنه‌ی مقاوم.",
              category: "ذخیره‌سازی",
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
                "بررسی می‌کنیم شیشه‌ای‌گرایی چگونه تکامل می‌یابد و چرا به سبک محبوب رابط‌های مدرن تبدیل شده است.",
              author: "نویسنده‌ی مهمان",
              category: "طراحی",
            },
            system: {
              title: "ساخت یک سیستم طراحی از صفر",
              excerpt:
                "راهنمای عملی ساخت سیستم طراحی مقیاس‌پذیر، از توکن‌ها تا کامپوننت‌ها.",
              author: "نویسنده‌ی تحریریه",
              category: "توسعه",
            },
            tilt: {
              title: "تسلط بر جلوه‌های هاور سه‌بعدی در ری‌اکت",
              excerpt:
                "یاد بگیرید جلوه‌های چرخش سه‌بعدی نرم را برای کارت‌ها، تصاویر و عناصر تعاملی بسازید.",
              author: "تیم فرانت‌اند",
              category: "ری‌اکت",
            },
            motion: {
              title: "طراحی حرکتی که توضیح می‌دهد",
              excerpt:
                "انیمیشن‌های کوتاه و هدفمند چطور به کاربر کمک می‌کنند بفهمد چه اتفاقی افتاد.",
              author: "تیم طراحی",
              category: "حرکت",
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
        version: "v{{version}} - Système de design en verre",
        title: "DARA UI",
        subtitle:
          "Un système de design React en verre, avec une lueur douce, des mouvements calmes et une prise en charge complète du RTL.",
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
          name: "Nom du profil",
          bio: "Designer et développeur qui aime créer des interfaces calmes et accessibles.",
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
          archive: "Fichiers",
          quests: "Tâches",
          stats: "Rapports",
          settings: "Paramètres",
          archiveContent:
            "Parcourez les fichiers partagés, les envois récents et les documents de votre espace.",
          questsContent:
            "Les tâches ouvertes, échéances et attributions sont regroupées ici.",
          statsContent:
            "Suivez l'activité de la semaine, le travail terminé et la progression de l'équipe.",
          settingsContent:
            "Configurez les notifications, le mode de thème et la confidentialité.",
        },
        accordion: {
          title: "Accordéons",
          single: "Unique",
          multiple: "Multiple",
          q1: "Qu'est-ce que Dara UI ?",
          a1: "Dara UI est un système de design React fondé sur des surfaces en verre, une lueur douce et des mouvements calmes. Chaque composant lit ses couleurs dans le thème actif.",
          q2: "Quels thèmes sont disponibles ?",
          a2: "Nightfall (par défaut), Daylight (clair) et Dracula (violet).",
          q3: "Comment l'installer ?",
          a3: "Lancez npm install dara-ui, puis import { Button, Card, Input } from 'dara-ui'. Compatible avec Vite, Next.js et d'autres projets React.",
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
          successMessage: "Tâche terminée ! +300 XP gagnés.",
          errorMessage: "Connexion perdue. Nouvelle tentative...",
          warningMessage: "Veuillez vérifier votre connexion.",
          infoMessage: "Les fichiers sont en cours d'indexation.",
        },
        modal: {
          title: "Modales",
          open: "Ouvrir la modale",
          openLarge: "Ouvrir la grande modale",
          archiveAccess: "Confirmer l'action",
          accept: "Confirmer",
          description:
            "Cette modale utilise une surface de verre épaisse avec un flou de 30 px, une animation d'apparition et un rendu via un portail React.",
          largeTitle: "Grande modale",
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
            "Livrez le nouveau gestionnaire de contenu avant la fin du sprint.",
          secureArchives: "Sécuriser le stockage",
          secureArchivesDesc:
            "Ajoutez un chiffrement de bout en bout pour chaque fichier stocké.",
          reviews: "Terminer 3 revues de code",
          tests: "Écrire 5 tests unitaires",
        },
        character: {
          title: "Cartes de personnage",
          explorerName: "Explorateur",
          explorerSubtitle: "Chercheur de terrain",
          explorerQuote:
            "Chaque question est une porte qui mérite d'être ouverte.",
          builderName: "Bâtisseur",
          builderSubtitle: "Ingénieur systèmes",
          builderQuote: "Les bons outils disparaissent quand on les utilise.",
          curious: "Curieux",
          patient: "Patient",
          precise: "Précis",
          calm: "Calme",
          focus: "Concentration",
          speed: "Vitesse",
          logic: "Logique",
          insight: "Intuition",
          coding: "Code",
          precision: "Précision",
          agility: "Agilité",
        },
        stats: {
          title: "Widgets de statistiques",
          skills: "STATS DE COMPÉTENCES",
          vitals: "CONSTANTES",
          health: "Santé",
          mana: "Énergie",
          stamina: "Endurance",
        },
        product: {
          title: "Cartes produit",
          layouts: "Dispositions produit",
          limited: "Édition limitée",
          items: {
            box: {
              title: "Coffret collector",
              description:
                "Coffret limité avec artbook, boîtier métal et contenu numérique bonus.",
              category: "Jeux",
            },
            lamp: {
              title: "Lampe de bureau connectée",
              description:
                "Lampe de bureau réglable avec lumière chaude ou froide et variateur tactile.",
              category: "Maison",
            },
            controller: {
              title: "Manette sans fil",
              description:
                "Manette sans fil avec éclairage RGB, boutons arrière programmables et faible latence.",
              category: "Accessoires",
            },
            drive: {
              title: "Disque portable",
              description:
                "Disque chiffré compact avec transferts rapides et coque robuste.",
              category: "Stockage",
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
                "Découvrez comment le glassmorphisme évolue et pourquoi il est devenu un style de référence des interfaces modernes.",
              author: "Auteur invité",
              category: "Design",
            },
            system: {
              title: "Construire un système de design de zéro",
              excerpt:
                "Un guide pratique pour bâtir un système de design évolutif, des tokens aux composants.",
              author: "Rédaction",
              category: "Développement",
            },
            tilt: {
              title: "Maîtriser les effets de survol 3D dans React",
              excerpt:
                "Apprenez à créer des effets d'inclinaison 3D fluides pour les cartes, images et éléments interactifs.",
              author: "Équipe front-end",
              category: "React",
            },
            motion: {
              title: "Concevoir des animations qui expliquent",
              excerpt:
                "Comment des animations courtes et utiles aident à comprendre ce qui vient de se passer.",
              author: "Équipe design",
              category: "Animation",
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
