"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { ClosingPlatformCta } from "@/components/ui/ClosingPlatformCta";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";
import styles from "./FeatureSections.module.css";

const EASE = [0.16, 1, 0.3, 1] as const;
const entrance: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay, duration: 0.48, ease: EASE },
    }),
};
const titleEntrance: Variants = {
    hidden: { y: "105%" },
    visible: (delay: number) => ({
        y: "0%",
        transition: { delay, duration: 0.58, ease: EASE },
    }),
};

const audiences = [
    { start: "Du willst", emphasis: "helfen.", description: "Für Jugendliche und junge Erwachsene von 14 bis 20 Jahren.", href: "/plattform#job-finden", label: "Job finden" },
    { start: "Du brauchst", emphasis: "Hilfe.", description: "Für Privatpersonen ab 18, Unternehmen und Vereine.", href: "/plattform#job-anbieten", label: "Job anbieten" },
];

export function FeatureSections() {
    const reducedMotion = useReducedMotionPreference();
    const reveal = reducedMotion ? undefined : entrance;
    const revealTitle = reducedMotion ? undefined : titleEntrance;

    return (
        <div className={styles.features}>
            <section id="fuer-wen" className={styles.audienceSection} aria-label="Für wen ist JobBridge?">
                <h2 className="sr-only">Für alle, die helfen oder Hilfe suchen.</h2>
                <div className={styles.audienceComposition}>
                    {audiences.map((audience, index) => (
                        <motion.div
                            key={audience.emphasis}
                            className={`${styles.audienceSide} ${index === 1 ? styles.helpSide : ""}`}
                            initial={reducedMotion ? false : "hidden"}
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.16 }}
                        >
                            <h3 className={styles.audienceTitle}>
                                <span className={styles.lineMask}>
                                    <motion.span className={`${styles.reveal} ${styles.quiet}`} variants={revealTitle} custom={0}>{audience.start} </motion.span>
                                </span>
                                <span className={styles.lineMask}>
                                    <motion.span className={styles.reveal} variants={revealTitle} custom={0.06}>{audience.emphasis}</motion.span>
                                </span>
                            </h3>
                            <motion.p className={`${styles.audienceDescription} ${styles.reveal}`} variants={reveal} custom={0.12}>
                                {audience.description}
                            </motion.p>
                            <a className="text-link" href={audience.href}>{audience.label} <ArrowUpRight aria-hidden="true" /></a>
                        </motion.div>
                    ))}
                    <motion.div
                        className={styles.connection}
                        aria-hidden="true"
                        initial={reducedMotion ? false : "hidden"}
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.5 }}
                    >
                        <motion.span className={`${styles.bridge} ${styles.reveal}`} variants={reveal} custom={0.09}>
                            <Image src="/jobbridge-bridge-logo-white.png" alt="" width={617} height={372} sizes="60px" />
                        </motion.span>
                    </motion.div>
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
            <noscript><style>{`.${styles.reveal}{opacity:1!important;transform:none!important}`}</style></noscript>
        </div>
    );
}
