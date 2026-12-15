import { siteConfig } from "@/config/site";
import { serializeJsonLd } from "@/lib/json-ld";

type Crumb = { name: string; path: string };

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
    const data = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Startseite", path: "/" }, ...trail].map(({ name, path }, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name,
            item: new URL(path, siteConfig.url).href,
        })),
    };
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
