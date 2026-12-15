"use client";

import { useEffect, useRef } from "react";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";
import styles from "./PortfolioNote.module.css";

export function PortfolioNote() {
    const card = useRef<HTMLElement>(null);
    const film = useRef<HTMLVideoElement>(null);
    const reducedMotion = useReducedMotionPreference();

    useEffect(() => {
        const video = film.current;
        const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
        if (!video || !card.current || reducedMotion || connection?.saveData || !("IntersectionObserver" in window)) return;

        // Only the visible part of the oversized artwork counts, so observe the card.
        let visible = false;
        const update = () => {
            if (!visible || document.hidden) video.pause();
            else if (!video.ended) video.play().catch(() => { /* Keep the poster if autoplay is blocked. */ });
        };
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.intersectionRatio >= 0.35;
            update();
        }, { threshold: 0.35 });
        observer.observe(card.current);
        document.addEventListener("visibilitychange", update);
        return () => {
            observer.disconnect();
            document.removeEventListener("visibilitychange", update);
            video.pause();
        };
    }, [reducedMotion]);

    return (
        <aside className={styles.work} ref={card} aria-label="Weitere Projekte">
            <div>
                <p>Mit rezan works entwickle ich Websites, Apps und KI-Anwendungen. Ich nehme weltweit Aufträge an.</p>
                <a href="https://work.rezan.me/" rel="me">work.rezan.me</a>
            </div>
            <video ref={film} src="/team/rezan/services-web.mp4" poster="/team/rezan/services-web-poster.webp"
                muted playsInline preload="none" aria-hidden="true" width={1080} height={1080} />
        </aside>
    );
}
