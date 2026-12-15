import { brandLogo, socialPreview } from "@/config/brand";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";
import { getTeamMember } from "@/content/team";
import { serializeJsonLd } from "@/lib/json-ld";
import { PageMotion } from "@/components/PageMotion";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./navigation.css";
import "./platform.css";
import "./journal.css";
import "./team.css";
import "./guides.css";
import "./legal.css";

const SITE_URL = siteConfig.url;
const fontSans = localFont({
    src: "./fonts/Geist-Latin.woff2",
    weight: "100 900",
    display: "swap",
    variable: "--font-sans",
});

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#f8fafc",
    colorScheme: "light",
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: `${siteConfig.name} – ${siteConfig.defaultTitle}`,
        template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.defaultDescription,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    formatDetection: {
        telephone: false,
        email: false,
    },
    robots: {
        googleBot: {
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    icons: {
        icon: [
            { url: "/brand/jobbridge-icon-192.png", sizes: "192x192", type: "image/png" },
            { url: "/brand/jobbridge-favicon-32.png", sizes: "32x32", type: "image/png" },
        ],
        apple: "/brand/jobbridge-apple-touch-icon.png",
    },
};

const founder = getTeamMember("rezan");
const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: siteConfig.name,
    url: SITE_URL,
    logo: {
        "@type": "ImageObject",
        url: new URL(brandLogo.url, SITE_URL).href,
        width: brandLogo.width,
        height: brandLogo.height,
    },
    ...(founder && !founder.profilePending ? {
        founder: { "@type": "Person", "@id": `${SITE_URL}${founder.profilePath}#person`, name: founder.name },
    } : {}),
    image: new URL(socialPreview.url, SITE_URL).href,
    description: siteConfig.defaultDescription,
    email: siteConfig.contactEmail,
    areaServed: {
        "@type": "Country",
        name: "Deutschland",
    },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="de" className={fontSans.variable}>
            <head>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd) }} />
            </head>
            <body>
                <a className="skip" href="#inhalt">Zum Inhalt</a>
                <PageMotion />
                <SiteHeader />
                <main tabIndex={-1} id="inhalt">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
