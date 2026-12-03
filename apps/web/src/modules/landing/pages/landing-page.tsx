import { useEffect, useState } from "react";
import { en } from "../content/en";
import { pt } from "../content/pt";
import type { Language } from "../content/types";
import { About } from "../components/about";
import { Contact } from "../components/contact";
import { Credentials } from "../components/credentials";
import { Experience } from "../components/experience";
import { Hero } from "../components/hero";
import { Metrics } from "../components/metrics";
import { Projects } from "../components/projects";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import {
  LANGUAGE_STORAGE_KEY,
  languageFromLocale,
  readStoredLanguage,
} from "../lib/language";

const BRAND = "Victor Hugo";

function resolveInitialLanguage(): Language {
  try {
    const stored = readStoredLanguage(window.localStorage);
    if (stored) return stored;
  } catch {
    // Armazenamento indisponível (modo privado restrito): usa o idioma do navegador.
  }
  return languageFromLocale(navigator.language);
}

export function LandingPage() {
  const [language, setLanguage] = useState<Language>(resolveInitialLanguage);
  const copy = language === "pt" ? pt : en;

  useEffect(() => {
    document.documentElement.lang = copy.meta.htmlLang;
    document.title = copy.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", copy.meta.description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute("content", copy.meta.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute("content", copy.meta.description);
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute("content", copy.meta.title);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute("content", copy.meta.description);
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute("content", language === "pt" ? "pt_BR" : "en_US");
  }, [copy, language]);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Sem armazenamento, a escolha vale só para a sessão atual.
    }
  }, [language]);

  const toggleLanguage = () =>
    setLanguage((current) => (current === "pt" ? "en" : "pt"));

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        {copy.nav.skipToContent}
      </a>
      <SiteHeader
        nav={copy.nav}
        brand={BRAND}
        language={language}
        onToggleLanguage={toggleLanguage}
      />
      <main id="main">
        <Hero copy={copy.hero} cvFile={copy.contact.cvFile} />
        <Metrics copy={copy.metrics} />
        <About copy={copy.about} />
        <Experience copy={copy.experience} />
        <Projects copy={copy.projects} />
        <Credentials copy={copy.credentials} />
        <Contact copy={copy.contact} />
      </main>
      <SiteFooter copy={copy.footer} brand={BRAND} />
    </div>
  );
}
