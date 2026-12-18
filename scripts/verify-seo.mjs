import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const base = process.argv[2] ?? "http://localhost:3100";
const origin = "https://www.cariturismo.com.ar";
const source = await readFile(new URL("../content/excursions.ts", import.meta.url), "utf8");
const slugs = [...source.matchAll(/slug: "([^"]+)"/g)].map((match) => match[1]);
const canonicalPaths = ["/", "/excursiones", ...slugs.map((slug) => `/excursiones/${slug}`)];
const filteredPaths = [];
for (const category of ["all", "atraccion", "excursion", "traslado"]) {
  for (const rhythm of ["all", "a-medida", "aventura", "ciudad", "dia-completo", "grupos", "medio-dia"]) {
    const query = new URLSearchParams();
    if (category !== "all") query.set("categoria", category);
    if (rhythm !== "all") query.set("ritmo", rhythm);
    if (query.size) filteredPaths.push(`/excursiones?${query}`);
  }
}
const paths = [...canonicalPaths, ...filteredPaths];
const expected = new Map([
  ["/", { heading: "Excursiones en Carlos Paz con Cari Turismo", title: "Cari Turismo | Excursiones y paseos en Carlos Paz" }],
  ["/excursiones", { heading: "Excursiones en Carlos Paz y las sierras de Córdoba", title: "Excursiones en Carlos Paz | Paseos y salidas a las sierras" }],
  ...[...source.matchAll(/slug: "([^"]+)"[\s\S]*?seoHeading: "([^"]+)",\s*seoTitle: "([^"]+)"/g)]
    .map(([, slug, heading, title]) => [`/excursiones/${slug}`, { heading, title }]),
]);
assert.equal(expected.size, canonicalPaths.length, "Every canonical page has expected SEO copy");
const titles = new Set();
const headings = new Set();
const plainText = (html) => html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

for (const path of paths) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  // Inspect actual markup, excluding serialized React payloads and JSON-LD.
  const rawHtml = await response.text();
  const html = rawHtml.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const canonicalPath = new URL(path, base).pathname;
  const copy = expected.get(canonicalPath);
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
  const pageTitles = [...html.matchAll(/<title>([\s\S]*?)<\/title>/g)];
  assert.equal(h1s.length, 1, `One H1 in server HTML: ${path}`);
  assert.equal(pageTitles.length, 1, `One title: ${path}`);
  assert.equal(plainText(h1s[0][1]), copy.heading, `H1 copy: ${path}`);
  assert.equal(plainText(pageTitles[0][1]), copy.title, `Title copy: ${path}`);
  assert(html.includes(`property="og:title" content="${copy.title}"`), `Open Graph title: ${path}`);
  assert(html.includes(`name="twitter:title" content="${copy.title}"`), `Twitter title: ${path}`);
  if (!path.includes("?")) {
    assert(!titles.has(copy.title), `Unique title: ${path}`);
    assert(!headings.has(copy.heading), `Unique H1: ${path}`);
    titles.add(copy.title);
    headings.add(copy.heading);
  }
  assert(!/https:\/\/cariturismo\.com(?!\.ar)/.test(html), `Old domain: ${path}`);
  const canonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/)?.[1];
  assert.equal(canonical?.replace(/\/$/, ""), `${origin}${canonicalPath === "/" ? "" : canonicalPath}`, path);
  const blocks = [...rawHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]));
  const agency = blocks.flatMap((block) => block["@graph"] ?? []).find((entry) => entry["@type"] === "TravelAgency");
  assert.equal(agency?.["@id"], `${origin}/#organization`, `Agency: ${path}`);
  assert.equal(agency?.url, origin);
  if (path !== "/") {
    const breadcrumbs = blocks.find((block) => block["@type"] === "BreadcrumbList");
    assert.equal(breadcrumbs?.itemListElement.at(-1).item, `${origin}${canonicalPath}`, `Breadcrumbs: ${path}`);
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
assert.equal(urls.length, canonicalPaths.length);
assert(urls.every((url) => url.startsWith(`${origin}/`)));
const robots = await (await fetch(new URL("/robots.txt", base))).text();
assert(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
assert.equal((await fetch(new URL("/excursiones/no-existe-auditoria", base))).status, 404);
console.log(`SEO verified: ${canonicalPaths.length} canonical pages + ${filteredPaths.length} filter combinations (${paths.length} URLs, including all 17 reported). One server-rendered H1 and title per URL; exact copy, unique canonical-page titles/headings, social titles, canonicals, shared entity, breadcrumbs, itineraries, sitemap and 404.`);
