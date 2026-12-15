import Image from "next/image";
import { ChevronDown, CircleX, Info } from "lucide-react";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { siteConfig } from "@/config/site";
import { CopyText } from "./CopyLink";

export function PressContact({ bio, illustration = "/illustrations/post.svg" }: { bio?: string; illustration?: string }) {
    return (
        <aside className="press-contact" id="presse" tabIndex={-1} aria-labelledby="press-heading">
            <Image src={illustration} alt="" width={110} height={70} unoptimized />
            <div>
                <h2 id="press-heading">Pressekontakt</h2>
                <p>Für Interviews und Fragen zu {siteConfig.name}.</p>
            </div>
            <div className="press-email">
                <a href={`mailto:${siteConfig.pressEmail}?subject=Presseanfrage`}>{siteConfig.pressEmail}</a>
                <CopyEmailButton email={siteConfig.pressEmail} />
            </div>
            {bio && <details className="press-bio">
                <summary aria-label="Kurzvita für die Presse" title="Kurzvita für die Presse">
                    <span>Kurzvita für die Presse</span>
                    <ChevronDown className="bio-chevron" size={18} aria-hidden="true" />
                    <Info className="bio-info" size={21} aria-hidden="true" />
                    <CircleX className="bio-close" size={21} aria-hidden="true" />
                </summary>
                <p>{bio}</p>
                <CopyText text={bio} label="Kurzvita kopieren" />
            </details>}
        </aside>
    );
}
