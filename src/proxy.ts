import { NextResponse, type NextRequest } from "next/server";
import { appOrigin, shortDomain, shortLinks, websiteOrigin } from "./config/domains";

const headers = {
    "Cache-Control": "private, no-store",
    "Referrer-Policy": "no-referrer",
    "X-Robots-Tag": "noindex, nofollow",
    "X-Content-Type-Options": "nosniff",
};

function shortLink(request: NextRequest) {
    if (request.method !== "GET" && request.method !== "HEAD") {
        return new NextResponse(null, { status: 405, headers: { ...headers, Allow: "GET, HEAD" } });
    }
    const match = /^\/([a-z0-9-]{0,64})\/?$/i.exec(request.nextUrl.pathname);
    const target = match && shortLinks.get(match[1].toLowerCase());
    if (!target) {
        return new NextResponse(`<!doctype html><html lang="de"><meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Kurzlink nicht gefunden | JobBridge</title>
            <main style="max-width:34rem;margin:14vh auto;padding:1.5rem;font:1.1rem/1.5 system-ui;color:#10233d">
              <strong>JobBridge</strong><h1>Dieser Kurzlink ist unbekannt.</h1>
              <p>Prüfe die Schreibweise oder öffne die Startseite.</p>
              <a style="color:#214fd0" href="${websiteOrigin}/">Zu JobBridge</a>
            </main></html>`, {
            status: 404,
            headers: { ...headers, "Content-Type": "text/html; charset=utf-8" },
        });
    }
    // Do not forward query strings, and clear inherited fragments on links into the web app.
    // 307 + no-store lets printed links change destination without clearing caches.
    return new NextResponse(null, { status: 307, headers: { ...headers, Location: target.startsWith(appOrigin + "/") ? target + "#start" : target } });
}

export function proxy(request: NextRequest) {
    const host = request.headers.get("host")?.toLowerCase().replace(/:\d+$/, "").replace(/\.$/, "");
    if (host === shortDomain || host === `www.${shortDomain}`) return shortLink(request);

    // Keep workfa.re serving the same content while browsers still cache the former
    // permanent jobbridge.app → workfa.re redirect. Never forward a POST to a new host.
    if ((host === "www.jobbridge.app" || host === "www.workfa.re")
        && (request.method === "GET" || request.method === "HEAD")) {
        const destination = new URL(websiteOrigin);
        destination.pathname = request.nextUrl.pathname;
        destination.search = request.nextUrl.search;
        return NextResponse.redirect(destination, { status: 307, headers: { "Cache-Control": "no-store" } });
    }
    return NextResponse.next();
}
