import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { OwnInsight } from "@/content/insights";
import { ArticleHead } from "./ArticleHead";
import { PressContact } from "./PressContact";

export function InsightArticlePage({ article }: { article: OwnInsight }) {
    return <article className="wrap story">
        <ArticleHead post={article} />
        <div className="reading">
            {article.editorialNote && <aside>{article.editorialNote}</aside>}
            {article.body.map((block, index) => {
                if (block.type === "heading") return <h2 key={index}>{block.text}</h2>;
                if (block.type === "list") return <ul key={index}>{block.items.map(item => <li key={item}>{item}</li>)}</ul>;
                return <p key={index}>{block.text}</p>;
            })}
            <Link className="text-link" href="/einblicke/alle">Alle Einblicke <ArrowRight aria-hidden="true" /></Link>
        </div>
        {article.category === "Pressemitteilung" && <PressContact />}
    </article>;
}
