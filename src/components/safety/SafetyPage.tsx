import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import { JobChecklist } from "./JobChecklist";

export function SafetyPage() {
    return <article className="wrap page guide">
        <header className="guide-intro">
            <div>
                <h1>Sicherheit und Hilfe</h1>
                <p className="lead">Vier Fragen für den ersten Job. Haltet eure Absprachen im Chat fest, damit ihr beide nachsehen könnt.</p>
            </div>
            <Image src="/illustrations/checkliste.svg" width={390} height={248} alt="" loading="eager" unoptimized />
        </header>
        <div className="guide-columns">
            <JobChecklist />
            <aside className="note" id="hilfe" tabIndex={-1}>
                <h2>Etwas stimmt nicht?</h2>
                <p>Du fühlst dich unter Druck gesetzt oder die Aufgabe ist plötzlich eine andere? Du kannst Nein sagen. Sprich mit jemandem, dem du vertraust.</p>
                <p>Schreib uns kurz, was passiert ist. Lass Passwörter, Codes und Ausweiskopien weg.</p>
                <a className="help-mail" href={`mailto:${siteConfig.supportEmail}`}>
                    <Mail size={18} aria-hidden="true"/>{siteConfig.supportEmail}
                </a>
                <Link className="text-link" href="/kontakt">Weitere Kontakte <ArrowRight aria-hidden="true"/></Link>
            </aside>
        </div>
    </article>;
}
