import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { appLinks, footerLinks } from "@/config/site";
import { Wordmark } from "./SiteHeader";

export function Footer() {
    return <footer className="site-foot">
        <div className="wrap">
            <div className="foot-top">
                <div>
                    <Wordmark />
                    <p>Taschengeldjobs in deiner Nähe.</p>
                </div>
                <nav aria-label="Team und Kontakt">
                    {footerLinks.slice(0, 3).map(({href,label}) => href.includes("#")
                        ? <a key={href} href={href}>{label}</a>
                        : <Link key={href} href={href}>{label}</Link>)}
                </nav>
                <nav aria-label="Mein Konto">
                    <a href={appLinks.signIn}>Anmelden <ArrowUpRight aria-hidden="true" size={16}/></a>
                    <a href={appLinks.costs}>Mitgliedschaft und Kosten <ArrowUpRight aria-hidden="true" size={16}/></a>
                </nav>
            </div>
            <div className="foot-end">
                <span>© {new Date().getFullYear()} JobBridge</span>
                <nav aria-label="Rechtliches">{footerLinks.slice(3).map(({href,label}) =>
                    <Link key={href} href={href}>{label}</Link>)}</nav>
            </div>
        </div>
    </footer>;
}
