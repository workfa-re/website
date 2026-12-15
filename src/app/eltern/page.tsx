import { Breadcrumbs } from "@/components/Breadcrumbs";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("/eltern", "Zustimmung der Eltern",
    "Dein Kind möchte sich mit 14 bis 17 Jahren auf einen Taschengeldjob bewerben? So gibst du deine Zustimmung und bereitest mit ihm das erste Treffen vor.");

export default function Parents() {
    return <article className="wrap page guide">
        <Breadcrumbs trail={[{ name: "Für Eltern", path: "/eltern" }]} />
        <header className="guide-intro">
            <div>
                <h1>Was gebe ich als Elternteil frei?</h1>
                <p className="lead">Ist dein Kind 14 bis 17 Jahre alt, braucht es deine Zustimmung, bevor es sich zum ersten Mal bewirbt.</p>
            </div>
            <Image className="family-bridge" src="/illustrations/bridge.svg" width={440} height={186} alt="" loading="eager" unoptimized />
        </header>
        <div className="guide-text family-guide">
            <section>
                <h2>Was darf mein Kind danach?</h2>
                <p>Dein Kind kann sich auf Jobs bewerben und mit Anbietern schreiben. Du gibst keine Zahlungen frei und erhältst keinen vollständigen Einblick in private Chats. Ab 18 ist die Verbindung freiwillig.</p>
            </section>
            <section>
                <h2>Wie bestätige ich die Einladung?</h2>
                <p>Öffne den persönlichen Link und prüfe den Namen deines Kindes. Lies die Erklärung in der App. Wenn du die Einladung nicht zuordnen kannst, frag erst bei deinem Kind nach.</p>
            </section>
            <section>
                <h2>Was besprechen wir vor dem ersten Job?</h2>
                <p>Geht die Aufgabe und die Bezahlung zusammen durch. Klärt, wer vor Ort ist, wie dein Kind nach Hause kommt und wann ihr euch meldet.</p>
            </section>
            <Link className="glass-button glass-button-primary" href="/sicherheit#hilfe">Hilfe und Kontakt <ArrowRight size={19} aria-hidden="true"/></Link>
        </div>
    </article>;
}
