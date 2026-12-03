import { readFileSync, writeFileSync } from "node:fs";

const source = readFileSync(
  new URL("../src/modules/landing/lib/seo.ts", import.meta.url),
  "utf8",
);
const siteUrl = source.match(/export const SITE_URL = "([^"]+)"/)?.[1];

if (!siteUrl) {
  throw new Error("SITE_URL nao encontrado em src/modules/landing/lib/seo.ts");
}

const lastmod = new Date().toISOString().slice(0, 10);

writeFileSync(
  new URL("../dist/robots.txt", import.meta.url),
  [
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "",
    `Host: ${siteUrl}`,
    `Sitemap: ${siteUrl}/sitemap.xml`,
    "",
  ].join("\n"),
);

writeFileSync(
  new URL("../dist/sitemap.xml", import.meta.url),
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    "  <url>",
    `    <loc>${siteUrl}/</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    "    <changefreq>weekly</changefreq>",
    "    <priority>1.0</priority>",
    "  </url>",
    "</urlset>",
    "",
  ].join("\n"),
);
