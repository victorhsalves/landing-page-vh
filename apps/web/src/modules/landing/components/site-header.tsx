import type { Dictionary, Language } from "../content/types";

interface SiteHeaderProps {
  nav: Dictionary["nav"];
  brand: string;
  language: Language;
  onToggleLanguage: () => void;
}

export function SiteHeader({
  nav,
  brand,
  language,
  onToggleLanguage,
}: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href="#top" aria-label={brand}>
          <span className="brand__mark" aria-hidden="true">
            VH
          </span>
          <span className="brand__name">{brand}</span>
        </a>

        <nav className="site-nav">
          {nav.items.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="lang-toggle"
          onClick={onToggleLanguage}
          aria-label={nav.switchLanguage}
        >
          {language === "pt" ? "EN" : "PT"}
        </button>
      </div>
    </header>
  );
}
