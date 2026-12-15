import { pageMeta } from "@/lib/page-meta";
import Image from "next/image";
import { Hero } from "@/components/ui/animated-hero";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { FeatureSections } from "@/components/FeatureSections";
import { serializeJsonLd } from "@/lib/json-ld";

const title = `${siteConfig.name} – ${siteConfig.defaultTitle}`;
export const metadata = pageMeta("/", title, siteConfig.defaultDescription);

const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    alternateName: new URL(siteConfig.url).hostname,
    url: siteConfig.url,
    description: siteConfig.defaultDescription,
    inLanguage: "de-DE",
    publisher: {
        "@id": `${siteConfig.url}/#organization`,
    },
};

const page = {
    "@context": "https://schema.org", "@type": "WebPage", "@id": `${siteConfig.url}/#webpage`,
    name: title, description: siteConfig.defaultDescription, url: siteConfig.url, inLanguage: "de-DE",
    isPartOf: { "@id": `${siteConfig.url}/#website` }, about: { "@id": `${siteConfig.url}/#organization` },
};

export default function Home() {
    return <div className="landing">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(page) }} />
        <Hero />
        <section className="walkthrough wrap" id="how-it-works" aria-labelledby="ablauf">
            {/* Gartenfoto von Jelly Marketing, https://unsplash.com/photos/omKsrxTnrvw */}
            <div className="garden-photo">
                <Image src="/photos/garten.jpg" alt="Ein Jugendlicher und eine ältere Frau kümmern sich gemeinsam um ein Hochbeet."
                    fill sizes="(max-width: 850px) 154px, (min-width: 1334px) 600px, 48vw" />
            </div>
            <div className="walkthrough-copy">
                <h2 id="ablauf">So vereinbart ihr einen Job</h2>
                <ol className="steps">
                    <li><h3>Ort prüfen</h3><p>Bei der Registrierung siehst du, ob JobBridge in deinem Ort verfügbar ist.</p></li>
                    <li><h3>Aufgabe auswählen</h3><p>Passen Dauer und Bezahlung für dich? Dann bewirb dich mit einer kurzen Nachricht.</p></li>
                    <li><h3>Details klären</h3><p>Besprecht vor der Zusage im Chat, wann und wo ihr euch trefft und was du mitbringen sollst.</p></li>
                </ol>
                <a className="text-link" href="/plattform" aria-label="Mehr erfahren – So funktioniert JobBridge">Mehr erfahren <ArrowRight aria-hidden="true"/></a>
            </div>
        </section>
        <FeatureSections />
    </div>;
}
