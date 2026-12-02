import { describe, expect, it } from "vitest";
import { languageFromLocale, readStoredLanguage } from "./language";

describe("languageFromLocale", () => {
  it("usa portugues para locales pt-BR e pt-PT", () => {
    expect(languageFromLocale("pt-BR")).toBe("pt");
    expect(languageFromLocale("pt-PT")).toBe("pt");
  });

  it("usa ingles para os demais locales e para ausencia de locale", () => {
    expect(languageFromLocale("en-US")).toBe("en");
    expect(languageFromLocale("es-ES")).toBe("en");
    expect(languageFromLocale(undefined)).toBe("en");
  });
});

describe("readStoredLanguage", () => {
  const storageWith = (value: string | null) => ({ getItem: () => value });

  it("aceita somente pt e en gravados", () => {
    expect(readStoredLanguage(storageWith("pt"))).toBe("pt");
    expect(readStoredLanguage(storageWith("en"))).toBe("en");
    expect(readStoredLanguage(storageWith("fr"))).toBeNull();
    expect(readStoredLanguage(storageWith(null))).toBeNull();
    expect(readStoredLanguage(undefined)).toBeNull();
  });
});
