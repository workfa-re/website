import assert from "node:assert/strict";
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createJiti } from "jiti";

const load = createJiti(import.meta.url, { alias: { "@": resolve("src") } });
const { staticPagePaths } = load("../src/lib/static-pages.ts");
const { allInsights, getInsightAbsoluteUrl, getInsightSlug } = load("../src/content/insights.ts");
const { getTeamMember, teamMembers } = load("../src/content/team.ts");
const { siteConfig } = load("../src/config/site.ts");
const sitemap = load("../src/app/sitemap.ts").default();
const robots = load("../src/app/robots.ts").default();
const news = await load("../src/app/news-sitemap.xml/route.ts").GET().text();
const feed = await load("../src/app/feed.xml/route.ts").GET().text();
load("../src/config/short-links.ts"); // also checks for reused codes and invalid paths

const fixture = mkdtempSync(join(tmpdir(), "jb-pages-"));
try {
    for (const dir of ["", "(group)/neu", "(group)/neu/seite", "_private", "@parallel", "(unlisted)/demo", "team/[slug]"]) {
        mkdirSync(join(fixture, dir), { recursive: true });
        writeFileSync(join(fixture, dir, "page.tsx"), "");
    }
    assert.deepEqual(staticPagePaths(fixture), ["/", "/neu", "/neu/seite"]);
} finally {
    rmSync(fixture, { recursive: true });
}

const urls = new Set(sitemap.map(entry => entry.url));
assert.equal(urls.size, sitemap.length, "Duplicate sitemap URL");
assert(sitemap.length <= 50_000, "Split the main sitemap");
for (const { url, images } of sitemap) {
    const link = new URL(url);
    assert.equal(link.origin, siteConfig.url, url);
    assert(!link.search && !link.hash && !/[&<>"]/.test(url), url);
    for (const image of images ?? []) {
        const imageURL = new URL(image);
        assert.equal(imageURL.origin, siteConfig.url, image);
        assert(existsSync(join("public", decodeURIComponent(imageURL.pathname))), image);
    }
}
for (const member of teamMembers) {
    assert.equal(urls.has(siteConfig.url + member.profilePath), !member.profilePending, member.profilePath);
}
for (const path of ["/demo", "/demnaechst", "/blog", "/einblicke/team", "/team/rezan", "/team/resan-yalcin"]) {
    assert(!urls.has(siteConfig.url + path), path);
}
assert.deepEqual(robots.sitemap, [siteConfig.url + "/sitemap.xml", siteConfig.url + "/news-sitemap.xml"]);
assert.deepEqual(robots.rules, [{ userAgent: "*", allow: "/", disallow: ["/api/"] }]);

// The repository is a publication source, not a scheduler. Never ship a future
// or invalid date on the detail page, in the archive, RSS or a sitemap.
function published(value, url) {
    const time = Date.parse(value);
    assert(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(value)
        && time <= Date.now(), `Invalid or future timestamp ${value} on ${url}`);
    return time;
}
for (const post of allInsights) {
    const url = getInsightAbsoluteUrl(post);
    const date = published(post.publishedAt, url);
    assert.match(getInsightSlug(post), /^[a-z0-9-]+$/);
    assert(urls.has(url) && feed.includes(`<link>${url}</link>`), url);
    assert.equal(news.includes(`<loc>${url}</loc>`), post.kind === "own", url);
    if (post.kind === "own") {
        assert(published(post.updatedAt, url) >= date, url);
        const author = getTeamMember(post.authorSlug);
        assert(author && !author.profilePending, `Missing public author for ${url}`);
        if (post.newsEligible) assert(post.image?.alt && !post.image.previewOnly, `Missing news photo for ${url}`);
    }
}
await import("./verify-news-sitemap.mjs");
console.log(`SEO checks passed for ${urls.size} public pages and ${allInsights.length} feed items.`);
