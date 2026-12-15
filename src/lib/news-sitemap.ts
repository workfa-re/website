import type { OwnInsight } from "@/content/insights";
import { escapeXml } from "./xml";

const NEWS_WINDOW_MS = 48 * 60 * 60 * 1000;

type Article = Pick<OwnInsight, "title" | "publishedAt" | "updatedAt" | "newsEligible"> & { url: string };

// Keep published originals discoverable between releases. Only the News
// extension expires, always relative to first publication, never an edit.
export function articleSitemap(articles: readonly Article[], publisher: string, now: number) {
    let newsCount = 0;
    const urls = articles.flatMap(article => {
        const published = Date.parse(article.publishedAt);
        if (!Number.isFinite(published) || published > now) return [];

        const news = article.newsEligible === true && now - published < NEWS_WINDOW_MS;
        if (news) newsCount++;
        return [`<url>
  <loc>${escapeXml(article.url)}</loc>
  <lastmod>${escapeXml(article.updatedAt)}</lastmod>${news ? `
  <news:news>
    <news:publication>
      <news:name>${escapeXml(publisher)}</news:name>
      <news:language>de</news:language>
    </news:publication>
    <news:publication_date>${escapeXml(article.publishedAt)}</news:publication_date>
    <news:title>${escapeXml(article.title)}</news:title>
  </news:news>` : ""}
</url>`];
    });
    if (newsCount > 1000) throw new Error("Split the sitemap before publishing more than 1,000 current news articles.");

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${urls.join("\n")}
</urlset>`;
}
