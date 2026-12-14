import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getInsightPath, latestInsights } from "@/content/insights";
import { InsightCard } from "./InsightCard";

export function InsightsIndexPage() {
    const feature = latestInsights.find(post => "leadStory" in post && post.leadStory) ?? latestInsights[0];
    const others = latestInsights.filter(post => post !== feature);
    return <>
        <section className="front-page" aria-label="Aktuelle Beiträge">
            {feature && <InsightCard insight={feature} headingLevel={2} layout="feature" eager/>}
            <div className="story-sidebar">
                {others.slice(0, 2).map(post =>
                    <InsightCard key={getInsightPath(post)} insight={post} headingLevel={2} layout="side" eager/>)}
            </div>
        </section>
        <section className="journal-section">
            <div className="between">
                <h2>Weitere Beiträge</h2>
                <Link className="text-link" href="/einblicke/alle">Alle Beiträge <ArrowRight aria-hidden="true"/></Link>
            </div>
            <div className="story-grid">
                {others.slice(2).map(post => <InsightCard key={getInsightPath(post)} insight={post}/>)}
            </div>
        </section>
    </>;
}
