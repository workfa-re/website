import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ArrowUpRight } from "lucide-react";
import { formatInsightDate, type Insight } from "@/content/insights";
import { getTeamMember } from "@/content/team";
import { CopyLink } from "./CopyLink";

export function ArticleHead({ post }: { post: Insight }) {
    const author = post.kind === "own" ? getTeamMember(post.authorSlug) : undefined;
    const video = post.category === "Video";
    return <>
        <nav className="article-actions between" aria-label="Beitrag">
            <Link href="/einblicke"><ChevronLeft size={18} aria-hidden="true"/> Einblicke</Link>
            <CopyLink code={post.shortCode} />
        </nav>
        <header className={post.kind === "own" ? "story-head" : "story-head press-story"}>
            <div>
                <div className="story-meta">
                    {post.kind === "external" && <strong>{post.sourceName}</strong>}
                    <span>{post.category}</span>
                    <time dateTime={post.publishedAt}>{formatInsightDate(post.publishedAt)}</time>
                    {post.kind === "own" && Date.parse(post.updatedAt) > Date.parse(post.publishedAt) &&
                        <time dateTime={post.updatedAt}>Aktualisiert am {formatInsightDate(post.updatedAt)}</time>}
                </div>
                <h1>{post.title}</h1>
                <p className="lead">{post.kind === "own" ? post.heroLine : post.excerpt}</p>
                {post.kind === "own" ? <div className="byline">
                    {author ? <Link href={author.profilePath}>
                        {author.profileImage && <Image src={author.profileImage.src} alt="" width={42} height={42} />}
                        {author.displayName}
                    </Link> : <span>JobBridge</span>}
                    <span>{post.readingTime} Lesezeit</span>
                </div> : <>
                    {post.authorName && <p className="source-author">Von {post.authorName}</p>}
                    <a className="glass-button glass-button-primary" target="_blank" rel="noopener noreferrer" href={post.externalUrl}>
                        {video ? "Zum Video" : "Zum Original"} <ArrowUpRight size={18} aria-hidden="true"/>
                        <span className="sr-only"> bei {post.sourceName} in einem neuen Tab</span>
                    </a>
                </>}
            </div>
            {post.image && (post.kind === "external" || !post.image.previewOnly) && <figure className="story-photo">
                <Image src={post.image.src} alt={post.image.alt} fill preload
                    sizes={post.kind === "own" ? "(min-width: 880px) 790px, 91vw" : "(min-width: 1300px) 555px, (min-width: 860px) 44vw, 91vw"}
                    style={{ objectPosition:post.image.position }}/>
            </figure>}
        </header>
    </>;
}
