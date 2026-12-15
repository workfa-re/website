import { Breadcrumbs } from "@/components/Breadcrumbs";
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
import { pageMeta, pageTitle } from "@/lib/page-meta";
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
    const title = pageTitle(article.searchTitle ?? article.title);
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
            locale: "de_DE",
            siteName: siteConfig.name,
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
    const metadata = pageMeta(path, insight.searchTitle ?? insight.title, insight.excerpt);
    if (!insight.image) return metadata;
    const { src, alt } = insight.image;
    return {
        ...metadata,
        openGraph: { ...metadata.openGraph, images: [{ url: src, alt }] },
        twitter: { ...metadata.twitter, images: [{ url: src, alt }] },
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

    const breadcrumbs = <Breadcrumbs trail={[
        { name: insightsPage.label, path: insightsPage.path },
        { name: insight.title, path: getInsightCanonicalPath(insight) },
    ]} />;

    if (insight.kind === "external") {
        const insightUrl = getInsightAbsoluteUrl(insight);
        const imageUrl = new URL(insight.image?.src ?? socialPreview.url, siteConfig.url).href;
        const externalJsonLd = {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${insightUrl}#webpage`,
            url: insightUrl,
            name: pageTitle(insight.searchTitle ?? insight.title),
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
                {breadcrumbs}
                <ExternalInsightPage insight={insight} />
            </>
        );
    }

    const article = insight;
    const author = getTeamMember(article.authorSlug);
    const articleUrl = getInsightAbsoluteUrl(article);
    const articleImageUrl = article.image && !article.image.previewOnly
        ? new URL(article.image.src, siteConfig.url).href
        : undefined;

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
            {breadcrumbs}
            <InsightArticlePage article={article} />
        </>
    );
}
