import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LegalPageLayout, LegalSection } from "@/components/legal/LegalPageLayout";
import { siteConfig } from "@/config/site";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("/impressum", "Impressum",
    "Anbieter, redaktionelle Verantwortung und Kontakt für die Website jobbridge.app.");

export default function ImpressumPage() {
    return <LegalPageLayout title="Impressum">
        <Breadcrumbs trail={[{ name: "Impressum", path: "/impressum" }]} />
        <LegalSection id="anbieter" title="Anbieter und redaktionell verantwortlich">
            <address>
                Rezan Aaron Yalcin<br/>
                JobBridge<br/>
                Am Neuen Wasserwerk 3<br/>
                53359 Rheinbach, Deutschland
            </address>
            <p id="kontakt"><a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a></p>
            <p id="redaktionelle-verantwortung" className="legal-source">Angaben nach § 5 DDG und § 18 Abs. 2 MStV für jobbridge.app.</p>
        </LegalSection>
        <LegalSection id="abgrenzung-zur-plattform" title="Plattform">
            <p>Für die Web-App gilt das <a href={`${siteConfig.appUrl}/legal/impressum`}>Impressum von my.jobbridge.app</a>.</p>
        </LegalSection>
        <LegalSection id="streitbeilegung" title="Streitbeilegung">
            <p>Wir sind weder verpflichtet noch bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
        </LegalSection>
    </LegalPageLayout>;
}
