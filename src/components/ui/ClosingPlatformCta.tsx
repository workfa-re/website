import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import styles from "./ClosingPlatformCta.module.css";

export function ClosingPlatformCta() {
    return (
        <section id="so-gehts" className={styles.closing} aria-labelledby="closing-title">
            <h2 id="closing-title">Bereit für den ersten <span>sicheren Job?</span></h2>
            <a className="glass-button glass-button-primary" href={siteConfig.appUrl}>
                Zur Plattform <ArrowRight size={20} aria-hidden="true"/>
            </a>
        </section>
    );
}
