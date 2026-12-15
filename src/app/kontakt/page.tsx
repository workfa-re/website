import { Breadcrumbs } from "@/components/Breadcrumbs";
import { pageMeta } from "@/lib/page-meta";
import { ContactPage } from "@/components/contact/ContactPage";
import { contactDepartments } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { serializeJsonLd } from "@/lib/json-ld";

const path = "/kontakt";
const pageUrl = `${siteConfig.url}${path}`;
const description = "Du hast Fragen zu einem Job oder deinem Konto? Hier erreichst du das JobBridge-Team für Support, Presse, Zusammenarbeit und Datenschutz.";

export const metadata = pageMeta(path, "Kontakt", description);

const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: `Kontakt | ${siteConfig.name}`,
    description,
    inLanguage: "de-DE",
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    mainEntity: {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        contactPoint: contactDepartments.map((department) => ({
            "@type": "ContactPoint",
            contactType: department.title,
            description: department.description,
            email: department.email,
        })),
    },
};

export default function KontaktPage() {
    return (
        <>
            <Breadcrumbs trail={[{ name: "Kontakt", path }]} />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: serializeJsonLd(contactPageJsonLd) }}
            />
            <ContactPage departments={contactDepartments} />
        </>
    );
}
