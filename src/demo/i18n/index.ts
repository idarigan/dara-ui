import { translations } from "../../index";
import type { LanguageOption } from "../../index";

// ============================================
// LANGUAGES
// ============================================

export const languages: LanguageOption[] = [
  { value: "fa", label: "فارسی", dir: "rtl" },
  { value: "en", label: "English", dir: "ltr" },
  { value: "fr", label: "Français", dir: "ltr" },
];

export const DEFAULT_LANGUAGE = "fa";

const STORAGE_KEY = "dara-ui-language";

type Code = keyof typeof translations;

export type Dictionaries = Record<string, Record<string, unknown>>;

export const readLanguage = (): string => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (languages.some((language) => language.value === stored)) {
      return stored as string;
    }
  } catch {
    // storage unavailable
  }
  return DEFAULT_LANGUAGE;
};

// ============================================
// LOADERS
// ============================================

// Each language is its own chunk
const loaders: Record<string, () => Promise<{ default: object }>> = {
  en: () => import("./en"),
  fa: () => import("./fa"),
  fr: () => import("./fr"),
};

export const loadDictionary = async (code: string): Promise<Dictionaries> => {
  const demo = await loaders[code]();
  return { [code]: { ...translations[code as Code], demo: demo.default } };
};
