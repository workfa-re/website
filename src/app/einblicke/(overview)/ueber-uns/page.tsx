import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMeta, pageTitle } from "@/lib/page-meta";
import { AboutPage } from "@/components/about/AboutPage";
import { siteConfig } from "@/config/site";
import { teamMembers, type TeamMember } from "@/content/team";
import { serializeJsonLd } from "@/lib/json-ld";

const path = "/einblicke/ueber-uns";
const label = "Über uns";
const description = "Wie aus der Suche nach einem Taschengeldjob in Rheinbach die Idee für JobBridge entstand. Lerne den Gründer und das Team kennen.";
export const metadata = pageMeta(path, label, description);

const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${siteConfig.url}${path}#webpage`,
    url: `${siteConfig.url}${path}`,
    name: pageTitle(label),
    description,
    inLanguage: "de-DE",
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    about: { "@id": `${siteConfig.url}/#organization` },
    mainEntity: teamMembers.filter((member: TeamMember) => !member.profilePending).map((member: TeamMember) => ({
        "@type": "Person",
        "@id": `${siteConfig.url}${member.profilePath}#person`,
        name: member.name,
        ...(!member.profilePending ? { jobTitle: member.role } : {}),
        url: `${siteConfig.url}${member.profilePath}`,
    })),
};

export default function AboutRoute() {
    return (
        <>
            <Breadcrumbs trail={[{ name: "Einblicke", path: "/einblicke" }, { name: "Über uns", path }]} />
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(aboutJsonLd) }} />
            <AboutPage />
        </>
    );
}
