import { Breadcrumbs } from "@/components/Breadcrumbs";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { appLinks } from "@/config/site";
import { categories, type Category } from "@/content/jobs";
import { JobCategory } from "@/components/JobCategory";
import { pageMeta } from "@/lib/page-meta";

export const metadata = pageMeta("/plattform", "So funktioniert JobBridge",
    "Gassigehen, Nachhilfe oder Gartenarbeit? So findest du einen Taschengeldjob oder bietest einen an. Zeit, Treffpunkt und Bezahlung klärt ihr im Chat.");

export default function PlattformPage() {
    return <div className="wrap page platform">
        <Breadcrumbs trail={[{ name: "So funktioniert JobBridge", path: "/plattform" }]} />
        <h1 id="start">So funktioniert JobBridge</h1>
        <div className="roles">
            <section id="job-finden" tabIndex={-1} aria-labelledby="job-suchen">
                <Image src="/illustrations/jobsuche.svg" width={170} height={130} alt="" unoptimized />
                <h2 id="job-suchen">Ich suche einen Job</h2>
                <p>Mit 14 bis 20 Jahren kannst du dich mit einer kurzen Nachricht bewerben. Unter 18 brauchst du dafür die <Link href="/eltern">Zustimmung deiner Eltern</Link>.</p>
                <a className="glass-button" href={appLinks.jobs}>Zur Jobsuche <ArrowUpRight size={18} aria-hidden="true"/></a>
            </section>
            <section id="job-anbieten" tabIndex={-1} aria-labelledby="job-angebot">
                <Image src="/illustrations/jobangebot.svg" width={170} height={130} alt="" unoptimized />
                <h2 id="job-angebot">Ich biete einen Job an</h2>
                <p>Ab 18 kannst du privat, für einen Verein oder ein Unternehmen einen Job anbieten. Beschreibe, wobei du Hilfe brauchst, wie lange es dauert und was du bezahlst.</p>
                <a className="glass-button" href={appLinks.offer}>Job einstellen <ArrowUpRight size={18} aria-hidden="true"/></a>
            </section>
            <section aria-labelledby="absprache">
                <Image src="/illustrations/absprache.svg" width={170} height={130} alt="" unoptimized />
                <h2 id="absprache">Ihr entscheidet gemeinsam</h2>
                <p>Mit der Bewerbung ist der Job erst einmal reserviert. Im Chat klärt ihr offene Fragen und vereinbart einen Termin, wenn es für euch beide passt.</p>
            </section>
        </div>
        <section className="catalog" id="kategorien" aria-labelledby="aufgaben">
            <span id="beispiele" aria-hidden="true" className="old-target" />
            <h2 id="aufgaben">Was könntest du übernehmen?</h2>
            <p className="lead">In diesen neun Kategorien findest du Jobs in deiner Nähe.</p>
            <ul className="category-list">
                {(Object.keys(categories) as Category[]).map(id => <JobCategory key={id} category={id} />)}
            </ul>
        </section>
    </div>;
}
