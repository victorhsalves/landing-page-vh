import { describe, expect, it } from "vitest";
import indexHtml from "../../../../index.html?raw";
import { contactLinks } from "../content/links";
import { BRAND_NAME, OG_IMAGE_PATH, SITE_URL, homeStructuredData } from "./seo";

describe("seo da landing", () => {
  it("marca organizacao e site com os dados visiveis na pagina", () => {
    const data = homeStructuredData();
    const graph = data["@graph"];
    const organization = graph[0];
    const website = graph[1];

    expect(organization).toMatchObject({
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND_NAME,
      email: contactLinks.email,
      telephone: "+5598992228336",
      sameAs: [contactLinks.linkedin, contactLinks.github],
    });
    expect(website).toMatchObject({
      "@type": "WebSite",
      name: BRAND_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
    });
    expect(JSON.stringify(data)).not.toContain("SearchAction");
    expect(JSON.stringify(data)).not.toContain("address");
  });

  it("publica o mesmo json-ld, o canonical e uma unica verificacao do google no html inicial", () => {
    const match = indexHtml.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    expect(match).not.toBeNull();
    expect(JSON.parse(match?.[1] ?? "")).toEqual(homeStructuredData());
    expect(indexHtml).toContain(`<link rel="canonical" href="${SITE_URL}/" />`);
    expect(indexHtml).toContain(`${SITE_URL}${OG_IMAGE_PATH}`);
    expect(indexHtml.match(/google-site-verification/g)).toHaveLength(1);
    expect(indexHtml).toContain(
      'content="_aKg8z_bTSe1pt7B7-2iiDgNv8blrkrsXEkykLbFrbA"',
    );
  });
});
