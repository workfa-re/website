import { socialPreview } from "@/config/brand";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { MemberVisual } from "./TeamOverviewSection";
import type { TeamMember } from "@/content/team";
import { externalInsights, getInsightsByAuthor, formatInsightDate, getInsightPath } from "@/content/insights";
import { InsightCard } from "@/components/insights/InsightCard";
import { serializeJsonLd } from "@/lib/json-ld";

export function createTeamProfileMetadata(member: TeamMember): Metadata {
    const image = member.profileImage;
    const previewImage = image ? { url: image.src, alt: image.alt } : socialPreview;

    return {
        ...(member.profilePending ? { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } } : {}),
        title: { absolute: member.slug === "rezan" ? "Rezan Yalcin – Gründer von JobBridge" :
            [member.displayName, member.profilePending ? "" : member.role, siteConfig.name].filter(Boolean).join(" | ") },
        description: member.description,
        alternates: { canonical: member.profilePath },
        openGraph: {
            title: `${member.displayName} | ${siteConfig.name}`,
            description: member.description,
            url: member.profilePath,
            type: "profile",
            images: [previewImage],
        },
        twitter: {
            card: "summary_large_image",
            title: `${member.displayName} | ${siteConfig.name}`,
            description: member.description,
            images: [previewImage.url],
        },
    };
}

export function TeamProfile({ member }: { member: TeamMember }) {
    const profileUrl = `${siteConfig.url}${member.profilePath}`;
    const authored = getInsightsByAuthor(member.slug);
    const mentions = member.slug === "rezan" ? externalInsights.filter(item =>
        ["wdr-studiogespraech-rezan-yalcin-app-entwickler", "wdr-rezan-jobbridge-jugend-forscht", "blick-aktuell-jugend-forscht-bundesfinale-4-platz"].includes(item.id)
    ) : [];
    const award = member.slug === "rezan" ?
        externalInsights.find(item => item.id === "jugend-forscht-jobbridge-offiziell-4-preis") : undefined;
    const socials = member.contactLinks.filter(item => item.kind === "instagram" || item.label === "LinkedIn");
    const directEmail = !member.profilePending && member.contactLinks.find(item => item.kind === "direct-email");
    const email = directEmail ? directEmail.value : siteConfig.contactEmail;
    const profileJsonLd = {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "@id": `${profileUrl}#profile`,
        url: profileUrl,
        name: `${member.displayName} | ${siteConfig.name}`,
        description: member.description,
        inLanguage: "de-DE",
        isPartOf: { "@id": `${siteConfig.url}/#website` },

        mainEntity: {
            "@type": "Person",
            "@id": `${profileUrl}#person`,
            name: member.name,
            url: profileUrl,
            ...(!member.profilePending ? { jobTitle: member.role, description: member.profileIntro } : {}),
            ...(award ? { award: "Jugend forscht 2026 – 4. Preis Arbeitswelt" } : {}),
            ...(member.profileImage ? { image: `${siteConfig.url}${member.profileImage.src}` } : {}),

            mainEntityOfPage: { "@id": `${profileUrl}#profile` },
            ...(member.knowsAbout.length ? { knowsAbout: member.knowsAbout } : {}),
            ...(member.sameAs?.length ? { sameAs: member.sameAs } : {}),
            ...(mentions.length ? { subjectOf: mentions.map(item => ({ "@type": "CreativeWork", name: item.title, url: item.externalUrl })) } : {}),
            worksFor: { "@id": `${siteConfig.url}/#organization`, "@type": "Organization", name: siteConfig.name },
        },
    };
    return (
        <article className="wrap profile">
            {!member.profilePending &&
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(profileJsonLd) }} />}
            <Link className="team-back" href="/einblicke/ueber-uns#team"><ArrowLeft size={18} aria-hidden="true"/> Zum Team</Link>
            <header className="profile-hero">
                <div className="profile-intro">
                    <h1>{member.displayName}</h1>
                    {member.profilePending ? <p className="lead">Bei Fragen erreichst du uns über den allgemeinen Teamkontakt.</p> : <>
                        <p className="profile-role">{member.role}</p>
                        {member.location && <p className="place"><MapPin aria-hidden="true" size={16}/> {member.location}</p>}
                        <p className="profile-bio">{member.profileIntro}</p>
                    </>}
                    <div className="person-contact">
                        <a className="glass-button" href={directEmail ? directEmail.href : `mailto:${email}?subject=${encodeURIComponent(`Für ${member.displayName}`)}`}>
                            <Mail aria-hidden="true" size={17}/>{directEmail ? "E-Mail schreiben" : "Team kontaktieren"}
                        </a>
                        {socials.map(link => <a key={link.href} className="glass-button social-link" href={link.href} rel="me" aria-label={link.kind === "instagram" ? `Instagram · ${link.value}` : undefined}>
                            {link.kind === "instagram" ? link.value : link.label} <ArrowUpRight aria-hidden="true" size={17}/>
                        </a>)}
                    </div>
                </div>
                {!member.profilePending && <MemberVisual member={member} prominent/>}
            </header>
            {award && <section className="award">
                <Image src="/illustrations/auszeichnung.svg" alt="" width={160} height={170} unoptimized/>
                <div>
                    <h2>Jugend forscht 2026</h2>
                    <p>Mit der digitalen Taschengeldbörse JobBridge erhielt Rezan beim Bundeswettbewerb den 4. Preis im Fachgebiet Arbeitswelt.</p>
                    <a className="text-link" href={award.externalUrl}>Offizieller Projekteintrag <ArrowUpRight aria-hidden="true"/></a>
                </div>
            </section>}
            {member.slug === "tim-lohmeier" && <section className="award">
                <Image src="/illustrations/categories/it_help.svg" alt="" width={160} height={150} unoptimized/>
                <div>
                    <h2>Etwas hakt in der App?</h2>
                    <p>Sag uns kurz, was du tun wolltest, welches Gerät du genutzt hast und was stattdessen passiert ist.</p>
                    <Link className="text-link" href="/kontakt#support">Zum Support <ArrowUpRight aria-hidden="true"/></Link>
                </div>
            </section>}
            {authored.length > 0 && <section className="profile-section">
                <h2>Von {member.displayName}</h2>
                {authored.map(item => <Link className="written" key={item.slug} href={getInsightPath(item)}>
                    {item.image && <Image src={item.image.src} alt="" width={400} height={225} />}
                    <div>
                        <time dateTime={item.publishedAt}>{formatInsightDate(item.publishedAt)}</time>
                        <h3>{item.title}</h3>
                        <p>{item.heroLine}</p>
                        <span className="card-read">Beitrag lesen <ArrowUpRight size={17} aria-hidden="true"/></span>
                    </div>
                </Link>)}
            </section>}
            {mentions.length > 0 && <section className="profile-section">
                <h2>{member.displayName} in den Medien</h2>
                <div className="story-grid">{mentions.map(item => <InsightCard key={item.id} insight={item}/>)}</div>
            </section>}
        </article>
    );
}
