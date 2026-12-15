import { getInsightAbsoluteUrl, ownInsights } from "@/content/insights";
import { siteConfig } from "@/config/site";
import { articleSitemap } from "@/lib/news-sitemap";

export const dynamic = "force-dynamic";

export function GET() {
    const articles = ownInsights.map(article => ({ ...article, url: getInsightAbsoluteUrl(article) }));
    return new Response(articleSitemap(articles, siteConfig.name, Date.now()), {
        headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "no-store",
        },
    });
}
