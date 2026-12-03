import { contactLinks } from "../content/links";

export const SITE_URL = "https://victor-hugo.nextstage.tech";
export const SITE_LOCALE = "pt_BR";
export const BRAND_NAME = "Victor Hugo Silva Alves";
export const OG_IMAGE_PATH = "/images/og-image.jpg";

const organizationId = `${SITE_URL}/#organization`;

export function homeStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: BRAND_NAME,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/favicon.svg`,
        email: contactLinks.email,
        telephone: "+5598992228336",
        sameAs: [contactLinks.linkedin, contactLinks.github],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: BRAND_NAME,
        inLanguage: "pt-BR",
        publisher: { "@id": organizationId },
      },
    ],
  };
}

export function homeStructuredDataJson() {
  return JSON.stringify(homeStructuredData()).replace(/</g, "\\u003c");
}
