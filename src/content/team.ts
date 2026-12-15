import { siteConfig } from "@/config/site";

export type TeamMember = {
    slug: string;
    name: string;
    displayName: string;
    shortName: string;
    role: string;
    profileRole?: string;
    description: string;
    profileIntro: string;
    pressBio?: string;
    milestones?: {
        title: string;
        summary: string;
        category: string;
        projectUrl: string;
        steps: {
            title: string;
            description: string;
            illustration: string;
        }[];
    };
    location: string;
    profilePath: string;
    shortCode?: string;
    profilePending?: boolean;
    profileImage?: {
        src: string;
        alt: string;
        position?: string;
    };
    focus: string[];
    contactLinks: {
        kind: "direct-email" | "team-email" | "instagram" | "phone" | "website" | "external-profile";
        label: string;
        value: string;
        description: string;
        href: string;
    }[];
    profileLinks: {
        label: string;
        value: string;
        description: string;
        href?: string;
    }[];
    knowsAbout: string[];
    sameAs?: string[];
};

export const teamMembers = [
    {
        slug: "rezan",
        name: "Rezan Yalcin",
        displayName: "Rezan Yalcin",
        shortName: "Rezan",
        role: "Gründer von JobBridge",
        profileRole: "Unternehmer und Gründer von JobBridge",
        description:
            "Rezan Yalcin ist Unternehmer und Softwareentwickler aus Rheinbach. Für JobBridge erhielt er bei Jugend forscht 2026 den 4. Preis im Fachgebiet Arbeitswelt.",
        profileIntro:
            "Als Rezan in Rheinbach einen Taschengeldjob suchte, wollte er auf einen Blick sehen, wer in seiner Nähe Hilfe brauchte. Also programmierte er JobBridge, eine digitale Taschengeldbörse.",
        pressBio:
            "Rezan Yalcin ist Unternehmer, Softwareentwickler und Gründer von JobBridge. Unter dem Namen rezan works entwickelt er Apps und KI-Anwendungen. Er erforscht unter anderem, wie Betreiber digitaler Plattformen Missbrauch möglichst zuverlässig erkennen und ihm vorbeugen können. Dazu untersucht er, wie sich mit künstlicher Intelligenz gefälschte Profile frühzeitig identifizieren lassen. Mit JobBridge, seiner digitalen Taschengeldbörse für Jugendliche, erreichte er 2026 das Bundesfinale von Jugend forscht. Nach Siegen in Leverkusen und beim NRW-Landeswettbewerb gewann er dort den 4. Preis im Fachgebiet Arbeitswelt. In der WDR-Lokalzeit aus Bonn stellte er JobBridge im Studiogespräch vor.",
        milestones: {
            title: "Jugend forscht 2026",
            summary: "Mit JobBridge erhielt Rezan beim Bundeswettbewerb den 4. Preis im Fachgebiet Arbeitswelt.",
            category: "Arbeitswelt",
            projectUrl: siteConfig.projectUrl,
            steps: [
                {
                    title: "Regionalsieg",
                    description: "In Leverkusen gewann Rezan bei „Jugend forscht junior“ und erhielt den Sonderpreis „Mit Sicherheit die Zukunft gestalten“.",
                    illustration: "/team/rezan/notiz.svg",
                },
                {
                    title: "Landessieg in NRW",
                    description: "In Bochum trat Rezan eine Altersklasse höher an und gewann erneut den ersten Preis.",
                    illustration: "/team/rezan/kompass.svg",
                },
                {
                    title: "4. Preis im Bundesfinale",
                    description: "In Herzogenaurach zeichnete die Bundesjury Rezan für JobBridge aus. Als Preisträger erhielt er eine Einladung ins Bundeskanzleramt.",
                    illustration: "/team/rezan/medaille.svg",
                },
            ],
        },
        location: "Rheinbach, Deutschland",
        profilePath: "/team/rezan-yalcin",
        shortCode: "rezan",
        profileImage: {
            src: "/team/rezan-yalcin-portrait.jpeg",
            alt: "Porträt von Rezan Yalcin.",
            position: "center 35%",
        },
        focus: [
            "Produktentwicklung und Nutzerführung",
            "Jugendschutz, Sicherheit und klare Freigaben",
            "Lokale Taschengeldjobs für Jugendliche und Auftraggeber",
        ],
        contactLinks: [
            {
                kind: "direct-email",
                label: "Direkt",
                value: siteConfig.founderEmail,
                description: "Persönlicher Kontakt zu Rezan.",
                href: `mailto:${siteConfig.founderEmail}`,
            },
            {
                kind: "team-email",
                label: "JobBridge Team",
                value: siteConfig.contactEmail,
                description: "Für Medien, Kooperationen und organisatorische Rückfragen.",
                href: `mailto:${siteConfig.contactEmail}`,
            },
            {
                kind: "instagram",
                label: "Instagram",
                value: "@rezanycn",
                description: "Öffentliche Updates und kurze Einblicke.",
                href: "https://www.instagram.com/rezanycn/",
            },
            {
                kind: "external-profile",
                label: "Jugend forscht",
                value: "Offizielles Profil",
                description: "Projekteintrag zu JobBridge beim Bundeswettbewerb 2026.",
                href: siteConfig.projectUrl,
            },
        ],
        profileLinks: [
            {
                label: "Einblicke",
                value: "Beiträge und Medienberichte",
                description: "Gesammelte Berichte, eigene Texte und Updates rund um JobBridge.",
                href: "/einblicke/alle",
            },
            {
                label: "Jugend forscht",
                value: "4. Preis Arbeitswelt",
                description: "Offizieller Projekteintrag zu JobBridge beim Bundeswettbewerb 2026.",
                href: siteConfig.projectUrl,
            },
            {
                label: "WDR",
                value: "Studiogespräch und Beitrag",
                description: "Öffentliche Berichterstattung über Rezan Yalcin und JobBridge.",
                href: "https://www1.wdr.de/mediathek/video/sendungen/lokalzeit-bonn/studiogespraech-rezan-yalin-app-entwickler-100.html",
            },
            {
                label: "Kontakt",
                value: siteConfig.contactEmail,
                description: "Für Medien, Kooperationen und offizielle Rückfragen zu JobBridge.",
                href: `mailto:${siteConfig.contactEmail}`,
            },
        ],
        knowsAbout: [
            "JobBridge",
            "Softwareentwicklung",
            "App-Entwicklung",
            "Künstliche Intelligenz",
            "Prävention von Missbrauch auf digitalen Plattformen",
            "Erkennung gefälschter Profile",
            "Digitale Taschengeldbörsen",
            "Taschengeldjobs für Jugendliche",
        ],
        sameAs: [
            "https://www.instagram.com/rezanycn/",
            "https://work.rezan.me/",
        ],
    },
    {
        slug: "metin-yalcin",
        name: "Metin Yalcin",
        displayName: "Metin Yalcin",
        shortName: "Metin",
        role: "Geschäftsführer",
        description: "Metin Yalcin führt die Geschäfte von JobBridge und ist Ansprechpartner für alle, die mit JobBridge zusammenarbeiten möchten.",
        profileIntro: "Metin führt die Geschäfte von JobBridge. Er ist dein Ansprechpartner, wenn du mit JobBridge zusammenarbeiten möchtest.",
        location: "",
        profilePath: "/team/metin-yalcin",
        shortCode: "metin",
        focus: ["Geschäftsführung"],
        contactLinks: [
            {
                kind: "team-email",
                label: "JobBridge Team",
                value: siteConfig.contactEmail,
                description: "Kontakt zur Geschäftsführung über das JobBridge Team.",
                href: `mailto:${siteConfig.contactEmail}`,
            },
        ],
        profileLinks: [],
        knowsAbout: ["JobBridge"],
    },
    {
        slug: "tim-lohmeier",
        name: "Tim Lohmeier",
        displayName: "Tim Lohmeier",
        shortName: "Tim",
        role: "Produktentwicklung",
        description:
            "Tim Lohmeier testet, wie sich JobBridge bedienen lässt. Er meldet Fehler und zeigt dem Produktteam, wo Abläufe einfacher werden können.",
        profileIntro:
            "Tim testet JobBridge aus Sicht der Menschen, die die Plattform nutzen. Wenn ein Schritt unverständlich ist oder etwas nicht funktioniert, dokumentiert er das für das Produktteam.",
        location: "Rheinbach, Deutschland",
        profilePath: "/team/tim-lohmeier",
        shortCode: "tim",
        profileImage: {
            src: "/team/tim-lohmeier-portrait.jpg",
            alt: "Porträt von Tim Lohmeier.",
            position: "center 30%",
        },
        focus: [
            "Einfache Bedienabläufe auf der JobBridge-Plattform prüfen",
            "Unklare Schritte und kleine Fehler notieren",
            "Rückmeldungen mit dem Produktteam besprechen",
        ],
        contactLinks: [
            {
                kind: "team-email",
                label: "JobBridge Team",
                value: siteConfig.contactEmail,
                description: "Kontakt für allgemeine Fragen zu JobBridge.",
                href: `mailto:${siteConfig.contactEmail}`,
            },
            {
                kind: "external-profile",
                label: "LinkedIn",
                value: "LinkedIn",
                description: "Das LinkedIn-Profil von Tim Lohmeier.",
                href: "https://www.linkedin.com/in/tim-lohmeier-214493437",
            },
        ],
        profileLinks: [
            {
                label: "Aufgabenbereich",
                value: "Produktentwicklung bei JobBridge",
                description: "Bedienabläufe prüfen und Rückmeldungen zur Nutzerfreundlichkeit sammeln.",
            },
        ],
        knowsAbout: ["JobBridge", "Bedienabläufe", "Nutzerfeedback"],
        sameAs: [
            "https://www.linkedin.com/in/tim-lohmeier-214493437",
        ],
    },
    {
        slug: "tobias-rohm",
        name: "Tobias Rohm",
        displayName: "Tobias Rohm",
        shortName: "Tobias",
        role: "Rolle folgt",
        description: "Dieses Profil wird ergänzt.",
        profileIntro: "Platzhalter: Informationen zu Tobias' Rolle und Aufgaben folgen.",
        location: "",
        profilePath: "/team/tobias-rohm",
        profilePending: true,
        focus: [],
        contactLinks: [],
        profileLinks: [],
        knowsAbout: [],
    },
] as const satisfies TeamMember[];

export type TeamMemberSlug = (typeof teamMembers)[number]["slug"];

export function getTeamMember(slug: string): TeamMember | undefined {
    return teamMembers.find((member) => member.slug === slug);
}

export function getTeamProfileSlug(member: Pick<TeamMember, "profilePath">): string {
    return member.profilePath.replace(/^\/team\//, "");
}

export function getTeamMemberByProfileSlug(profileSlug: string): TeamMember | undefined {
    return teamMembers.find((member) => getTeamProfileSlug(member) === profileSlug);
}
