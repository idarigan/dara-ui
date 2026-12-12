import { en } from "./en";
import { fa } from "./fa";
import { fr } from "./fr";

type Dictionary = Record<string, unknown>;

// ============================================
// EXTRAS
// ============================================

const extras: Record<string, Dictionary> = {
  en: {
    postNav: {
      noPrevious: "No earlier posts",
      noNext: "You're all caught up",
    },
    carousel: {
      label: "Carousel",
      previous: "Previous slide",
      next: "Next slide",
      goTo: "Go to slide {{n}}",
      slide: "Slide {{n}} of {{total}}",
    },
  },
  fa: {
    postNav: {
      noPrevious: "نوشته‌ی قبلی‌ای وجود ندارد",
      noNext: "به آخرین نوشته رسیدید",
    },
    carousel: {
      label: "کاروسل",
      previous: "اسلاید قبلی",
      next: "اسلاید بعدی",
      goTo: "رفتن به اسلاید {{n}}",
      slide: "اسلاید {{n}} از {{total}}",
    },
  },
  fr: {
    postNav: {
      noPrevious: "Aucun article plus ancien",
      noNext: "Vous avez tout lu",
    },
    carousel: {
      label: "Carrousel",
      previous: "Diapositive précédente",
      next: "Diapositive suivante",
      goTo: "Aller à la diapositive {{n}}",
      slide: "Diapositive {{n}} sur {{total}}",
    },
  },
};

const withExtras = <T extends Dictionary>(base: T, extra: Dictionary): T => {
  const merged: Dictionary = { ...base };

  Object.entries(extra).forEach(([key, value]) => {
    merged[key] = { ...(merged[key] as Dictionary), ...(value as Dictionary) };
  });

  return merged as T;
};

export const translations = {
  en: withExtras(en, extras.en),
  fa: withExtras(fa, extras.fa),
  fr: withExtras(fr, extras.fr),
};

export type TranslationKey = keyof typeof en;
export type AvailableLanguages = keyof typeof translations;
