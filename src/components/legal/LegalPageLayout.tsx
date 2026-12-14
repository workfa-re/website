import type { ReactNode } from "react";

export function LegalPageLayout({ title, children }: { title: string; children: ReactNode }) {
    return <article className="wrap page legal">
        <h1>{title}</h1>
        <div className="legal-text">{children}</div>
        <p className="legal-date">Stand vom <time dateTime="2026-12-14">14. Dezember 2026</time></p>
    </article>;
}

export function LegalSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
    return <section id={id} tabIndex={-1}>
        <h2>{title}</h2>
        {children}
    </section>;
}
