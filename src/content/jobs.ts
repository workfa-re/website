// Keep these IDs aligned with JOB_CATEGORIES in the platform. Each file is a standalone SVG.
export const categories = {
    garden: "Gartenarbeit",
    household: "Haushaltshilfe",
    babysitting: "Babysitting",
    tutoring: "Nachhilfe",
    it_help: "IT-Hilfe",
    moving: "Umzug & Tragen",
    pets: "Haustierbetreuung",
    shopping: "Einkaufshilfe",
    other: "Sonstiges",
} as const;

export type Category = keyof typeof categories;
export const categoryDescriptions: Record<Category, string> = {
    garden: "Du gießt die Tomaten auf dem Balkon, sammelst Fallobst oder harkst im Herbst das Laub zusammen.",
    household: "Du sortierst zusammen mit einer Familie die Sachen für den Flohmarkt oder hilfst beim Aufräumen.",
    babysitting: "Du liest einem Kind vor, malst mit ihm oder ihr spielt zusammen. Lernt euch zuerst mit den Eltern kennen.",
    tutoring: "Du gehst Matheaufgaben Schritt für Schritt durch oder übst mit einem jüngeren Kind das Lesen.",
    it_help: "Du richtest gemeinsam mit jemandem das Handy ein oder zeigst, wie man Fotos verschickt.",
    moving: "Du packst Bücher in kleine Kartons, beschriftest die Kisten und trägst leichte Sachen ins richtige Zimmer.",
    pets: "Du fütterst die Katze oder gehst mit einem Hund spazieren, den du schon kennengelernt hast.",
    shopping: "Du holst Brötchen beim Bäcker oder bringst einer Nachbarin die Einkäufe vom Wochenmarkt mit.",
    other: "Du deckst die Tische beim Vereinsfest oder verteilst vor einem Konzert Programme. Hier ist Platz für weitere Ideen.",
};

export const featuredCategories = ["garden", "it_help", "pets"] as const satisfies readonly Category[];
type HeroJob = { title: string; description: string; minutes: number; hourly: number };
export const jobs: Record<(typeof featuredCategories)[number], HeroJob> = {
    garden: {
        title: "Balkonpflanzen gießen", hourly: 14, minutes: 30,
        description: "Während der Ferien brauchen die Pflanzen jeden Morgen Wasser. Die Gießkanne steht bereit.",
    },
    it_help: {
        title: "Handy einrichten", hourly: 18, minutes: 60,
        description: "Du zeigst einer Nachbarin, wie sie die Schrift vergrößert und Fotos verschickt.",
    },
    pets: {
        title: "Mit dem Hund raus", hourly: 12, minutes: 30,
        description: "Du begleitest einen Nachbarn und seinen Hund bei einer ersten gemeinsamen Runde.",
    },
};
