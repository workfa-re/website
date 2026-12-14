import type { ContactDepartment } from "@/components/contact/ContactPage";
import { siteConfig } from "@/config/site";

export const contactDepartments = [
    {
        id: "allgemein",
        title: "Allgemein",
        description: "Ideen, Feedback und Zusammenarbeit.",
        email: siteConfig.contactEmail,
    },
    {
        id: "support",
        title: "Support",
        description: "Hilfe mit deinem Konto oder einem Job.",
        email: siteConfig.supportEmail,
    },
    {
        id: "presse",
        title: "Presse",
        description: "Interviews und Medienanfragen.",
        email: siteConfig.pressEmail,
        subject: "Presseanfrage",
    },
    {
        id: "datenschutz",
        title: "Datenschutz",
        description: "Auskunft oder Löschung deiner Daten.",
        email: siteConfig.privacyEmail,
    },
] as const satisfies readonly ContactDepartment[];
