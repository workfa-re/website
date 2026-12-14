import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { formatInsightDate, getInsightPath, type Insight } from "@/content/insights";
import { getTeamMember } from "@/content/team";

interface CardProps {
    insight: Insight;
    headingLevel?: 2 | 3;
    layout?: "standard" | "feature" | "side" | "row";
    eager?: boolean;
}

export function InsightCard({ insight, headingLevel = 3, layout = "standard", eager }: CardProps) {
    const author = insight.kind === "own" ? getTeamMember(insight.authorSlug) : undefined;
    const Title = headingLevel === 2 ? "h2" : "h3";
    const video = insight.category === "Video";
    const sizes = {
        feature: "(min-width: 1334px) 750px, (min-width: 860px) 58vw, 92vw",
        side: "(min-width: 1334px) 388px, (min-width: 860px) 30vw, (min-width: 620px) 44vw, 30vw",
        standard: "(min-width: 1334px) 378px, (min-width: 860px) 30vw, (min-width: 620px) 44vw, 30vw",
        row: "(min-width: 820px) 170px, (min-width: 600px) 20vw, 28vw",
    }[layout];
    return <article className={`story-card story-${layout}`}>
        {insight.image && <div className="story-thumb">
            <Image src={insight.image.src} alt={insight.image.alt} fill sizes={sizes}
                loading={eager ? "eager" : "lazy"} style={{ objectPosition:insight.image.position }}/>
            {video && <span className="video-mark" aria-hidden="true"><Play size={16} fill="currentColor"/></span>}
        </div>}
        <div className="story-card-copy">
            <div className="credit">
                {author ? <Link href={author.profilePath}>{author.displayName}</Link> :
                    <span>{insight.kind === "external" ? insight.sourceName : "JobBridge"}</span>}
                <time dateTime={insight.publishedAt}>{formatInsightDate(insight.publishedAt)}</time>
            </div>
            <Title><Link href={getInsightPath(insight)}>{insight.title}</Link></Title>
            {layout === "feature" && <p>{insight.excerpt}</p>}
        </div>
    </article>;
}
