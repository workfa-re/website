export const websiteOrigin = "https://jobbridge.app";
export const appOrigin = "https://my.jobbridge.app";
export const shortDomain = "jobbrid.ge";

// Commit a reviewed slug here before printing it. Targets never come from the request.
// Keep the two destinations distinct. /app shows the platform preview, /my opens the web app.
type Destination = `${typeof websiteOrigin}/${string}` | `${typeof appOrigin}/${string}`;

export const fixedShortLinks = new Map<string, Destination>([
    ["", `${websiteOrigin}/`],
    ["app", `${websiteOrigin}/#how-it-works`],
    ["my", `${appOrigin}/`],
    ["login", `${appOrigin}/?authMode=signin`],
    ["anmelden", `${appOrigin}/?authMode=signin`],
    ["start", `${appOrigin}/?authMode=signup`],
    ["jobs", `${appOrigin}/app-home/jobs`],
    ["anbieten", `${appOrigin}/app-home/offers/new`],
    ["eltern", `${websiteOrigin}/eltern`],
    ["schule", `${websiteOrigin}/kontakt`],
    ["schulen", `${websiteOrigin}/kontakt`],
    ["hilfe", `${websiteOrigin}/sicherheit#hilfe`],
    ["kontakt", `${websiteOrigin}/kontakt`],
    ["sicherheit", `${websiteOrigin}/sicherheit`],
    ["kosten", `${appOrigin}/legal/mitgliedschaft`],
    ["plattform", `${websiteOrigin}/plattform`],
    ["team", `${websiteOrigin}/einblicke/ueber-uns#team`],
    ["presse", `${websiteOrigin}/einblicke#presse`],
    ["wissen", `${websiteOrigin}/einblicke`],
    ["wechsel", `${websiteOrigin}/kontakt`],
    ["konto-loeschen", `${websiteOrigin}/kontakt`],
    ["datenschutz", `${websiteOrigin}/datenschutz`],
    ["impressum", `${websiteOrigin}/impressum`],
]);
