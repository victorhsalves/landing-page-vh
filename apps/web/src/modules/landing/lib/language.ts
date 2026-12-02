import type { Language } from "../content/types";

export const LANGUAGE_STORAGE_KEY = "landing-language";

export function languageFromLocale(locale: string | undefined): Language {
  return locale?.toLowerCase().startsWith("pt") ? "pt" : "en";
}

export function readStoredLanguage(
  storage: Pick<Storage, "getItem"> | undefined,
): Language | null {
  const value = storage?.getItem(LANGUAGE_STORAGE_KEY);
  return value === "pt" || value === "en" ? value : null;
}
