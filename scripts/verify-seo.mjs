import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3100";
const origin = "https://www.cariturismo.com.ar";
const source = await readFile(new URL("../content/excursions.ts", import.meta.url), "utf8");
const slugs = [...source.matchAll(/slug: "([^"]+)"/g)].map((match) => match[1]);
const paths = ["/", "/excursiones", ...slugs.map((slug) => `/excursiones/${slug}`)];

for (const path of paths) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  const html = await response.text();
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `One H1: ${path}`);
  assert(!/https:\/\/cariturismo\.com(?!\.ar)/.test(html), `Old domain: ${path}`);
  const canonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/)?.[1];
  assert.equal(canonical?.replace(/\/$/, ""), `${origin}${path === "/" ? "" : path}`, path);
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]));
  const agency = blocks.flatMap((block) => block["@graph"] ?? []).find((entry) => entry["@type"] === "TravelAgency");
  assert.equal(agency?.["@id"], `${origin}/#organization`, `Agency: ${path}`);
  assert.equal(agency?.url, origin);
  if (path !== "/") {
    const breadcrumbs = blocks.find((block) => block["@type"] === "BreadcrumbList");
    assert.equal(breadcrumbs?.itemListElement.at(-1).item, `${origin}${path}`, `Breadcrumbs: ${path}`);
    assert(html.includes('aria-label="Ruta de navegación"'));
  }
  if (path.startsWith("/excursiones/")) {
    const trip = blocks.find((block) => block["@type"] === "TouristTrip");
    assert.equal(trip?.provider["@id"], agency["@id"]);
    assert.equal(trip?.itinerary["@type"], "ItemList");
    assert(trip.itinerary.itemListElement.every((stop, index) => stop["@type"] === "ListItem" && stop.position === index + 1));
  }
}

const sitemap = await (await fetch(new URL("/sitemap.xml", base))).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
assert.equal(urls.length, paths.length);
assert(urls.every((url) => url.startsWith(`${origin}/`)));
const robots = await (await fetch(new URL("/robots.txt", base))).text();
assert(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
const filtered = await (await fetch(new URL("/excursiones?categoria=atraccion", base))).text();
assert(filtered.includes(`rel="canonical" href="${origin}/excursiones"`));
assert.equal([...filtered.matchAll(/<h1\b/g)].length, 1);
assert.equal((await fetch(new URL("/excursiones/no-existe-auditoria", base))).status, 404);
console.log(`SEO verified: ${paths.length} pages, unique H1s, canonical URLs, shared entity, breadcrumbs, itineraries, sitemap, filters and 404.`);
