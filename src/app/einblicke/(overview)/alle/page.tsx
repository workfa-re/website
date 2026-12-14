import { socialPreview } from "@/config/brand";
import type { Metadata } from "next";
import { InsightCard } from "@/components/insights/InsightCard";
import { allInsights, getInsightAbsoluteUrl, insightsPage } from "@/content/insights";
import { siteConfig } from "@/config/site";
import { serializeJsonLd } from "@/lib/json-ld";

export const metadata: Metadata = {
    title: "Alle Einblicke",
    description:
        "Alle JobBridge-Einblicke an einem Ort: eigene Beiträge, Medienberichte und Hintergründe zur Plattform.",
    alternates: {
        canonical: `${insightsPage.path}/alle`,
    },
    openGraph: {
        title: `Alle Einblicke | ${siteConfig.name}`,
        description:
            "Alle JobBridge-Einblicke an einem Ort: eigene Beiträge, Medienberichte und Hintergründe zur Plattform.",
        url: `${insightsPage.path}/alle`,
        type: "website",
        images: [socialPreview],
    },
    twitter: {
        card: "summary_large_image",
        title: `Alle Einblicke | ${siteConfig.name}`,
        description:
            "Alle JobBridge-Einblicke an einem Ort: eigene Beiträge, Medienberichte und Hintergründe zur Plattform.",
        images: [socialPreview.url],
    },
};

const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteConfig.url}${insightsPage.path}/alle#collection`,
    url: `${siteConfig.url}${insightsPage.path}/alle`,
    name: `Alle Einblicke | ${siteConfig.name}`,
    description: metadata.description,
    inLanguage: "de-DE",
    hasPart: allInsights.map((insight) => ({
        "@type": insight.kind === "external" ? "CreativeWork" : insight.newsEligible ? "NewsArticle" : "BlogPosting",
        name: insight.title,
        url: getInsightAbsoluteUrl(insight),
        datePublished: insight.publishedAt,
        sameAs: insight.kind === "external" ? insight.externalUrl : undefined,
    })),
};

export default function AllInsightsPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionJsonLd) }}
            />
            <section className="journal-section archive">
                <h2>Alle Beiträge</h2>
                <div className="archive-list">
                    {allInsights.map((post, index) => <InsightCard key={getInsightAbsoluteUrl(post)} insight={post} layout="row" eager={index < 3}/>)}
                </div>
            </section>
        </>
    );
}
