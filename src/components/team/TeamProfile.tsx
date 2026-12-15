import { Breadcrumbs } from "@/components/Breadcrumbs";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronLeft, Instagram, Mail, MapPin, Play } from "lucide-react";
import { CopyLink } from "@/components/insights/CopyLink";
import { PressContact } from "@/components/insights/PressContact";
import { siteConfig } from "@/config/site";
import { formatInsightDate, getInsightPath, getProfileInsights, type Insight } from "@/content/insights";
import type { TeamMember } from "@/content/team";
import { serializeJsonLd } from "@/lib/json-ld";
import { ProfileContributions } from "./ProfileContributions";
import { profileJsonLd } from "./profileMetadata";
import { MemberVisual } from "./TeamOverviewSection";
import styles from "./ProfileSurfaces.module.css";
import { FounderIntro } from "./rezan/FounderIntro";
import { PortfolioNote } from "./rezan/PortfolioNote";

export { createTeamProfileMetadata } from "./profileMetadata";

function ProfileStory({ item, author }: { item: Insight; author: string }) {
    return (
        <Link className={styles.story} href={getInsightPath(item)}>
            {item.image && (
                <div className={`story-thumb ${styles.thumbnail}`}>
                    <Image src={item.image.src} alt="" fill sizes="(max-width: 760px) 28vw, 212px"
                        style={{ objectPosition: item.image.position }} />
                    {item.category === "Video" && <span className="video-mark" aria-hidden="true">
                        <Play size={13} fill="currentColor" />
                    </span>}
                </div>
            )}
            <div>
                <div className={styles.meta}>
                    {item.category === "Video" && <span className="sr-only">Video</span>}
                    <span>{item.kind === "own" ? author : item.sourceName}</span>
                    <time dateTime={item.publishedAt}>{formatInsightDate(item.publishedAt)}</time>
                </div>
                <h3>{item.title}</h3>
            </div>
            <ArrowRight className={styles.arrow} size={24} aria-hidden="true" />
        </Link>
    );
}

function Milestones({ milestones }: { milestones: NonNullable<TeamMember["milestones"]> }) {
    return (
        <section className="milestones" aria-labelledby="milestone-heading">
            <h2 id="milestone-heading">
                <Image src="/team/rezan/medaille.svg" alt="" width={160} height={170} unoptimized />
                {milestones.title}
            </h2>
            <p>{milestones.summary}</p>
            <details>
                <summary className="text-link">
                    <span>Mehr erfahren</span>
                    <span>Weniger anzeigen</span>
                    <ChevronDown aria-hidden="true" />
                </summary>
                <ol>
                    {milestones.steps.map(step => (
                        <li key={step.title}>
                            <div className="milestone-drawing">
                                <Image src={step.illustration} alt="" width={136} height={108} unoptimized />
                            </div>
                            <div>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </div>
                        </li>
                    ))}
                </ol>
                <a className="text-link" href={milestones.projectUrl}>
                    Offizieller Projekteintrag <ArrowUpRight aria-hidden="true" />
                </a>
            </details>
        </section>
    );
}

export function TeamProfile({ member }: { member: TeamMember }) {
    const isFounder = member.slug === "rezan" && !member.profilePending;
    const insights = member.profilePending ? [] : getProfileInsights(member.slug);
    const socials = member.contactLinks.filter(link => link.kind === "instagram" || link.label === "LinkedIn");
    const directEmail = !member.profilePending && member.contactLinks.find(link => link.kind === "direct-email");
    const teamEmail = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(`Für ${member.displayName}`)}`;

    const toolbar = (
        <div className="between profile-tools">
            <Link className="team-back" href="/einblicke/ueber-uns#team">
                <ChevronLeft size={18} aria-hidden="true" /> Zum Team
            </Link>
            {!member.profilePending && member.shortCode && <CopyLink code={member.shortCode} />}
        </div>
    );
    const contacts = (
        <div className="person-contact">
            <a className={isFounder ? "glass-button glass-button-primary" : "glass-button"}
                href={directEmail ? directEmail.href : teamEmail}>
                <Mail aria-hidden="true" size={18} />{directEmail ? "E-Mail schreiben" : "Team kontaktieren"}
            </a>
            {socials.map(link => (
                <a key={link.href} className={isFounder ? "profile-social" : "glass-button social-link"}
                    href={link.href} rel="me" aria-label={link.kind === "instagram" ? `Instagram · ${link.value}` : undefined}>
                    {link.kind === "instagram" && <Instagram size={20} aria-hidden="true" />}
                    {link.kind === "instagram" ? link.value : link.label} <ArrowUpRight aria-hidden="true" size={17} />
                </a>
            ))}
        </div>
    );
    const intro = (
        <>
            <hgroup>
                <h1>{member.displayName}</h1>
                {!member.profilePending && <p className="profile-role">{member.profileRole ?? member.role}</p>}
            </hgroup>
            {member.profilePending ? <p className="lead">Bei Fragen erreichst du uns über den allgemeinen Teamkontakt.</p> : <>
                {!isFounder && member.location && <p className="place"><MapPin aria-hidden="true" size={16} /> {member.location}</p>}
                <p className="profile-bio">{member.profileIntro}</p>
            </>}
            {contacts}
        </>
    );
    const sections = (
        <>
            {member.milestones && <Milestones milestones={member.milestones} />}
            {member.slug === "tim-lohmeier" && <section className="award">
                <Image src="/illustrations/categories/it_help.svg" alt="" width={160} height={150} unoptimized />
                <div>
                    <h2>Etwas hakt in der App?</h2>
                    <p>Sag uns kurz, was du tun wolltest, welches Gerät du genutzt hast und was stattdessen passiert ist.</p>
                    <Link className="text-link" href="/kontakt#support">Zum Support <ArrowUpRight aria-hidden="true" /></Link>
                </div>
            </section>}
            {insights.length > 0 && (
                <ProfileContributions shortName={member.shortName} entries={insights.map(item => ({
                    href: getInsightPath(item),
                    kind: item.kind,
                    row: <ProfileStory item={item} author={member.displayName} />,
                }))} />
            )}
            {isFounder && <PortfolioNote />}
            {member.pressBio && <PressContact bio={member.pressBio} illustration={isFounder ? "/team/rezan/brief.svg" : undefined} />}
        </>
    );

    return (
        <article className={isFounder ? "founder" : "wrap profile"}>
            {!member.profilePending && (
                <>
                    <Breadcrumbs trail={[
                        { name: "Einblicke", path: "/einblicke" },
                        { name: "Über uns", path: "/einblicke/ueber-uns" },
                        { name: member.displayName, path: member.profilePath },
                    ]} />
                    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(profileJsonLd(member, insights)) }} />
                </>
            )}
            {isFounder ? <>
                <FounderIntro member={member} toolbar={toolbar}>{intro}</FounderIntro>
                <div className="wrap founder-body">{sections}</div>
            </> : <>
                {toolbar}
                <header className="profile-hero">
                    <div className="profile-intro">{intro}</div>
                    {!member.profilePending && <MemberVisual member={member} prominent />}
                </header>
                {sections}
            </>}
        </article>
    );
}
