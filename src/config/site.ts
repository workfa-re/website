import { appOrigin, websiteOrigin } from "./domains";

export const siteConfig = {
    name: "JobBridge",
    url: websiteOrigin,
    appUrl: appOrigin,
    projectUrl: "https://www.jugend-forscht.de/projekt/jobbridge-die-digitale-taschengeldboerse/",
    contactEmail: "kontakt@jobbridge.team",
    pressEmail: "presse@jobbridge.team",
    founderEmail: "rezan.yalcin@jobbrid.ge",
    // Customer Connect is retired. Only enable after validating a working integration.
    supportChatAvailable: false,
    supportEmail: "support@jobbridge.team",
    privacyEmail: "datenschutz@jobbridge.team",
    defaultTitle: "Taschengeldjobs in deiner Nähe",
    defaultDescription: "Finde einen Taschengeldjob in deiner Nähe oder biete selbst einen Job an. Vereinbart gemeinsam, was zu tun ist, wie lange es dauert und was es dafür gibt.",
} as const;

export const mainNavItems = [
    { label: "So geht’s", href: "/plattform" },
    { label: "Für Eltern", href: "/eltern" },
    { label: "Sicherheit", href: "/sicherheit" },
    { label: "Einblicke", href: "/einblicke" },
    { label: "Kontakt", href: "/kontakt" },
] as const;

export const footerLinks = {
    about: [
        { label: "Über uns", href: "/einblicke/ueber-uns" },
        { label: "Kontakt", href: "/kontakt" },
        { label: "Einblicke", href: "/einblicke" },
    ],
    legal: [
        { label: "Datenschutz", href: "/datenschutz" },
        { label: "Impressum", href: "/impressum" },
    ],
} as const;

export const appLinks = {
    signIn: `${appOrigin}/?authMode=signin`,
    signUp: `${appOrigin}/?authMode=signup`,
    jobs: `${appOrigin}/?authMode=signin&redirectTo=%2Fapp-home%2Fjobs`,
    offer: `${appOrigin}/?authMode=signin&redirectTo=%2Fapp-home%2Foffers%2Fnew`,
    costs: `${appOrigin}/legal/mitgliedschaft`,
} as const;
