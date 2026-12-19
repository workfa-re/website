import { siteConfig } from "@/config/site";
import { getTeamMember, type TeamMemberSlug } from "@/content/team";

type ArticleBlock =
    | {
          type: "paragraph";
          text: string;
      }
    | {
          type: "heading";
          text: string;
      }
    | {
          type: "list";
          items: string[];
      };

export type OwnInsight = {
    kind: "own";
    slug: string;
    shortCode: string;
    title: string;
    searchTitle?: string;
    excerpt: string;
    description: string;
    category: string;
    publishedAt: string;
    updatedAt: string;
    readingTime: string;
    authorSlug: TeamMemberSlug;
    tags: string[];
    heroLine: string;
    editorialNote?: string;
    image?: {
        /** Artwork for sharing and cards only, not a photograph of the story. */
        previewOnly?: boolean;
        src: string;
        alt: string;
        position?: string;
    };
    body: ArticleBlock[];
    featured?: boolean;
    leadStory?: boolean;
    newsEligible?: boolean;
};

export type ExternalInsight = {
    kind: "external";
    id: string;
    shortCode: string;
    /** Team members this report is about, independent of author and headline. */
    subjectSlugs?: TeamMemberSlug[];
    title: string;
    searchTitle?: string;
    excerpt: string;
    category: string;
    publishedAt: string;
    sourceName: string;
    sourceUrl: string;
    authorName?: string;
    externalUrl: string;
    image?: {
        src: string;
        alt: string;
        position?: string;
    };
    tags: string[];
    featured?: boolean;
    leadStory?: boolean;
};

export type Insight = OwnInsight | ExternalInsight;

export const insightsPage = {
    label: "Einblicke",
    path: "/einblicke",
    title: "Einblicke",
    eyebrow: "Journal",
    description:
        "Beiträge, Medienberichte und Hintergründe über JobBridge, sichere Taschengeldjobs und die Arbeit hinter der Plattform.",
    metaDescription:
        "Was gibt es Neues bei JobBridge? Lies Beiträge des Teams, sieh dir Interviews an und finde Medienberichte und den Pressekontakt.",
} as const;

