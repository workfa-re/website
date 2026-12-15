import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import parser from "next/dist/compiled/node-html-parser/index.js";

// Cross-check Next's actual prerendered pages, independently of our source
// route scan. A future route group, noindex or redirect must not silently drift.
const read = file => readFileSync(`.next/server/app/${file}`, "utf8");
const { routes } = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));
const origin = "https://jobbridge.app";
const absolute = path => new URL(path, origin).href;
const xml = read("sitemap.xml.body");
const listed = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
const pages = new Map();
const titles = new Set();
const descriptions = new Set();

for (const [path, entry] of Object.entries(routes)) {
    if (entry.routeType !== "page" || path.startsWith("/_")) continue;
    const file = path === "/" ? "index" : path.slice(1);
    const { status, headers } = JSON.parse(read(file + ".meta"));
    if ((status && status !== 200) || headers.location) continue;
    const doc = parser.parse(read(file + ".html"));
    const metas = doc.querySelectorAll('meta[name="robots"],meta[name="googlebot"]');
    if (metas.some(meta => /\b(noindex|none)\b/i.test(meta.getAttribute("content")))) continue;
    const only = selector => {
        const elements = doc.querySelectorAll(selector);
        assert.equal(elements.length, 1, `${path}: expected exactly one ${selector}`);
        return elements[0];
    };
    const meta = selector => only(`meta[${selector}]`).getAttribute("content");
    const title = only("title").text.trim();
    const description = meta('name="description"');
    assert(title && !titles.has(title), `${path}: empty or duplicate title`);
    assert(description && !descriptions.has(description), `${path}: empty or duplicate description`);
    assert.equal(title.match(/JobBridge/g)?.length, 1, title);
    assert(only("h1").text.trim(), path);
    assert.equal(absolute(only('link[rel="canonical"]').getAttribute("href")), absolute(path), path);
    assert.equal(absolute(meta('property="og:url"')), absolute(path), path);
    assert.equal(meta('property="og:site_name"'), "JobBridge", path);
    assert.equal(meta('property="og:title"'), title, path);
    assert.equal(meta('name="twitter:title"'), title, path);
    assert.equal(meta('property="og:description"'), description, path);
    assert.equal(new URL(meta('property="og:image"')).origin, origin, path);
    assert.equal(only('link[type="application/rss+xml"]').getAttribute("href"), absolute("/feed.xml"));
    const data = doc.querySelectorAll('script[type="application/ld+json"]').map(s => JSON.parse(s.rawText));
    if (path === "/") {
        assert(data.some(d => d["@type"] === "WebSite" && d.name === "JobBridge"), path);
    } else {
        const trail = data.find(d => d["@type"] === "BreadcrumbList")?.itemListElement;
        if (trail) assert.equal(trail.at(-1).item, absolute(path));
    }
    titles.add(title);
    descriptions.add(description);
    const links = doc.querySelectorAll("a[href]").map(a => new URL(a.getAttribute("href"), absolute(path)));
    pages.set(absolute(path), links.filter(link => link.origin === origin).map(link => absolute(link.pathname)));
}
assert.deepEqual(listed.sort(), [...pages.keys()].sort(), "Sitemap must match the public HTML pages");
const reached = new Set([absolute("/")]);
for (const url of reached) {
    for (const link of pages.get(url) ?? []) {
        if (pages.has(link)) reached.add(link);
    }
}
assert.deepEqual([...reached].sort(), listed, "Link every public page from the site");
assert.match(read("_not-found.html"), /<meta name="robots" content="noindex/);
assert(!read("_not-found.html").includes('rel="canonical"'));
console.log(`Rendered SEO checks passed for ${pages.size} distinct, linked, indexable pages.`);
