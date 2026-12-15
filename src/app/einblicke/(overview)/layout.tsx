import type { ReactNode } from "react";
import { ArrowDown, Mail } from "lucide-react";
import { InsightsNavigation } from "@/components/insights/InsightsNavigation";
import { PressContact } from "@/components/insights/PressContact";

export default function InsightsLayout({ children }: { children: ReactNode }) {
    return <div className="wrap page journal">
        <header className="journal-intro">
            <h1>Einblicke</h1>
            <a className="press-jump" href="#presse">
                <Mail size={18} aria-hidden="true" /> Pressekontakt <ArrowDown size={16} aria-hidden="true" />
            </a>
            <InsightsNavigation />
        </header>
        {children}
        <PressContact />
    </div>;
}
