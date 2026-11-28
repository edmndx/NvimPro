import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { lessonSummaries } from "../src/curriculum/catalog.generated.ts";

const base = process.argv[2] ?? "/";
const dist = process.argv[3] ?? "dist";
const site = "https://nvimpro.com/";
const lessonRoute = (id) => `lessons/${id}/`;
const read = (path) => readFile(join(dist, path), "utf8");
const home = await read("index.html");
const sitemap = await read("sitemap.xml");
if (base === "/") {
  assert.match(
    await read("robots.txt"),
    /^Sitemap: https:\/\/nvimpro\.com\/sitemap\.xml$/m,
  );
}
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const titles = new Set();
const descriptions = new Set();

assert.deepEqual(urls, [
  site,
  ...lessonSummaries.slice(1).map(({ id }) => site + lessonRoute(id)),
]);

for (const [index, { id, kind }] of lessonSummaries.entries()) {
  const route = lessonRoute(id);
  const canonical = index === 0 ? site : site + route;
  const html = await read(`${route}index.html`);
  if (index === 0) assert.equal(home, html);
  assert.equal(html.match(/rel="canonical" href="([^"]+)"/)?.[1], canonical);
  assert.equal(
    html.match(/property="og:url" content="([^"]+)"/)?.[1],
    canonical,
  );
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), `${id} needs a unique title`);
  assert.ok(
    description && !descriptions.has(description),
    `${id} needs a unique description`,
  );
  titles.add(title);
  descriptions.add(description);
  assert.match(html, /<h1>[^<]+<\/h1>/);
  assert.ok(html.includes(`src="${base}assets/`));
  assert.ok(home.includes(`href="${base}${index === 0 ? "" : route}"`));
  if (kind === "reference") assert.match(html, /<dt>[^<]+<\/dt>/);
  if (index > 0) {
    const previous =
      index === 1 ? "" : lessonRoute(lessonSummaries[index - 1].id);
    assert.ok(html.includes(`href="${base}${previous}"`));
  }
}

const notFound = await read("404.html");
assert.match(notFound, /<meta name="robots" content="noindex"/);
assert.doesNotMatch(notFound, /rel="canonical"|<script\b/);
assert.ok(notFound.includes(`href="${base}"`));
console.log(
  `Verified crawlable HTML and sitemap for ${urls.length} canonical pages.`,
);
