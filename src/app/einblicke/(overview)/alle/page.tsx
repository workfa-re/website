import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMeta, pageTitle } from "@/lib/page-meta";
import { InsightCard } from "@/components/insights/InsightCard";
import { allInsights, getInsightAbsoluteUrl, insightsPage } from "@/content/insights";
import { siteConfig } from "@/config/site";
import { serializeJsonLd } from "@/lib/json-ld";

const path = `${insightsPage.path}/alle`;
const label = "Alle Beiträge";
const description = "Stöbere im Archiv von JobBridge. Hier findest du alle Beiträge des Teams, Interviews und Presseberichte in zeitlicher Reihenfolge.";
export const metadata = pageMeta(path, label, description);

const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteConfig.url}${path}#collection`,
    url: `${siteConfig.url}${path}`,
    name: pageTitle(label),
    description,
    inLanguage: "de-DE",
    isPartOf: { "@id": `${siteConfig.url}${insightsPage.path}#collection` },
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
            <Breadcrumbs trail={[{ name: "Einblicke", path: "/einblicke" }, { name: "Alle Beiträge", path }]} />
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
