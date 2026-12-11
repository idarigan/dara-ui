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
  },
  fa: {
    postNav: {
      noPrevious: "نوشته‌ی قبلی‌ای وجود ندارد",
      noNext: "به آخرین نوشته رسیدید",
    },
  },
  fr: {
    postNav: {
      noPrevious: "Aucun article plus ancien",
      noNext: "Vous avez tout lu",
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
