// ========================================
// SITE TRANSLATIONS
// ========================================

export const siteTranslations = {
  // ============================================
  // ENGLISH
  // ============================================
  en: {
    demo: {
      sections: {
        effects: {
          title: "Effects",
          description:
            "Animated backgrounds, cursors and decorations that sit behind the interface.",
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
            pointRtl:
              "Translations and full right-to-left support out of the box",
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
              "Define a theme in CSS, then pass it to the provider. A theme with the same name as a built-in one replaces it.",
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
            featureOneText:
              "Dozens of components that work together from day one.",
            featureTwoTitle: "Any language",
            featureTwoText:
              "Built-in translations and full right-to-left support.",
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
    },
  },

  // ============================================
  // PERSIAN
  // ============================================
  fa: {
    demo: {
      sections: {
        effects: {
          title: "جلوه‌ها",
          description:
            "پس‌زمینه‌های متحرک، مکان‌نماها و تزئین‌هایی که پشت رابط کاربری قرار می‌گیرند.",
        },
      },
      site: {
        jumpTo: "رفتن به صفحه",
        groups: {
          guides: "شروع کار",
          components: "کامپوننت‌ها",
          examples: "نمونه‌ها",
        },
        nav: {
          home: "خانه",
          docs: "مستندات",
          components: "کامپوننت‌ها",
          examples: "نمونه‌ها",
        },
        home: {
          start: "شروع کنید",
          browse: "مرور کامپوننت‌ها",
          featuresTitle: "ساخته‌شده برای رابط‌های آرام",
          featuresText:
            "همه‌ی اجزا توکن‌های یکسانی دارند، پس صفحه‌ها بدون کار اضافه یکدست می‌مانند.",
          features: {
            glass: {
              title: "سطح‌های شیشه‌ای",
              text: "لایه‌های نیمه‌شفاف، حاشیه‌های نرم و لایه‌ی درخشش مشترکی که هرگز بریده نمی‌شود.",
            },
            themes: {
              title: "سه تم",
              text: "بین تم تاریک، روشن و بنفش جابه‌جا شوید یا با متغیرهای CSS تم خودتان را بسازید.",
            },
            rtl: {
              title: "آماده‌ی راست‌به‌چپ",
              text: "فاصله‌گذاری منطقی و تشخیص زنده‌ی جهت، هر چیدمانی را آینه می‌کند.",
            },
            effects: {
              title: "پس‌زمینه‌های زنده",
              text: "توپوگرافی، باران، ذرات و بیشتر، طوری تنظیم‌شده که مزاحم نباشند.",
            },
          },
          componentsTitle: "کاوش بر اساس دسته",
          componentsText:
            "هر صفحه نمونه‌های زنده را همراه با کدی که آن‌ها را ساخته نشان می‌دهد.",
          examplesTitle: "ساخته‌شده با دارا UI",
          examplesText:
            "چیدمان‌های کامل که فقط با کامپوننت‌های همین کتابخانه ساخته شده‌اند.",
          open: "مشاهده‌ی نمونه",
        },
        effects: {
          controls: "زمین بازی پس‌زمینه",
          decorations: "تزئین‌ها",
          ring: "حلقه‌ی گرادیان",
        },
        guides: {
          introduction: {
            title: "معرفی",
            description: "دارا UI چیست و اجزای آن چطور کنار هم قرار می‌گیرند.",
            lead: "دارا UI یک کتابخانه‌ی کامپوننت ری‌اکت است که بر پایه‌ی سطح‌های شیشه‌ای، درخشش نرم و حرکت آرام ساخته شده است. هر کامپوننت رنگ‌هایش را از متغیرهای CSS می‌خواند، پس کل رابط از تم فعال پیروی می‌کند.",
            whatTitle: "چه چیزی دریافت می‌کنید",
            pointGlass:
              "کامپوننت‌های فرم، ناوبری، بازخورد، کارت و مقاله با یک زبان بصری مشترک",
            pointThemes: "سه تم آماده و راهی ساده برای افزودن تم‌های بیشتر",
            pointRtl: "ترجمه‌ها و پشتیبانی کامل راست‌به‌چپ از همان ابتدا",
            pointMotion:
              "پس‌زمینه‌های متحرک و ریزتعامل‌هایی که به تنظیم کاهش حرکت احترام می‌گذارند",
            peekTitle: "یک نگاه سریع",
            peekText:
              "برنامه را یک بار با Providerها بپوشانید، سپس از هر کامپوننتی استفاده کنید.",
            tip: "همه‌ی نمونه‌های این صفحه‌ها کامپوننت زنده هستند. تم یا زبان را از نوار ناوبری عوض کنید و به‌روزرسانی آن‌ها را ببینید.",
            nextTitle: "قدم‌های بعدی",
            nextText: "بسته را نصب کنید، سپس یک تم و تنظیم زبان انتخاب کنید.",
          },
          installation: {
            title: "نصب",
            description:
              "بسته را اضافه کنید، استایل‌ها را بارگذاری کنید و برنامه را بپوشانید.",
            installTitle: "نصب بسته",
            installText: "ری‌اکت ۱۸ یا جدیدتر به‌عنوان وابستگی همتا لازم است.",
            stylesTitle: "بارگذاری استایل‌ها",
            stylesText:
              "پروژه‌های بدون Tailwind فایل استایل آماده را یک بار در ریشه‌ی برنامه import می‌کنند.",
            tailwindText:
              "پروژه‌هایی که از Tailwind نسخه‌ی ۴ استفاده می‌کنند، به‌جای آن ورودی Tailwind را از فایل CSS اصلی خود import می‌کنند.",
            warning:
              "هر دو فایل را با هم بارگذاری نکنید. فایل استایل آماده نسخه‌ی خودش از کلاس‌های Tailwind را دارد و می‌تواند کلاس‌های واکنش‌گرای شما را بازنویسی کند.",
            providersTitle: "افزودن Providerها",
            providersText:
              "Providerها اختیاری هستند، اما تغییر تم، ترجمه، توست‌ها و لودر صفحه را فعال می‌کنند.",
            doneTitle: "آماده‌اید",
            doneText:
              "هر دسته‌ای را انتخاب کنید و نمونه‌هایش را کپی کنید. شروع کنید با",
          },
          theming: {
            title: "تم‌ها",
            description:
              "بین تم‌های آماده جابه‌جا شوید یا تم خودتان را بسازید.",
            builtInTitle: "تم‌های آماده",
            builtInText:
              "تم‌ها با ویژگی data-theme روی عنصر html اعمال می‌شوند.",
            nightfall:
              "Nightfall: تم تاریک پیش‌فرض با تأکیدهای بنفش و فیروزه‌ای",
            daylight: "Daylight: تم روشن با همان زبان رنگی",
            dracula: "Dracula: تم تاریک بنفش و نرم",
            switchTitle: "تغییر تم",
            switchText:
              "ThemeProvider انتخاب را ذخیره می‌کند و ThemeChanger به بازدیدکننده اجازه‌ی انتخاب می‌دهد.",
            live: "تغییردهنده‌ی زنده‌ی تم",
            customTitle: "تم‌های سفارشی",
            customText:
              "تم را در CSS تعریف کنید و سپس به Provider بدهید. تمی با نام یکسان با تم آماده، جایگزین آن می‌شود.",
            tip: "با ویژگی builtIn فقط تم‌های لازم را نگه دارید. با یک تم، ThemeChanger خودش را پنهان می‌کند.",
          },
          localization: {
            title: "بومی‌سازی",
            description:
              "برچسب‌های آماده را ترجمه کنید و از زبان‌های راست‌به‌چپ پشتیبانی کنید.",
            setupTitle: "راه‌اندازی ترجمه",
            setupText:
              "I18nProvider ویژگی‌های lang و dir را روی عنصر html تنظیم می‌کند و انتخاب را به خاطر می‌سپارد.",
            customTitle: "متن‌های خودتان",
            customText:
              "کلیدهای خود را با کلیدهای آماده ادغام کنید. کلیدهای جاافتاده به انگلیسی برمی‌گردند.",
            rtlTitle: "چیدمان راست‌به‌چپ",
            rtlText:
              "کامپوننت‌ها از ویژگی‌های منطقی استفاده می‌کنند و جهت سند را زیر نظر دارند، پس به محض فعال شدن یک زبان راست‌به‌چپ آینه می‌شوند.",
            live: "تغییردهنده‌ی زنده‌ی زبان",
            hookTitle: "خواندن ترجمه‌ها",
            hookText: "useI18n همه‌جا کار می‌کند، حتی بدون Provider.",
            tip: "برای ساخت برنامه‌ی تک‌زبانه فقط یک زبان به Provider بدهید. LanguageChanger خودش را پنهان می‌کند.",
          },
        },
        examples: {
          preview: "پیش‌نمایش",
          code: "کد",
          "blog-post": {
            title: "نوشته‌ی وبلاگ",
            description:
              "صفحه‌ی مقاله با سرآیند، تایپوگرافی، واکنش‌ها، اشتراک‌گذاری و کارت نویسنده.",
          },
          dashboard: {
            title: "داشبورد",
            description:
              "صفحه‌ی نمای کلی با اعداد کلیدی، جدول قابل مرتب‌سازی و اهداف هفتگی.",
          },
          landing: {
            title: "صفحه‌ی فرود",
            description:
              "صفحه‌ی محصول با بخش معرفی، ویژگی‌ها، قیمت‌ها و فرم خبرنامه.",
          },
        },
        content: {
          blog: {
            title: "راهی آرام‌تر برای طراحی رابط‌های تاریک",
            excerpt:
              "تصمیم‌های کوچکی درباره‌ی کنتراست، فاصله و حرکت که کار طولانی را برای چشم راحت‌تر می‌کنند.",
            category: "طراحی",
            tagOne: "رابط کاربری",
            tagTwo: "دسترس‌پذیری",
            author: "ویراستار سایت",
            role: "سرپرست طراحی",
            intro:
              "رابط‌های تاریک به‌راحتی اشتباه طراحی می‌شوند. پس‌زمینه‌ی کاملاً سیاه و متن پرنور چشم را خسته می‌کند و کنتراست کم همه‌چیز را در هم می‌آمیزد. چند قاعده‌ی ساده تعادل را حفظ می‌کند.",
            headingOne: "با کنتراست نرم شروع کنید",
            paragraphOne:
              "از پس‌زمینه‌ای تیره اما نه سیاه و متنی کمی کم‌نورتر استفاده کنید. روشن‌ترین رنگ را برای چیزهایی نگه دارید که کاربر باید روی آن‌ها کاری انجام دهد.",
            tip: "پیش از انتشار، هر جفت رنگ را در هر دو تم بررسی کنید.",
            headingTwo: "بگذارید حرکت توضیح دهد",
            paragraphTwo: "انیمیشن‌ها باید پاسخ یک کنش باشند، نه تزئین صفحه.",
            pointOne: "گذارها را کوتاه نگه دارید",
            pointTwo: "سطح‌های بزرگ را محو کنید، نه اینکه بلغزانید",
            pointThree:
              "برای کسانی که حرکت کمتر می‌خواهند جلوه‌ها را خاموش کنید",
            end: "ممنون که خواندید",
            bio: "درباره‌ی طراحی رابط، دسترس‌پذیری و جزئیات کوچکی می‌نویسد که نرم‌افزار را آرام می‌کنند.",
          },
          dashboard: {
            title: "نمای کلی",
            subtitle: "خلاصه‌ای از فعالیت این هفته.",
            export: "خروجی گرفتن",
            create: "پروژه‌ی تازه",
            visitors: "بازدیدکنندگان",
            revenue: "درآمد",
            tickets: "تیکت‌های باز",
            goals: "اهداف هفتگی",
            caption: "پروژه‌های فعال",
            project: "پروژه",
            team: "تیم",
            progress: "پیشرفت",
            status: "وضعیت",
            onTrack: "طبق برنامه",
            atRisk: "در خطر",
            done: "انجام شد",
            rowOne: "بازطراحی وب‌سایت",
            rowTwo: "اپلیکیشن موبایل",
            rowThree: "مرکز راهنما",
            rowFour: "به‌روزرسانی صورت‌حساب",
            teamDesign: "طراحی",
            teamProduct: "محصول",
            teamSupport: "پشتیبانی",
            teamFinance: "مالی",
            goalReviews: "بازبینی‌ها",
            goalReleases: "انتشارها",
            goalReplies: "پاسخ‌ها",
          },
          landing: {
            badge: "نسخه‌ی تازه",
            title: "رابط‌هایی بسازید که آرام به نظر برسند",
            subtitle:
              "مجموعه‌ای کامل از کامپوننت‌های شیشه‌ای، تم‌ها و جلوه‌ها برای برنامه‌های ری‌اکت.",
            primary: "شروع رایگان",
            secondary: "دیدن کامپوننت‌ها",
            featuresTitle: "همه‌چیز در یک جا",
            featureOneTitle: "آماده‌ی استفاده",
            featureOneText: "ده‌ها کامپوننت که از روز اول با هم کار می‌کنند.",
            featureTwoTitle: "هر زبانی",
            featureTwoText: "ترجمه‌های آماده و پشتیبانی کامل راست‌به‌چپ.",
            featureThreeTitle: "سریع به‌طور پیش‌فرض",
            featureThreeText:
              "جلوه‌ها هنگام پنهان بودن متوقف می‌شوند و به کاهش حرکت احترام می‌گذارند.",
            pricingTitle: "قیمت‌گذاری ساده",
            popular: "محبوب",
            perMonth: "/ ماه",
            starter: "پایه",
            pro: "حرفه‌ای",
            team: "تیمی",
            choose: "انتخاب طرح",
            planOne: "یک پروژه",
            planTwo: "پروژه‌های نامحدود",
            planThree: "فضای کاری مشترک",
            supportBasic: "پشتیبانی انجمن",
            supportPriority: "پشتیبانی با اولویت",
            supportDedicated: "پشتیبانی اختصاصی",
          },
        },
      },
    },
  },

  // ============================================
  // FRENCH
  // ============================================
  fr: {
    demo: {
      sections: {
        effects: {
          title: "Effets",
          description:
            "Arrière-plans animés, curseurs et décorations placés derrière l'interface.",
        },
      },
      site: {
        jumpTo: "Aller à la page",
        groups: {
          guides: "Bien démarrer",
          components: "Composants",
          examples: "Exemples",
        },
        nav: {
          home: "Accueil",
          docs: "Docs",
          components: "Composants",
          examples: "Exemples",
        },
        home: {
          start: "Commencer",
          browse: "Parcourir les composants",
          featuresTitle: "Pensé pour des interfaces apaisantes",
          featuresText:
            "Chaque élément partage les mêmes tokens, les pages restent cohérentes sans effort.",
          features: {
            glass: {
              title: "Surfaces en verre",
              text: "Couches translucides, bordures douces et une couche de lueur partagée qui n'est jamais coupée.",
            },
            themes: {
              title: "Trois thèmes",
              text: "Passez d'un thème sombre, clair ou violet, ou créez le vôtre avec des variables CSS.",
            },
            rtl: {
              title: "Prêt pour le RTL",
              text: "L'espacement logique et la détection du sens d'écriture inversent chaque mise en page.",
            },
            effects: {
              title: "Arrière-plans vivants",
              text: "Relief, pluie, particules et plus, réglés pour rester discrets.",
            },
          },
          componentsTitle: "Explorer par catégorie",
          componentsText:
            "Chaque page présente des exemples en direct avec le code qui les produit.",
          examplesTitle: "Construit avec Dara UI",
          examplesText:
            "Des mises en page complètes faites uniquement avec les composants de la bibliothèque.",
          open: "Voir l'exemple",
        },
        effects: {
          controls: "Bac à sable des arrière-plans",
          decorations: "Décorations",
          ring: "Anneau dégradé",
        },
        guides: {
          introduction: {
            title: "Introduction",
            description:
              "Ce qu'est Dara UI et comment ses éléments s'assemblent.",
            lead: "Dara UI est une bibliothèque de composants React fondée sur des surfaces en verre, une lueur douce et des mouvements calmes. Chaque composant lit ses couleurs dans des variables CSS, toute l'interface suit donc le thème actif.",
            whatTitle: "Ce que vous obtenez",
            pointGlass:
              "Des composants de formulaire, navigation, retour, cartes et articles avec un langage visuel commun",
            pointThemes:
              "Trois thèmes intégrés et un moyen simple d'en ajouter",
            pointRtl: "Des traductions et une prise en charge complète du RTL",
            pointMotion:
              "Des arrière-plans animés et des micro-interactions qui respectent la réduction des animations",
            peekTitle: "Aperçu rapide",
            peekText:
              "Enveloppez votre application une fois avec les providers, puis utilisez n'importe quel composant.",
            tip: "Chaque exemple de ces pages est un composant en direct. Changez le thème ou la langue depuis la barre de navigation pour les voir se mettre à jour.",
            nextTitle: "Étapes suivantes",
            nextText:
              "Installez le paquet, puis choisissez un thème et une configuration de langue.",
          },
          installation: {
            title: "Installation",
            description:
              "Ajoutez le paquet, chargez les styles et enveloppez votre application.",
            installTitle: "Installer le paquet",
            installText:
              "React 18 ou plus récent est requis comme dépendance pair.",
            stylesTitle: "Charger les styles",
            stylesText:
              "Les projets sans Tailwind importent une seule fois la feuille de style précompilée, à la racine de l'application.",
            tailwindText:
              "Les projets qui utilisent déjà Tailwind v4 importent plutôt l'entrée Tailwind depuis leur fichier CSS principal.",
            warning:
              "Ne chargez pas les deux fichiers. La feuille précompilée contient sa propre copie des utilitaires Tailwind et peut écraser vos classes responsives.",
            providersTitle: "Ajouter les providers",
            providersText:
              "Les providers sont facultatifs, mais ils activent le changement de thème, les traductions, les toasts et le chargeur de page.",
            doneTitle: "Vous êtes prêt",
            doneText:
              "Choisissez une catégorie et copiez ses exemples. Commencez par",
          },
          theming: {
            title: "Thèmes",
            description:
              "Passez d'un thème intégré à l'autre ou créez le vôtre.",
            builtInTitle: "Thèmes intégrés",
            builtInText:
              "Les thèmes sont appliqués avec l'attribut data-theme sur l'élément html.",
            nightfall:
              "Nightfall : le thème sombre par défaut avec des accents violets et cyan",
            daylight: "Daylight : un thème clair avec les mêmes accents",
            dracula: "Dracula : un thème sombre violet et doux",
            switchTitle: "Changer de thème",
            switchText:
              "ThemeProvider mémorise le choix et ThemeChanger permet aux visiteurs d'en choisir un.",
            live: "Sélecteur de thème en direct",
            customTitle: "Thèmes personnalisés",
            customText:
              "Définissez un thème en CSS, puis passez-le au provider. Un thème portant le nom d'un thème intégré le remplace.",
            tip: "Ne gardez que les thèmes utiles avec la propriété builtIn. Avec un seul thème, ThemeChanger se masque.",
          },
          localization: {
            title: "Localisation",
            description:
              "Traduisez les libellés intégrés et prenez en charge les langues de droite à gauche.",
            setupTitle: "Configurer les traductions",
            setupText:
              "I18nProvider définit les attributs lang et dir sur l'élément html et mémorise le choix.",
            customTitle: "Vos propres textes",
            customText:
              "Fusionnez vos clés avec les clés intégrées. Les clés manquantes reviennent à l'anglais.",
            rtlTitle: "Mises en page RTL",
            rtlText:
              "Les composants utilisent des propriétés logiques et surveillent le sens du document, ils s'inversent dès qu'une langue de droite à gauche est active.",
            live: "Sélecteur de langue en direct",
            hookTitle: "Lire les traductions",
            hookText: "useI18n fonctionne partout, même sans provider.",
            tip: "Passez une seule langue au provider pour une application monolingue. LanguageChanger se masque.",
          },
        },
        examples: {
          preview: "Aperçu",
          code: "Code",
          "blog-post": {
            title: "Article de blog",
            description:
              "Une page d'article avec en-tête, typographie, réactions, partage et carte d'auteur.",
          },
          dashboard: {
            title: "Tableau de bord",
            description:
              "Un écran de synthèse avec chiffres clés, tableau triable et objectifs de la semaine.",
          },
          landing: {
            title: "Page d'accueil produit",
            description:
              "Une page produit avec section principale, fonctionnalités, tarifs et newsletter.",
          },
        },
        content: {
          blog: {
            title: "Une façon plus calme de concevoir des interfaces sombres",
            excerpt:
              "De petites décisions sur le contraste, l'espacement et le mouvement qui reposent les yeux.",
            category: "Design",
            tagOne: "interface",
            tagTwo: "accessibilité",
            author: "Rédaction du site",
            role: "Responsable design",
            intro:
              "Les interfaces sombres sont faciles à rater. Un fond noir pur et un texte très lumineux fatiguent les yeux, tandis qu'un contraste trop faible brouille tout. Quelques règles simples gardent l'équilibre.",
            headingOne: "Commencer par un contraste doux",
            paragraphOne:
              "Utilisez un fond profond mais pas noir et un texte légèrement atténué. Gardez la couleur la plus vive pour les actions importantes.",
            tip: "Vérifiez chaque paire de couleurs dans les deux thèmes avant de publier.",
            headingTwo: "Laisser le mouvement expliquer",
            paragraphTwo:
              "Les animations doivent répondre à une action, pas décorer la page.",
            pointOne: "Gardez des transitions courtes",
            pointTwo:
              "Faites apparaître les grandes surfaces en fondu plutôt qu'en glissement",
            pointThree:
              "Désactivez les effets pour qui préfère moins d'animations",
            end: "Merci de votre lecture",
            bio: "Écrit sur le design d'interface, l'accessibilité et les petits détails qui rendent un logiciel apaisant.",
          },
          dashboard: {
            title: "Vue d'ensemble",
            subtitle: "Un résumé de l'activité de la semaine.",
            export: "Exporter",
            create: "Nouveau projet",
            visitors: "Visiteurs",
            revenue: "Revenus",
            tickets: "Tickets ouverts",
            goals: "OBJECTIFS DE LA SEMAINE",
            caption: "Projets actifs",
            project: "Projet",
            team: "Équipe",
            progress: "Progression",
            status: "Statut",
            onTrack: "Dans les temps",
            atRisk: "À risque",
            done: "Terminé",
            rowOne: "Refonte du site",
            rowTwo: "Application mobile",
            rowThree: "Centre d'aide",
            rowFour: "Mise à jour de la facturation",
            teamDesign: "Design",
            teamProduct: "Produit",
            teamSupport: "Support",
            teamFinance: "Finance",
            goalReviews: "Revues",
            goalReleases: "Versions",
            goalReplies: "Réponses",
          },
          landing: {
            badge: "Nouvelle version",
            title: "Créez des interfaces apaisantes",
            subtitle:
              "Un ensemble complet de composants en verre, de thèmes et d'effets pour React.",
            primary: "Commencer gratuitement",
            secondary: "Voir les composants",
            featuresTitle: "Tout au même endroit",
            featureOneTitle: "Prêt à l'emploi",
            featureOneText:
              "Des dizaines de composants qui fonctionnent ensemble dès le premier jour.",
            featureTwoTitle: "Toutes les langues",
            featureTwoText:
              "Traductions intégrées et prise en charge complète du RTL.",
            featureThreeTitle: "Rapide par défaut",
            featureThreeText:
              "Les effets se mettent en pause hors écran et respectent la réduction des animations.",
            pricingTitle: "Des tarifs simples",
            popular: "Populaire",
            perMonth: "/ mois",
            starter: "Essentiel",
            pro: "Pro",
            team: "Équipe",
            choose: "Choisir l'offre",
            planOne: "Un projet",
            planTwo: "Projets illimités",
            planThree: "Espace de travail partagé",
            supportBasic: "Support communautaire",
            supportPriority: "Support prioritaire",
            supportDedicated: "Support dédié",
          },
        },
      },
    },
  },
};
