"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useReducedMotionPreference } from "@/lib/useReducedMotionPreference";

const sections = [
    ".walkthrough > div", "#fuer-wen", ".family-band", "#so-gehts", ".roles > section",
    ".catalog > h2", ".job-category", ".guide-text > section", ".job-check li",
    ".note", ".contact-grid section", ".chat-line", ".story-card", ".story-photo",
    ".people > li", ".origin", ".award", ".written", ".legal-text section",
].join(",");

export function PageMotion() {
    const path = usePathname();
    const reduced = useReducedMotionPreference();

    useEffect(() => {
        if (reduced || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        // Keep touch scrolling native. Only smooth the short tail of wheel input.
        const scroll = new Lenis({
            autoRaf: true,
            lerp: 0.26,
            smoothWheel: true,
            syncTouch: false,
            stopInertiaOnNavigate: true,
            prevent: node => node.matches("dialog, textarea, select, [contenteditable=true]"),
        });
        function interrupt() {
            if (scroll.isScrolling !== "smooth") return;
            scroll.stop();
            scroll.start();
        }
        // Keep a previous glide from displacing keyboard focus or an anchor.
        window.addEventListener("keydown", interrupt, true);
        window.addEventListener("click", interrupt, true);
        window.addEventListener("popstate", interrupt);
        return () => {
            window.removeEventListener("keydown", interrupt, true);
            window.removeEventListener("click", interrupt, true);
            window.removeEventListener("popstate", interrupt);
            scroll.destroy();
        };
    }, [reduced, path]);

    useEffect(() => {
        if (reduced || !("IntersectionObserver" in window)) return;
        // Only animate content that enters from below. No initially hidden content.
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                observer.unobserve(entry.target);
                if (entry.boundingClientRect.top < window.innerHeight * .42 ||
                    entry.target.matches(":focus-within, :target")) continue;
                entry.target.setAttribute("data-entered", "");
            }
        }, { threshold: 0, rootMargin: "0px 0px -24px" });
        const items = document.querySelectorAll<HTMLElement>(sections);
        items.forEach(item => {
            if (item.getBoundingClientRect().top >= window.innerHeight) observer.observe(item);
        });
        return () => {
            observer.disconnect();
            items.forEach(item => item.removeAttribute("data-entered"));
        };
    }, [path, reduced]);

    return null;
}