export const ownInsights: OwnInsight[] = [
    {
        kind: "own",
        slug: "jobbridge-start-15-januar-2027",
        shortCode: "start2027",
        title: "Rezan Yalcin bestätigt JobBridge-Start am 15. Januar 2027",
        excerpt:
            "In knapp vier Wochen startet die digitale Taschengeldbörse aus Rheinbach. Jugendliche können dort nach bezahlten Aufgaben in ihrer Nähe suchen.",
        description:
            "Rezan Yalcin bestätigt den Start von JobBridge am 15. Januar 2027. Die Taschengeldbörse aus Rheinbach richtet sich an 14- bis 20-Jährige.",
        category: "Pressemitteilung",
        publishedAt: "2026-12-19T11:02:47+01:00",
        updatedAt: "2026-12-19T11:02:47+01:00",
        readingTime: "1 Min.",
        authorSlug: "rezan",
        tags: ["JobBridge", "Rezan Yalcin", "Rheinbach", "Taschengeldjobs"],
        heroLine:
            "Die digitale Taschengeldbörse aus Rheinbach geht in knapp vier Wochen an den Start. Über JobBridge können 14- bis 20-Jährige bezahlte Aufgaben in ihrer Nachbarschaft finden.",
        image: {
            src: "/team/rezan-yalcin-portrait.jpeg",
            alt: "Rezan Yalcin, Gründer von JobBridge.",
            position: "center 35%",
        },
        leadStory: true,
        newsEligible: true,
        body: [
            {
                type: "paragraph",
                text:
                    "Rheinbach, 19. Dezember 2026 – Gründer Rezan Yalcin hat den offiziellen Start von JobBridge für Freitag, den 15. Januar 2027, bestätigt. Ab diesem Tag können Privatpersonen, Vereine und Unternehmen über die Plattform Jobs in ihrer Umgebung anbieten.",
            },
            {
                type: "paragraph",
                text:
                    "Die Idee entstand, als Yalcin selbst einen Taschengeldjob in Rheinbach suchte. Er wollte auf einen Blick sehen, wer in seiner Nähe Hilfe braucht, wie viel Zeit die Aufgabe kostet und was er damit verdienen kann. Daraus entwickelte er JobBridge.",
            },
            {
                type: "heading",
                text: "Was vor der ersten Bewerbung wichtig ist",
            },
            {
                type: "paragraph",
                text:
                    "Wer zum Beispiel nach der Schule mit einem Hund spazieren gehen möchte, kann sich mit einer kurzen Nachricht bewerben. Jugendliche von 14 bis 17 Jahren brauchen vor ihrer ersten Bewerbung die Zustimmung eines Elternteils.",
            },
            {
                type: "paragraph",
                text:
                    "Einen Job anbieten kann, wer mindestens 18 Jahre alt ist. Im Angebot stehen die Aufgabe, der Zeitaufwand und die Bezahlung. Die genaue Uhrzeit und den Treffpunkt vereinbaren beide Seiten im Chat.",
            },
            {
                type: "heading",
                text: "Über JobBridge",
            },
            {
                type: "paragraph",
                text:
                    "Mit seiner digitalen Taschengeldbörse gewann Rezan Yalcin 2026 den Landeswettbewerb von Jugend forscht in Nordrhein-Westfalen. Im Bundesfinale erhielt er für JobBridge den vierten Preis im Fachgebiet Arbeitswelt.",
            },
        ],
    },
    {
        kind: "own",
        slug: "warum-jobbridge-entstanden-ist",
        shortCode: "idee",
        title: "Warum JobBridge entstanden ist",
        excerpt:
            "Rezan Yalcin erklärt, wie aus der Suche nach einem Taschengeldjob die Idee für eine digitale Taschengeldbörse in Rheinbach wurde.",
        description:
            "Rezan Yalcin erzählt, wie seine Suche nach einem Taschengeldjob in Rheinbach zur Idee für JobBridge wurde.",
        category: "Hintergrund",
        publishedAt: "2026-06-23T09:00:00+02:00",
        updatedAt: "2026-06-23T09:00:00+02:00",
        readingTime: "3 Min.",
        authorSlug: "rezan",
        tags: ["JobBridge", "Rezan Yalcin", "Taschengeldjobs", "Jugendschutz"],
        heroLine: "Wie finden Jugendliche ihren ersten Job und Nachbarn die Hilfe, die sie brauchen?",
        image: {
            src: "/insights/jobbridge-author-article-cover.png",
            previewOnly: true,
            alt: "Der Schriftzug von JobBridge mit dem Brückenlogo.",
            position: "center center",
        },
        featured: true,
        newsEligible: false,
        body: [
            {
                type: "paragraph",
                text:
                    "JobBridge ist aus einem sehr konkreten Problem entstanden: Viele Jugendliche möchten sich etwas dazuverdienen, finden aber keine einfache, faire und sichere Möglichkeit, lokale Hilfe anzubieten oder passende Aufgaben zu finden.",
            },
            {
                type: "paragraph",
                text:
                    "Die klassische Taschengeldbörse zeigt, dass der Bedarf da ist. Gleichzeitig wirkt der Ablauf oft langsam, schwer nachvollziehbar und zu wenig digital. JobBridge übersetzt diese Idee in eine moderne Plattform, ohne den wichtigen Schutzrahmen zu verlieren.",
            },
            {
                type: "heading",
                text: "Sicherheit ist kein Zusatz",
            },
            {
                type: "paragraph",
                text:
                    "Bei JobBridge geht es nicht nur darum, Jobs sichtbar zu machen. Jugendliche, Eltern und Auftraggeber brauchen klare Rollen. Eltern sollen nachvollziehen können, welche Kontakte und Aufgaben entstehen. Auftraggeber sollen wissen, wie sie Unterstützung sicher anfragen. Jugendliche sollen nicht in unklare Situationen geraten.",
            },
            {
                type: "list",
                items: [
                    "Jugendliche finden lokale Taschengeldjobs in einem klaren Rahmen.",
                    "Eltern behalten wichtige Freigaben und Informationen im Blick.",
                    "Auftraggeber stellen Aufgaben so ein, dass Erwartungen, Ort und Kontakt sauber nachvollziehbar sind.",
                ],
            },
            {
                type: "heading",
                text: "Warum eigene Einblicke wichtig sind",
            },
            {
                type: "paragraph",
                text:
                    "Diese Einblicke-Seite soll zeigen, wie JobBridge entsteht: mit Berichten aus Medien, eigenen Updates und Hintergrundtexten. So bleibt nachvollziehbar, woran gearbeitet wird, welche Entscheidungen getroffen werden und warum das Projekt für Rheinbach und später weitere Orte relevant sein kann.",
            },
        ],
    },
];

