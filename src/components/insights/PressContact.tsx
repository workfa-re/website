import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { siteConfig } from "@/config/site";
import { CopyText } from "./CopyLink";

export function PressContact({ bio }: { bio?: string }) {
    return (
        <aside className="press-contact" id="presse" tabIndex={-1} aria-labelledby="press-heading">
            <Image src="/illustrations/post.svg" alt="" width={110} height={70} unoptimized />
            <div>
                <h2 id="press-heading">Pressekontakt</h2>
                <p>Für Interviews und Fragen zu {siteConfig.name}.</p>
            </div>
            <div className="press-email">
                <a href={`mailto:${siteConfig.pressEmail}?subject=Presseanfrage`}>{siteConfig.pressEmail}</a>
                <CopyEmailButton email={siteConfig.pressEmail} />
            </div>
            {bio && <details className="press-bio">
                <summary>Kurzvita für die Presse <ChevronDown size={18} aria-hidden="true" /></summary>
                <p>{bio}</p>
                <CopyText text={bio} label="Kurzvita kopieren" />
            </details>}
        </aside>
    );
}
