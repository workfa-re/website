"use client";

import { memo, useEffect, useRef, useState } from "react";
import localFont from "next/font/local";
import { HeroPhotos } from "./hero/HeroPhotos";
import { motion } from "framer-motion";
import { ArrowRight, Clock3, Coins, Pause, Play } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CategoryArt } from "@/components/JobCategory";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";
import { categories, featuredCategories, jobs } from "@/content/jobs";
import styles from "./Hero.module.css";

const inter = localFont({
    src: "./hero/Inter-Latin.woff2",
    weight: "100 900",
    display: "swap",
});

const HEADLINE_PRIMARY_LINE = "Dein erster Job.";
const HEADLINE_SECOND_LINE = "Aber sicher.";
const HERO_CARD_INTERVAL_MS = 7600;
const CARD_STAGE_TRANSITION = {
    type: "spring",
    stiffness: 132,
    damping: 27,
    mass: 0.82,
} as const;

// The original three-card scene, with smaller offsets so the lettering stays crisp.
const slots = [
    { x: "0%", y: "0%", rotate: -1.6, scale: 1, opacity: 1 },
    { x: "7%", y: "-10%", rotate: 5.3, scale: 0.943, opacity: 0.67 },
    { x: "-4.5%", y: "11%", rotate: -7.5, scale: 0.907, opacity: 0.55 },
];

const Intro = memo(function Intro() {
    return (
        <div className={styles.intro} data-hero-intro>
            <h1 id="jobbridge-heading">{HEADLINE_PRIMARY_LINE}<br/><span>{HEADLINE_SECOND_LINE}</span></h1>
            <p>Du bist 14 bis 20 Jahre alt? Mit JobBridge findest du kleine Jobs in deiner Nähe und verdienst dein eigenes Geld.</p>
            <a className="glass-button glass-button-primary" href={siteConfig.appUrl}>Zur Plattform <ArrowRight size={20} strokeWidth={2} aria-hidden="true" /></a>
        </div>
    );
});

function JobCards({ activeIndex, reducedMotion }: { activeIndex: number; reducedMotion: boolean }) {
    return (
        <div className={styles.stack}>
            {featuredCategories.map((id, index) => {
                const order = (index - activeIndex + slots.length) % slots.length;
                const job = jobs[id];
                const slot = slots[order];
                return <motion.div key={id} data-hero-card data-focused={order === 0}
                    className={styles.card} aria-hidden={order !== 0}
                    initial={false} animate={slot}
                    transition={reducedMotion ? { duration: 0 } : CARD_STAGE_TRANSITION}
                    style={{ zIndex: slots.length - order }}>
                    <div className={styles.face}>
                        <div className={styles.top}>
                            <div>
                                <span className={styles.category}>{categories[id]}</span>
                                <h2>{job.title}</h2>
                            </div>
                            <CategoryArt category={id} />
                        </div>
                        <p>{job.description}</p>
                        <div className={styles.facts}>
                            <span><Coins aria-hidden="true"/>{job.hourly} € / Std.</span>
                            <span><Clock3 aria-hidden="true"/>{job.minutes} Min.</span>
                        </div>
                    </div>
                </motion.div>;
            })}
        </div>
    );
}

export function Hero() {
    const reducedMotion = useReducedMotionPreference();
    const sceneRef = useRef<HTMLDivElement>(null);
    const [isSceneVisible, setIsSceneVisible] = useState(true);
    const [activeIndex, setActiveIndex] = useState(0);
    const [hovering, setHovering] = useState(false);
    const [paused, setPaused] = useState(false);
    const drag = useRef<{ id: number; x: number; y: number } | null>(null);

    useEffect(() => {
        const scene = sceneRef.current;
        if (!scene || !("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsSceneVisible(entry.isIntersecting);
            },
            {
                rootMargin: "120px 0px",
                threshold: 0.18,
            }
        );

        observer.observe(scene);

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (paused || hovering || reducedMotion || !isSceneVisible) return;

        const timer = window.setInterval(() => {
            if (!drag.current && document.visibilityState === "visible") {
                setActiveIndex(current => (current + 1) % featuredCategories.length);
            }
        }, HERO_CARD_INTERVAL_MS);
        return () => window.clearInterval(timer);
    }, [isSceneVisible, reducedMotion, paused, hovering]);

    function select(index: number) {
        const next = (index + featuredCategories.length) % featuredCategories.length;
        setActiveIndex(next);
        setPaused(true);
        return next;
    }

    return (
        <section className={`${styles.hero} ${inter.className}`} aria-labelledby="jobbridge-heading"
            onPointerDown={event => {
                if (!event.isPrimary) {
                    drag.current = null;
                    return;
                }
                const target = event.target;
                if (event.button !== 0 || !(target instanceof Element) || target.closest("a, button")) return;
                if (event.pointerType === "mouse" && !sceneRef.current?.contains(target)) return;
                drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
                event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerUp={event => {
                const start = drag.current;
                if (!start || start.id !== event.pointerId) return;
                drag.current = null;
                const distance = start.x - event.clientX;
                if (Math.abs(distance) > Math.max(40, Math.abs(start.y - event.clientY) * 1.5)) {
                    select(activeIndex + (distance > 0 ? 1 : -1));
                }
            }}
            onLostPointerCapture={event => {
                if (event.pointerId === drag.current?.id) drag.current = null;
            }}>
            <div className={styles.stage}>
                <HeroPhotos active={featuredCategories[activeIndex]} />
                <Intro />
                <div id="beispiele" ref={sceneRef} data-hero-visual className={styles.scene}
                    role="region" aria-label="Jobkarten"
                    onKeyDown={event => {
                        if (event.altKey || event.ctrlKey || event.metaKey) return;
                        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                        event.preventDefault();
                        const next = select(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
                        event.currentTarget.querySelectorAll("button")[next]?.focus({ preventScroll: true });
                    }}>
                    <div onPointerEnter={event => { if (event.pointerType === "mouse") setHovering(true); }}
                        onPointerLeave={() => setHovering(false)}
                        aria-live={paused || reducedMotion ? "polite" : "off"} aria-atomic="true">
                        <JobCards activeIndex={activeIndex} reducedMotion={reducedMotion} />
                    </div>
                    <div className={styles.controls} role="group" aria-label="Kartenwechsel">
                        {featuredCategories.map((id, index) =>
                            <button key={id} type="button" aria-label={`Jobkarte ${index + 1} anzeigen, ${jobs[id].title}`}
                                aria-current={index === activeIndex} onClick={() => select(index)}><span /></button>)}
                        {!reducedMotion && <button type="button" className={styles.pause}
                            aria-label={paused ? "Kartenwechsel starten" : "Kartenwechsel pausieren"}
                            onClick={() => setPaused(value => !value)}>
                            {paused ? <Play aria-hidden="true"/> : <Pause aria-hidden="true"/>}
                        </button>}
                    </div>
                </div>
            </div>
        </section>
    );
}
