"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const views = [
    { href: "/einblicke", label: "Aktuell" },
    { href: "/einblicke/alle", label: "Alle Beiträge" },
    { href: "/einblicke/ueber-uns", label: "Über uns" },
] as const;

export function InsightsNavigation() {
    const pathname = usePathname();
    return <nav className="journal-nav" aria-label="Einblicke entdecken">
        {views.map(({href,label}) =>
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}
    </nav>;
}
