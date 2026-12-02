import type { Dictionary, Language } from "../content/types";

interface SiteHeaderProps {
  nav: Dictionary["nav"];
  brand: string;
  language: Language;
  onToggleLanguage: () => void;
}

function BrazilFlag() {
  return (
    <svg
      className="lang-toggle__flag"
      viewBox="0 0 60 42"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="60" height="42" fill="#009c3b" />
      <polygon points="30,4 56,21 30,38 4,21" fill="#ffdf00" />
      <circle cx="30" cy="21" r="9" fill="#002776" />
    </svg>
  );
}

function UnitedStatesFlag() {
  const stripeHeight = 42 / 13;
  const stripes = Array.from({ length: 13 }, (_, index) => index);

  return (
    <svg
      className="lang-toggle__flag"
      viewBox="0 0 60 42"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="60" height="42" fill="#ffffff" />
      {stripes
        .filter((index) => index % 2 === 0)
        .map((index) => (
          <rect
            key={index}
            y={index * stripeHeight}
            width="60"
            height={stripeHeight}
            fill="#b22234"
          />
        ))}
      <rect width="24" height={stripeHeight * 7} fill="#3c3b6e" />
    </svg>
  );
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
          {language === "pt" ? (
            <>
              <UnitedStatesFlag />
              <span>EN</span>
            </>
          ) : (
            <>
              <BrazilFlag />
              <span>PT</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
