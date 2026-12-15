import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LegalPageLayout, LegalSection } from "@/components/legal/LegalPageLayout";
import { siteConfig } from "@/config/site";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("/datenschutz", "Datenschutz",
    "Wie JobBridge beim Besuch dieser Website und bei Kontaktanfragen mit Ihren Daten umgeht und welche Rechte Sie haben.");

export default function DatenschutzPage() {
    return <LegalPageLayout title="Datenschutz">
        <Breadcrumbs trail={[{ name: "Datenschutz", path: "/datenschutz" }]} />
        <p id="geltungsbereich">Diese Hinweise gelten für jobbridge.app. Für Ihr Konto und Ihre Jobs gelten die <a href={`${siteConfig.appUrl}/legal/datenschutz`}>Datenschutzhinweise der Web-App</a>.</p>
        <LegalSection id="verantwortlicher" title="Wer ist verantwortlich?">
            <address>
                Rezan Aaron Yalcin, JobBridge<br/>
                Am Neuen Wasserwerk 3, 53359 Rheinbach, Deutschland<br/>
                <a href={`mailto:${siteConfig.founderEmail}`}>{siteConfig.founderEmail}</a>
            </address>
            <p>Für diese Website ist kein eigener Datenschutzbeauftragter benannt. Bei Fragen erreichen Sie uns unter <a href={`mailto:${siteConfig.privacyEmail}`}>{siteConfig.privacyEmail}</a>.</p>
        </LegalSection>
        <LegalSection id="seitenaufruf-und-betrieb" title="Welche Daten fallen beim Besuch an?">
            <p>Unser Hoster Hetzner Online GmbH (Industriestr. 25, 91710 Gunzenhausen) verarbeitet technische Daten. Dazu können die IP-Adresse, der Zeitpunkt, die aufgerufene Seite, die verweisende Website, Browser, Gerät, Datenmenge und Fehlermeldungen gehören.</p>
            <p>Wir brauchen diese Angaben, um die Website auszuliefern, Fehler zu finden und Angriffe abzuwehren. Das ist unser berechtigtes Interesse nach Art. 6 Abs. 1 lit. f DSGVO. In der Regel werden die Protokolle nach sieben Tagen gelöscht. Bei einem Sicherheitsvorfall kann die Aufklärung länger dauern.</p>
            <p id="cookies-tracking-und-externe-links">Wir nutzen keine Tracking-Cookies und keine Analyse- oder Marketing-Skripte. Wenn Sie einem externen Link folgen, gelten die Datenschutzhinweise der jeweiligen Website.</p>
        </LegalSection>
        <LegalSection id="kontakt-und-chat" title="Was passiert bei einer Anfrage?">
            <p>Wenn Sie uns schreiben, verarbeiten wir Ihre E-Mail-Adresse, Ihre Nachricht und die Übermittlungsdaten, um Ihre Anfrage zu beantworten. Für E-Mails nutzen wir Microsoft 365 mit Exchange Online.</p>
            {siteConfig.supportChatAvailable && <p>Erst mit einem Klick auf „Chat öffnen“ laden wir den Chatdienst von Microsoft Teams. Dabei können Daten an Microsoft Ireland Operations Limited übermittelt werden.</p>}
            <p>Unser berechtigtes Interesse ist die Beantwortung Ihrer Anfrage (Art. 6 Abs. 1 lit. f DSGVO). Geht es um die Vorbereitung eines Vertrags, gilt auch Art. 6 Abs. 1 lit. b DSGVO.</p>
            <p>Spätestens sechs Monate nach Abschluss der Bearbeitung löschen wir Ihre Anfrage, sofern keine gesetzlichen Aufbewahrungspflichten oder berechtigten Nachweisinteressen entgegenstehen.</p>
        </LegalSection>
        <LegalSection id="empfanger-und-ubermittlungen" title="Wer erhält Daten?">
            <p>Für den Betrieb der Website und die Kommunikation können unsere Dienstleister Hetzner und Microsoft Daten erhalten. Bei einer Verarbeitung außerhalb der EU oder des Europäischen Wirtschaftsraums stützen wir uns auf geeignete Garantien wie EU-Standardvertragsklauseln oder auf einen Angemessenheitsbeschluss.</p>
        </LegalSection>
        <LegalSection id="ihre-rechte" title="Welche Rechte haben Sie?">
            <p>Sie können Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragung nach den Vorgaben der DSGVO verlangen. Sie können der Verarbeitung auch widersprechen.</p>
            <p>Schreiben Sie uns dafür an <a href={`mailto:${siteConfig.privacyEmail}`}>{siteConfig.privacyEmail}</a>. Außerdem können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren, etwa bei der <a href="https://www.ldi.nrw.de/">Landesbeauftragten für Datenschutz und Informationsfreiheit Nordrhein-Westfalen</a>.</p>
        </LegalSection>
    </LegalPageLayout>;
}
