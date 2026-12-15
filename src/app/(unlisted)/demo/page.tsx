import type { Metadata } from "next";
import Link from "next/link";
import { WebsiteThemeProvider } from "@/components/providers/WebsiteThemeProvider";
import { LivePlatformDemo } from "@/components/demo/LivePlatformDemo";
import { platformDemoEnabled } from "@/config/platform-demo";

export const metadata: Metadata = {
    title: "Plattform-Vorschau",
    description: "JobBridge mit Beispieldaten kennenlernen.",
    alternates: { canonical: "/demo" },
    robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function DemoPage() {
    return <div className="wrap page">
        <h1>Plattform-Vorschau</h1>
        {platformDemoEnabled
            ? <WebsiteThemeProvider initialTheme="light"><LivePlatformDemo /></WebsiteThemeProvider>
            : <p className="lead">Die Demo ist in Vorbereitung. <Link href="/plattform">So funktioniert JobBridge</Link></p>}
    </div>;
}
