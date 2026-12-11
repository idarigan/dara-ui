// ============================================
// LOCALE
// ============================================

const localeMap: Record<string, string> = {
  en: "en-US",
  fa: "fa-IR",
  fr: "fr-FR",
};

export const localeFor = (language: string) => localeMap[language] || language;

export const toIsoDate = (value?: string | Date): string | undefined => {
  if (!value) return undefined;
  const date = value instanceof Date ? value : new Date(value);
  return isNaN(date.getTime()) ? undefined : date.toISOString();
};

export const formatDate = (
  value: string | Date | undefined,
  language: string,
) => {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(value);
  if (isNaN(date.getTime())) return "";

  return date.toLocaleDateString(localeFor(language), {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