export const externalInsights: ExternalInsight[] = [
    {
        kind: "external",
        id: "wdr-studiogespraech-rezan-yalcin-app-entwickler",
        shortCode: "wdr-studio",
        subjectSlugs: ["rezan"],
        leadStory: true,
        title: "Studiogespräch: Rezan Yalcin, App-Entwickler",
        searchTitle: "Rezan Yalcin im WDR-Studiogespräch",
        excerpt:
            "Im WDR-Studiogespräch spricht Rezan Yalcin über JobBridge, seine App-Entwicklung und den Erfolg bei Jugend forscht.",
        category: "Video",
        publishedAt: "2026-06-22T09:01:00+02:00",
        sourceName: "WDR",
        sourceUrl: "https://www1.wdr.de",
        externalUrl: "https://www1.wdr.de/mediathek/video/sendungen/lokalzeit-bonn/studiogespraech-rezan-yalin-app-entwickler-100.html",
        image: {
            src: "/insights/wdr-studiogespraech-rezan-yalcin-clean.png",
            alt: "Rezan Yalcin im WDR-Studiogespräch der Lokalzeit aus Bonn.",
            position: "center center",
        },
        tags: ["WDR", "Lokalzeit", "Interview", "JobBridge"],
        featured: true,
    },
    {
        kind: "external",
        id: "wdr-lokalzeit-bonn-jobbridge-video",
        shortCode: "lokalzeit",
        subjectSlugs: ["rezan"],
        title: "Lokalzeit aus Bonn: JobBridge im WDR",
        searchTitle: "JobBridge in der WDR-Lokalzeit aus Bonn",
        excerpt:
            "Der WDR-Beitrag ordnet JobBridge als lokales App-Projekt aus Rheinbach ein und zeigt den Weg bis zur Auszeichnung bei Jugend forscht.",
        category: "Video",
        publishedAt: "2026-06-22T09:00:00+02:00",
        sourceName: "WDR",
        sourceUrl: "https://www1.wdr.de",
        authorName: "Paula Randerath",
        externalUrl: "https://www1.wdr.de/mediathek/rezan-15-aus-rheinbach-raeumt-mit-seiner-app-bei-jugend-forscht-ab-100.html",
        image: {
            src: "/insights/wdr-lokalzeit-bonn-sendungslogo.jpg",
            alt: "Sendungsbild der WDR Lokalzeit aus Bonn.",
            position: "center center",
        },
        tags: ["WDR", "Lokalzeit", "JobBridge", "Jugend forscht"],
        featured: true,
    },
    {
        kind: "external",
        id: "wdr-rezan-jobbridge-jugend-forscht",
        shortCode: "wdr",
        subjectSlugs: ["rezan"],
        title: "15-Jähriger programmiert Job-App: Rezan räumt bei Jugend forscht ab",
        searchTitle: "WDR über Rezan Yalcins Erfolg bei Jugend forscht",
        excerpt:
            "Der WDR berichtet über Rezan Yalcin, JobBridge und die Idee einer digitalen Taschengeldbörse für Jugendliche in Rheinbach.",
        category: "Medienbericht",
        publishedAt: "2026-06-16T05:02:00+02:00",
        sourceName: "WDR",
        sourceUrl: "https://www1.wdr.de",
        authorName: "Paula Randerath",
        externalUrl: "https://www1.wdr.de/nrw/rheinland/rhein-sieg-kreis/rezan-job-app-rheinbach-100.html",
        image: {
            src: "/insights/wdr-jobbridge-interview.jpg",
            alt: "Rezan Yalcin beim WDR-Dreh zu JobBridge.",
            position: "center center",
        },
        tags: ["WDR", "JobBridge", "Jugend forscht"],
        featured: true,
    },
    {
        kind: "external",
        id: "blick-aktuell-jugend-forscht-bundesfinale-4-platz",
        shortCode: "blick",
        subjectSlugs: ["rezan"],
        title: "Rezan Aaron Yalcin gewinnt 4. Platz beim Jugend-forscht-Bundesfinale",
        searchTitle: "4. Platz für JobBridge bei Jugend forscht",
        excerpt:
            "Blick aktuell berichtet über Rezan Yalcin, JobBridge und den 4. Platz in der Kategorie Arbeitswelt beim Bundesfinale von Jugend forscht.",
        category: "Medienbericht",
        publishedAt: "2026-06-01T09:00:00+02:00",
        sourceName: "Blick aktuell",
        sourceUrl: "https://www.blick-aktuell.de",
        authorName: "Claudia Spittel",
        externalUrl: "https://www.blick-aktuell.de/Berichte/Rezan-Aaron-Yalcin-aus-Rheinbach-gewinnt-4-Platz-beim-Jugend-forscht-Bundesfinale-665655.html",
        image: {
            src: "/insights/blick-aktuell-jugend-forscht-bundesfinale.webp",
            alt: "Rezan Yalcin mit seinen Projektbetreuern Malik Stork und Dr. Maki Oba beim Bundeswettbewerb von Jugend forscht.",
            position: "center center",
        },
        tags: ["Blick aktuell", "Bundesfinale", "Jugend forscht", "4. Platz Arbeitswelt", "JobBridge"],
    },
    {
        kind: "external",
        id: "radio-bonn-jugend-forscht-bundesfinale",
        shortCode: "radio-bonn",
        subjectSlugs: ["rezan"],
        title: "Jugend-Forscht-Sieg geht nicht nach Rheinbach",
        searchTitle: "Radio Bonn/Rhein-Sieg über JobBridge im Bundesfinale",
        excerpt:
            "Radio Bonn/Rhein-Sieg berichtet über Rezan Yalcin im Bundesfinale von Jugend forscht und JobBridge als digitale Taschengeldbörse.",
        category: "Medienbericht",
        publishedAt: "2026-05-31T11:06:00+02:00",
        sourceName: "Radio Bonn / Rhein-Sieg",
        sourceUrl: "https://www.radiobonn.de",
        externalUrl: "https://www.radiobonn.de/artikel/jugend-forscht-sieg-geht-nicht-nach-rheinbach-2663104",
        image: {
            src: "/insights/radio-bonn-jugend-forscht-bundesfinale.jpg",
            alt: "Symbolbild zum Radio-Bonn-Bericht über Jugend forscht.",
            position: "center center",
        },
        tags: ["Radio Bonn", "Bundesfinale", "Jugend forscht", "JobBridge"],
    },
    {
        kind: "external",
        id: "jugend-forscht-jobbridge-offiziell-4-preis",
        shortCode: "jufo26",
        title: "JobBridge – die digitale Taschengeldbörse",
        searchTitle: "JobBridge bei Jugend forscht 2026",
        excerpt:
            "Die offizielle Jugend-forscht-Projektdatenbank führt JobBridge mit Rezan Aaron Yalcin und dem 4. Preis Arbeitswelt beim Bundeswettbewerb 2026.",
        category: "Offizieller Projekteintrag",
        publishedAt: "2026-05-31T10:00:00+02:00",
        sourceName: "Jugend forscht",
        sourceUrl: "https://www.jugend-forscht.de",
        externalUrl: siteConfig.projectUrl,
        image: {
            src: "/insights/jugend-forscht-jobbridge-offiziell-4-preis.jpg",
            alt: "Offizielles Jugend-forscht-Projektbild zu JobBridge.",
            position: "center center",
        },
        tags: ["Jugend forscht", "Bundeswettbewerb", "4. Preis Arbeitswelt", "JobBridge"],
    },
    {
        kind: "external",
        id: "rheinbacher-jugend-forscht-nrw",
        shortCode: "rheinbacher",
        subjectSlugs: ["rezan"],
        title: "Jugend forscht NRW zeichnet Rezan Yalcin als Spitzenforschertalent aus",
        searchTitle: "Jugend forscht NRW zeichnet Rezan Yalcin aus",
        excerpt:
            "Der Rheinbacher ordnet den Weg von JobBridge über Regional- und Landeswettbewerb ein.",
        category: "Medienbericht",
        publishedAt: "2026-03-27T09:00:00+01:00",
        sourceName: "Der Rheinbacher",
        sourceUrl: "https://www.rheinbacher.de",
        externalUrl: "https://www.rheinbacher.de/2026/03/jugend-forscht-nrw-zeichnet-rezan.html",
        image: {
            src: "/insights/rheinbacher-jugend-forscht-nrw.jpg",
            alt: "Rezan Yalcin präsentiert JobBridge beim Jugend-forscht-Landeswettbewerb.",
            position: "center 34%",
        },
        tags: ["Rheinbach", "Jugend forscht", "JobBridge"],
    },
    {
        kind: "external",
        id: "sg-rheinbach-jugend-forscht-landesebene-2026",
        shortCode: "sg-rheinbach",
        subjectSlugs: ["rezan"],
        title: "Jugend forscht Landesebene 2026",
        searchTitle: "SG Rheinbach über den Landessieg von JobBridge",
        excerpt:
            "Das Städtische Gymnasium Rheinbach berichtet über Rezan Yalcins 1. Platz beim Landeswettbewerb Jugend forscht und die Qualifikation für die Bundesebene.",
        category: "Schulbericht",
        publishedAt: "2026-03-24T10:13:17+01:00",
        sourceName: "SG Rheinbach",
        sourceUrl: "https://sg-rheinbach.de",
        authorName: "Dr. Breitbach",
        externalUrl: "https://sg-rheinbach.de/jugend-forscht-landesebene-2026/",
        image: {
            src: "/insights/sg-rheinbach-landesebene-2026.jpg",
            alt: "Rezan Yalcin beim Jugend-forscht-Landeswettbewerb 2026.",
            position: "center 40%",
        },
        tags: ["SG Rheinbach", "Jugend forscht", "Landeswettbewerb", "JobBridge"],
    },
    {
        kind: "external",
        id: "rub-jugend-forscht-nrw-spitzenforschertalente",
        shortCode: "rub",
        subjectSlugs: ["rezan"],
        title: "NRW zeichnet Spitzenforschertalente aus",
        searchTitle: "JobBridge beim Landeswettbewerb in Bochum",
        excerpt:
            "Die Ruhr-Universität Bochum berichtet über den NRW-Landeswettbewerb Jugend forscht und JobBridge als 1. Preis in der Kategorie Arbeitswelt.",
        category: "Presseinformation",
        publishedAt: "2026-03-19T18:21:00+01:00",
        sourceName: "Ruhr-Universität Bochum",
        sourceUrl: "https://news.rub.de",
        authorName: "AKS",
        externalUrl: "https://news.rub.de/presseinformationen/vermischtes/2026-03-19-jugend-forscht-nrw-zeichnet-spitzenforschertalente-aus",
        image: {
            src: "/insights/rub-jugend-forscht-rezan-yalcin.jpg",
            alt: "Rezan Yalcin steht vor seinem JobBridge-Projektstand beim Jugend-forscht-Landeswettbewerb an der Ruhr-Universität Bochum.",
            position: "center 42%",
        },
        tags: ["Ruhr-Universität Bochum", "Jugend forscht", "Landeswettbewerb", "JobBridge"],
    },
];

