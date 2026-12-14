import { socialPreview } from "@/config/brand";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExternalInsightPage } from "@/components/insights/ExternalInsightPage";
import { InsightArticlePage } from "@/components/insights/InsightArticlePage";
import {
    allInsights,
    getInsightAbsoluteUrl,
    getInsightBySlug,
    getInsightCanonicalPath,
    getInsightSlug,
    getInsightSourceUrl,
    insightsPage,
    type ExternalInsight,
    type OwnInsight,
} from "@/content/insights";
import { getTeamMember } from "@/content/team";
import { siteConfig } from "@/config/site";
import { pageTitle } from "@/lib/page-meta";
import { serializeJsonLd } from "@/lib/json-ld";

type InsightArticleRouteProps = {
    params: Promise<{
        slug: string;
    }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
    return allInsights.map((insight) => ({ slug: getInsightSlug(insight) }));
}

function getOwnInsightMetadata(article: OwnInsight): Metadata {
    const author = getTeamMember(article.authorSlug);
    const path = getInsightCanonicalPath(article);
    const title = pageTitle(article.title);
    const previewImage = article.image ? { url: article.image.src, alt: article.image.alt } : socialPreview;

    return {
        title: { absolute: title },
        description: article.description,
        authors: [
            {
                name: author?.displayName ?? siteConfig.name,
                url: author ? `${siteConfig.url}${author.profilePath}` : siteConfig.url,
            },
        ],
        alternates: {
            canonical: path,
            types: { "application/rss+xml": "/feed.xml" },
        },
        openGraph: {
            title,
            description: article.description,
            url: path,
            type: "article",
            publishedTime: article.publishedAt,
            modifiedTime: article.updatedAt,
            authors: author ? [author.displayName] : [siteConfig.name],
            tags: article.tags,
            images: [previewImage],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description: article.description,
            images: [previewImage.url],
        },
    };
}

function getExternalInsightMetadata(insight: ExternalInsight): Metadata {
    const path = getInsightCanonicalPath(insight);
    const title = pageTitle(insight.title);
    const previewImage = insight.image ? { url: insight.image.src, alt: insight.image.alt } : socialPreview;

    return {
        title: { absolute: title },
        description: insight.excerpt,
        alternates: {
            canonical: path,
            types: { "application/rss+xml": "/feed.xml" },
        },
        openGraph: {
            title,
            description: insight.excerpt,
            url: path,
            // This is our source reference page, not the external publisher's article.
            type: "website",
            images: [previewImage],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description: insight.excerpt,
            images: [previewImage.url],
        },
    };
}

export async function generateMetadata({ params }: InsightArticleRouteProps): Promise<Metadata> {
    const { slug } = await params;
    const insight = getInsightBySlug(slug);

    if (!insight) {
        return {};
    }

    return insight.kind === "own" ? getOwnInsightMetadata(insight) : getExternalInsightMetadata(insight);
}

export default async function InsightArticleRoute({ params }: InsightArticleRouteProps) {
    const { slug } = await params;
    const insight = getInsightBySlug(slug);

    if (!insight) {
        notFound();
    }

    const breadcrumbsJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Startseite", item: siteConfig.url },
            { "@type": "ListItem", position: 2, name: insightsPage.label, item: `${siteConfig.url}${insightsPage.path}` },
            { "@type": "ListItem", position: 3, name: insight.title, item: getInsightAbsoluteUrl(insight) },
        ],
    };

    if (insight.kind === "external") {
        const insightUrl = getInsightAbsoluteUrl(insight);
        const imageUrl = new URL(insight.image?.src ?? socialPreview.url, siteConfig.url).href;
        const externalJsonLd = {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${insightUrl}#webpage`,
            url: insightUrl,
            name: `${insight.title} | ${siteConfig.name}`,
            description: insight.excerpt,
            inLanguage: "de-DE",
            isPartOf: {
                "@id": `${siteConfig.url}/#website`,
            },
            about: {
                "@type": "CreativeWork",
                name: insight.title,
                url: getInsightSourceUrl(insight),
                sameAs: insight.externalUrl,
                datePublished: insight.publishedAt,
                publisher: {
                    "@type": "Organization",
                    name: insight.sourceName,
                    url: insight.sourceUrl,
                },
                ...(insight.authorName
                    ? {
                          author: {
                              "@type": "Person",
                              name: insight.authorName,
                          },
                      }
                    : {}),
            },
            publisher: {
                "@id": `${siteConfig.url}/#organization`,
            },
            image: [imageUrl],
            keywords: insight.tags.join(", "),
        };

        return (
            <>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: serializeJsonLd(externalJsonLd) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbsJsonLd) }}
                />
                <ExternalInsightPage insight={insight} />
            </>
        );
    }

    const article = insight;
    const author = getTeamMember(article.authorSlug);
    const articleUrl = getInsightAbsoluteUrl(article);
    const articleImageUrl = article.image?.src ? new URL(article.image.src, siteConfig.url).href : undefined;

    const articleJsonLd = {
        "@context": "https://schema.org",
        "@type": article.newsEligible ? "NewsArticle" : "BlogPosting",
        "@id": `${articleUrl}#article`,
        headline: article.title,
        description: article.description,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        mainEntityOfPage: articleUrl,
        url: articleUrl,
        inLanguage: "de-DE",
        ...(articleImageUrl ? { image: [articleImageUrl] } : {}),
        author: {
            "@type": author ? "Person" : "Organization",
            "@id": author ? `${siteConfig.url}${author.profilePath}#person` : `${siteConfig.url}/#organization`,
            name: author?.displayName ?? siteConfig.name,
            url: author ? `${siteConfig.url}${author.profilePath}` : siteConfig.url,
        },
        publisher: {
            "@id": `${siteConfig.url}/#organization`,
        },
        keywords: article.tags.join(", "),
        articleSection: article.category,
        isPartOf: { "@id": `${siteConfig.url}${insightsPage.path}#collection` },
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbsJsonLd) }}
            />
            <InsightArticlePage article={article} />
        </>
    );
}
