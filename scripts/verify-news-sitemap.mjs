import assert from "node:assert/strict";
import { createJiti } from "jiti";

const { articleSitemap } = createJiti(import.meta.url)("../src/lib/news-sitemap.ts");
const now = Date.parse("2026-09-15T12:00:00Z");
const windowMs = 48 * 60 * 60 * 1000;
const article = (title, publishedAt, newsEligible = true) => ({
    url: "https://jobbridge.app/einblicke/" + encodeURIComponent(title),
    title, publishedAt, newsEligible, updatedAt: new Date(now).toISOString(),
});
const fixtures = [
    article("just-published", new Date(now).toISOString()),
    article("still-recent", new Date(now - windowMs + 1).toISOString()),
    article("at-cutoff", new Date(now - windowMs).toISOString()),
    article("old-but-edited-today", "2026-06-23T09:00:00+02:00"),
    article("scheduled", new Date(now + 1).toISOString()),
    article("invalid-date", "invalid"),
    article("not-news", new Date(now).toISOString(), false),
    article('Bonn & Köln <heute> "fair" \'direkt\'', "2026-09-15T14:00:00+02:00"),
];
const xml = articleSitemap(fixtures, "Job & Bridge", now);
assert.deepEqual([...xml.matchAll(/<news:title>(.*?)<\/news:title>/g)].map(m => m[1]), [
    "just-published", "still-recent", "Bonn &amp; Köln &lt;heute&gt; &quot;fair&quot; &apos;direkt&apos;",
]);
assert(xml.includes("<news:name>Job &amp; Bridge</news:name>"));
assert(xml.includes("<news:publication_date>2026-09-15T14:00:00+02:00</news:publication_date>"));
assert.equal(xml.match(/<loc>/g).length, 6);
assert(!xml.includes("scheduled") && !xml.includes("invalid-date"));
const quiet = articleSitemap(fixtures, "JobBridge", now + windowMs + 1);
assert(!quiet.includes("<news:news>") && quiet.includes("old-but-edited-today"));
assert(!articleSitemap([], "JobBridge", now).includes("<url>"));
assert.throws(() => articleSitemap(Array(1001).fill(fixtures[0]), "JobBridge", now), /1,000/);
