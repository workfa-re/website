import type { ReactNode } from "react";
import { InsightsNavigation } from "@/components/insights/InsightsNavigation";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { siteConfig } from "@/config/site";

export default function InsightsLayout({ children }: { children: ReactNode }) {
    return <div className="wrap page journal">
        <header className="journal-intro">
            <h1>Einblicke</h1>
            <div className="press-contact" id="presse" tabIndex={-1}>
                <div>
                    <span>Pressekontakt</span>
                    <a href={`mailto:${siteConfig.pressEmail}?subject=Presseanfrage`}>{siteConfig.pressEmail}</a>
                </div>
                <CopyEmailButton email={siteConfig.pressEmail}/>
            </div>
            <InsightsNavigation />
        </header>
        {children}
    </div>;
}
