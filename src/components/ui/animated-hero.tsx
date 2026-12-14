"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Clock3, Coins, Pause, Play } from "lucide-react";
import { siteConfig } from "@/config/site";
import { CategoryArt } from "@/components/JobCategory";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";
import { categories, featuredCategories, jobs } from "@/content/jobs";
import styles from "./Hero.module.css";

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
function HeroVisual({ reducedMotion }: { reducedMotion: boolean }) {
    const sceneRef = useRef<HTMLDivElement>(null);
    const [isSceneVisible, setIsSceneVisible] = useState(true);
    const [activeIndex, setActiveIndex] = useState(0);
    const [hovering, setHovering] = useState(false);
    const [paused, setPaused] = useState(false);
    const touch = useRef<{x: number; y: number} | null>(null);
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

        let timeoutId = 0;

        const scheduleNextCard = () => {
            timeoutId = window.setTimeout(() => {
                if (document.visibilityState === "visible") {
                    setActiveIndex((current) => (current + 1) % featuredCategories.length);
                }

                scheduleNextCard();
            }, HERO_CARD_INTERVAL_MS);
        };

        scheduleNextCard();

        return () => window.clearTimeout(timeoutId);
    }, [isSceneVisible, reducedMotion, paused, hovering]);

    function select(index: number) {
        setActiveIndex((index + featuredCategories.length) % featuredCategories.length);
        setPaused(true);
    }

    return (
        <div id="beispiele" ref={sceneRef} data-hero-visual className={styles.scene} role="region" aria-label="Jobkarten"
            onKeyDown={event => {
                if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                    event.preventDefault();
                    const next = (activeIndex + (event.key === "ArrowRight" ? 1 : -1) + featuredCategories.length) % featuredCategories.length;
                    select(next);
                    event.currentTarget.querySelectorAll("button")[next]?.focus({ preventScroll: true });
                }
            }}>
            <div className={styles.stack}
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
                onTouchStart={event => {
                    const point = event.touches[0];
                    touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
                }}
                onTouchCancel={() => { touch.current = null; }}
                onTouchEnd={event => {
                    const start = touch.current;
                    touch.current = null;
                    if (!start) return;
                    const point = event.changedTouches[0];
                    const distance = start.x - point.clientX;
                    if (Math.abs(distance) > 40 && Math.abs(distance) > Math.abs(start.y - point.clientY) * 1.5) {
                        select(activeIndex + (distance > 0 ? 1 : -1));
                    }
                }}>
                {featuredCategories.map((id, index) => {
                    const order = (index - activeIndex + slots.length) % slots.length;
                    const job = jobs[id];
                    const slot = slots[order];
                    return <motion.div key={id} data-hero-card data-focused={order === 0}
                        className={styles.card} aria-hidden={order !== 0}
                        initial={false} animate={slot}
                        transition={reducedMotion ? {duration:0} : CARD_STAGE_TRANSITION}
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
            <div className={styles.controls} role="group" aria-label="Kartenwechsel">
                {featuredCategories.map((id,index) =>
                    <button key={id} type="button" aria-label={`Jobkarte ${index+1} anzeigen, ${jobs[id].title}`}
                        aria-current={index === activeIndex} onClick={() => select(index)}><span /></button>)}
                {!reducedMotion && <button type="button" className={styles.pause}
                    aria-label={paused ? "Kartenwechsel starten" : "Kartenwechsel pausieren"}
                    onClick={() => setPaused(value => !value)}>
                    {paused ? <Play aria-hidden="true"/> : <Pause aria-hidden="true"/>}
                </button>}
            </div>
        </div>
    );
}

export function Hero() {
    const reducedMotion = useReducedMotionPreference();
    // Hintergrundfoto von Francesco Esposito, https://unsplash.com/photos/FGGONj4lPmQ
    return <section className={styles.hero} aria-labelledby="jobbridge-heading">
        <Image src="/photos/weinberg.jpg" alt="" fill sizes="100vw" className={styles.sky} preload />
        <div className={styles.stage}>
            <div className={styles.intro} data-hero-intro>
                <h1 id="jobbridge-heading">{HEADLINE_PRIMARY_LINE}<br/><span>{HEADLINE_SECOND_LINE}</span></h1>
                <p>Du bist 14 bis 20 Jahre alt? Mit JobBridge findest du kleine Jobs in deiner Nachbarschaft und verdienst dein eigenes Geld.</p>
                <a className="glass-button glass-button-primary" href={siteConfig.appUrl}>Zur Plattform <ArrowRight size={20} strokeWidth={2} aria-hidden="true" /></a>
            </div>
            <HeroVisual reducedMotion={reducedMotion} />
        </div>
    </section>;
}
