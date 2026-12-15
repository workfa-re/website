import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ClosingPlatformCta } from "@/components/ui/ClosingPlatformCta";
import styles from "./FeatureSections.module.css";

export function FeatureSections() {
    return (
        <>
            <section id="fuer-wen" className={`wrap ${styles.audiences}`} aria-labelledby="zusammen">
                <div className={styles.connection}>
                    <div className={styles.bridge} aria-hidden="true">
                        <Image src="/illustrations/zusammen.svg" width={180} height={120} alt="" unoptimized />
                        <span className="bridge-mark" />
                    </div>
                    <h2 id="zusammen">JobBridge bringt euch zusammen.</h2>
                </div>
                <div className={styles.seeker}>
                    <h3>Du willst <span>helfen.</span></h3>
                    <p>Du bist 14 bis 20 Jahre alt und möchtest dir in deiner Freizeit etwas dazuverdienen.</p>
                </div>
                <div className={styles.provider}>
                    <h3>Du brauchst <span>Hilfe.</span></h3>
                    <p>Ab 18 kannst du Jobs anbieten – für dich, deinen Verein oder dein Unternehmen.</p>
                </div>
            </section>

            <section id="sicherheit" className="family-band wrap" aria-labelledby="vertrauen">
                <Image src="/illustrations/bridge.svg" width={440} height={186} alt="" unoptimized />
                <div>
                    <h2 id="vertrauen">Vertrauen fängt vor dem Job an.</h2>
                    <p>Wer ist beim ersten Treffen dabei? Wie kommt dein Kind nach Hause? Sprecht darüber, bevor ihr zusagt. Unter 18 braucht dein Kind für Bewerbungen deine Zustimmung.</p>
                    <div className="family-links">
                        <Link className="glass-button" href="/eltern">Für Eltern <ArrowUpRight size={17} aria-hidden="true" /></Link>
                        <Link className="text-link" href="/sicherheit">Mehr zur Sicherheit <ArrowUpRight size={17} aria-hidden="true" /></Link>
                    </div>
                </div>
            </section>

            <ClosingPlatformCta />
        </>
    );
}
