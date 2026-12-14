import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ExternalInsight } from "@/content/insights";
import { ArticleHead } from "./ArticleHead";

export function ExternalInsightPage({ insight }: { insight: ExternalInsight }) {
    return <article className="wrap story">
        <ArticleHead post={insight}/>
        <Link className="text-link archive-link" href="/einblicke/alle">Alle Beiträge <ArrowRight aria-hidden="true"/></Link>
    </article>;
}
