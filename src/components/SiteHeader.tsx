"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { SiteMenuButton, sectionState } from "./SiteMenu";
import { mainNavItems } from "@/config/site";

export function Wordmark({ plain = false }: { plain?: boolean }) {
    return <Link href="/" prefetch={false} className="wordmark brand-link" aria-label="JobBridge Startseite">
        {plain ? <span className="bridge-mark" aria-hidden="true" /> :
            <span className="glass-control" aria-hidden="true"><span className="bridge-mark" /></span>}
        JobBridge
    </Link>;
}

export function SiteHeader() {
    const current = usePathname();
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        function update() { setScrolled(window.scrollY > 24); }
        update();
        window.addEventListener("scroll", update, { passive: true });
        return () => window.removeEventListener("scroll", update);
    }, []);

    return <header className={`site-head${current === "/" ? " home-head" : ""}${scrolled ? " scrolled" : ""}`}>
        <div className="head-inner">
            <Wordmark plain={current !== "/"} />
            <nav className="desktop-nav" aria-label="Hauptnavigation">
                {mainNavItems.map(({ label, href }) =>
                    <Link key={href} href={href} aria-current={sectionState(current, href)}>{label}</Link>)}
            </nav>
            <SiteMenuButton />
            <noscript><details className="no-script">
                <summary>Menü</summary>
                <nav>{mainNavItems.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
            </details></noscript>
        </div>
    </header>;
}
