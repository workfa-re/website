import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function PlaceholderPage({ title }: { title: string }) {
    return <div className="wrap page">
        <h1>{title}</h1>
        <p className="lead">Über die Startseite erreichst du alle aktuellen Inhalte. Wenn du Hilfe brauchst, <Link href="/kontakt">melde dich bei uns</Link>.</p>
        <Link className="text-link" href="/">Zur Startseite <ArrowRight aria-hidden="true"/></Link>
    </div>;
}
