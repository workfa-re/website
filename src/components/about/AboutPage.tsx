import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TeamOverviewSection } from "@/components/team/TeamOverviewSection";

export function AboutPage() {
    return <>
        <TeamOverviewSection />
        <section className="origin">
            <div>
                <h2>Wie alles in Rheinbach anfing</h2>
                <p>Wer braucht Hilfe und wer hat nach der Schule Zeit dafür? Rezan Yalcin hat mit JobBridge die Idee der Taschengeldbörse in eine App übersetzt.</p>
                <Link className="text-link" href="/einblicke/warum-jobbridge-entstanden-ist">Zur Gründungsgeschichte <ArrowRight aria-hidden="true"/></Link>
            </div>
        </section>
    </>;
}
