import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMeta, pageTitle } from "@/lib/page-meta";
import { InsightsIndexPage } from "@/components/insights/InsightsIndexPage";
import { latestInsights, getInsightAbsoluteUrl, insightsPage } from "@/content/insights";
import { siteConfig } from "@/config/site";
import { serializeJsonLd } from "@/lib/json-ld";

const path = insightsPage.path;
const label = "Neuigkeiten und Presse";
const description = insightsPage.metaDescription;
export const metadata = pageMeta(path, label, description);

const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteConfig.url}${path}#collection`,
    url: `${siteConfig.url}${path}`,
    name: pageTitle(label),
    description,
    inLanguage: "de-DE",
    isPartOf: {
        "@id": `${siteConfig.url}/#website`,
    },
    hasPart: latestInsights.map((insight) => ({
        "@type": insight.kind === "external" ? "CreativeWork" : insight.newsEligible ? "NewsArticle" : "BlogPosting",
        name: insight.title,
        url: getInsightAbsoluteUrl(insight),
        datePublished: insight.publishedAt,
        sameAs: insight.kind === "external" ? insight.externalUrl : undefined,
    })),
};

export default function EinblickePage() {
    return (
        <>
            <Breadcrumbs trail={[{ name: "Einblicke", path }]} />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: serializeJsonLd(collectionJsonLd) }}
            />
            <InsightsIndexPage />
        </>
    );
}
