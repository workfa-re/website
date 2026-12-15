import type { Metadata } from "next";
import { socialPreview } from "@/config/brand";
import { siteConfig } from "@/config/site";
import { getInsightAbsoluteUrl, type Insight } from "@/content/insights";
import type { TeamMember } from "@/content/team";

export function createTeamProfileMetadata(member: TeamMember): Metadata {
    const role = member.profileRole ?? member.role;
    const title = role.includes(siteConfig.name)
        ? `${member.displayName} – ${role}`
        : [member.displayName, member.profilePending ? "" : role, siteConfig.name].filter(Boolean).join(" | ");
    const photo = member.profileImage;
    const image = photo ? { url: photo.src, alt: photo.alt } : socialPreview;
    const preview = member.slug === "rezan"
        ? { url: `${member.profilePath}/vorschau.png`, width: 1200, height: 630, alt: title }
        : image;
    const metadata = { title, description: member.description };

    return {
        ...(member.profilePending ? { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } } : {}),
        title: { absolute: title },
        description: member.description,
        alternates: { canonical: member.profilePath },
        openGraph: {
            ...metadata,
            url: member.profilePath,
            locale: "de_DE",
            siteName: siteConfig.name,
            type: "profile",
            images: [preview],
        },
        twitter: { ...metadata, card: "summary_large_image", images: [preview] },
    };
}

export function profileJsonLd(member: TeamMember, insights: Insight[]) {
    const url = `${siteConfig.url}${member.profilePath}`;
    const portrait = member.profileImage && new URL(member.profileImage.src, siteConfig.url).href;
    const personId = `${url}#person`;
    const milestones = member.milestones;
    const articles = insights.filter(item => item.kind === "own");
    const mentions = insights.filter(item => item.kind === "external");

    return {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "@id": `${url}#profile`,
        url,
        name: `${member.displayName} | ${siteConfig.name}`,
        description: member.description,
        inLanguage: "de-DE",
        primaryImageOfPage: portrait,
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        mainEntity: {
            "@type": "Person",
            "@id": personId,
            name: member.name,
            url,
            mainEntityOfPage: { "@id": `${url}#profile` },
            jobTitle: member.profileRole ?? member.role,
            description: member.pressBio ?? member.profileIntro,
            image: portrait,
            worksFor: { "@id": `${siteConfig.url}/#organization`, "@type": "Organization", name: siteConfig.name },
            knowsAbout: member.knowsAbout.length ? member.knowsAbout : undefined,
            sameAs: member.sameAs,
            award: milestones?.steps.map(step => `${milestones.title} – ${step.title} (${milestones.category})`),
            subjectOf: mentions.length ? mentions.map(item => ({
                "@type": "CreativeWork",
                name: item.title,
                url: item.externalUrl,
                datePublished: item.publishedAt,
                publisher: { "@type": "Organization", name: item.sourceName, url: item.sourceUrl },
            })) : undefined,
        },
        citation: milestones?.projectUrl,
        hasPart: articles.length ? articles.map(item => ({
            "@type": item.newsEligible ? "NewsArticle" : "BlogPosting",
            "@id": `${getInsightAbsoluteUrl(item)}#article`,
            url: getInsightAbsoluteUrl(item),
            headline: item.title,
            datePublished: item.publishedAt,
            dateModified: item.updatedAt,
            author: { "@id": personId },
        })) : undefined,
    };
}
