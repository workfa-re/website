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
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    openGraph: {
        type: "website",
        locale: "de_DE",
        siteName: siteConfig.name,
        title: `${siteConfig.name} – ${siteConfig.defaultTitle}`,
        description: siteConfig.defaultDescription,
        url: SITE_URL,
        images: [
            {
                ...socialPreview,
                type: "image/png",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: `${siteConfig.name} – ${siteConfig.defaultTitle}`,
        description: siteConfig.defaultDescription,
        images: [socialPreview.url],
    },
    alternates: {
        canonical: "/",
    },
    icons: {
        icon: "/brand/jobbridge-favicon-32.png",
        apple: "/brand/jobbridge-apple-touch-icon.png",
    },
};

const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: siteConfig.name,
    alternateName: [`${siteConfig.name} Taschengeldbörse`, "Digitale Taschengeldbörse"],
    url: SITE_URL,
    description: siteConfig.defaultDescription,
    inLanguage: "de-DE",
    publisher: {
        "@id": `${SITE_URL}/#organization`,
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
    knowsAbout: [
        "Taschengeldjobs",
        "Jugendschutz",
        "Sichere Jobvermittlung für Jugendliche",
        "Digitale Taschengeldbörse",
        "Taschengeldbörse",
    ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="de" className={fontSans.variable}>
            <head>
                {[websiteJsonLd, organizationJsonLd].map(data => (
                    <script key={data["@id"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
                ))}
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