export const allInsights = [...ownInsights, ...externalInsights].toSorted((a, b) =>
    Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
);

export const latestInsights = allInsights.slice(0, 6);

export function getProfileInsights(slug: string): Insight[] {
    return allInsights.filter((item: Insight) => item.kind === "own"
        ? item.authorSlug === slug
        : item.subjectSlugs?.some(subject => subject === slug));
}

export function getInsightSlug(insight: Insight): string {
    return insight.kind === "own" ? insight.slug : insight.id;
}

export function getInsightPath(insight: Insight): string {
    return `${insightsPage.path}/${getInsightSlug(insight)}`;
}

export function getInsightAbsoluteUrl(insight: Insight): string {
    return `${siteConfig.url}${getInsightPath(insight)}`;
}

export function getInsightCanonicalPath(insight: Insight): string {
    return getInsightPath(insight);
}

export function getInsightSourceUrl(insight: Insight): string {
    return insight.kind === "external" ? insight.externalUrl : getInsightAbsoluteUrl(insight);
}

export function getInsightLastModified(insight: Insight): string {
    return insight.kind === "own" ? insight.updatedAt : insight.publishedAt;
}

export function getInsightBySlug(slug: string): Insight | undefined {
    return allInsights.find((insight) => getInsightSlug(insight) === slug);
}

export function getInsightUrl(insight: Insight): string {
    return getInsightPath(insight);
}

export function getInsightAuthorName(insight: Insight) {
    if (insight.kind === "external") {
        return insight.authorName ?? insight.sourceName;
    }

    return getTeamMember(insight.authorSlug)?.displayName ?? siteConfig.name;
}

export function formatInsightDate(value: string) {
    return new Intl.DateTimeFormat("de-DE", {
        day: "2-digit",
        month: "long",
        timeZone: "Europe/Berlin",
        year: "numeric",
    }).format(new Date(value));
}
