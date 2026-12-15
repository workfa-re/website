import { createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { appOrigin, shortDomain, websiteOrigin } from "./config/domains";
import { shortLinks } from "./config/short-links";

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

    if (request.method !== "GET" && request.method !== "HEAD") return NextResponse.next();

    const legacy = host === "workfa.re" || host === "www.workfa.re";
    const pathname = request.nextUrl.pathname;
    const canonicalPath = pathname.replace(/\/+$/, "") || "/";
    const trailingSlash = host === "jobbridge.app" && pathname !== canonicalPath;
    if (!legacy && host !== "www.jobbridge.app" && !trailingSlash) return NextResponse.next();

    const destination = new URL(websiteOrigin);
    destination.pathname = canonicalPath;
    destination.search = request.nextUrl.search;

    // A cached 308 from jobbridge.app back to workfa.re can bounce a browser
    // straight back here. On a quick return, use a fresh URL for that page.
    // A different link opened immediately afterwards still gets a clean URL.
    // Keep only a short fingerprint for five seconds, never the URL itself.
    const flag = "__Host-jb-move";
    const navigation = legacy && request.method === "GET" && request.headers.get("sec-fetch-mode") === "navigate";
    const fingerprint = navigation
        ? createHash("sha256").update(destination.href).digest("hex").slice(0, 16)
        : "";
    const retry = navigation && request.cookies.get(flag)?.value === fingerprint;
    if (retry) destination.search += (destination.search ? "&" : "?") + "_jb_move=1";

    const response = NextResponse.redirect(destination, {
        status: retry ? 307 : 308,
        headers: { "Cache-Control": "private, no-store" },
    });
    if (navigation) {
        response.cookies.set(flag, fingerprint, {
            path: "/", maxAge: retry ? 0 : 5, secure: true, httpOnly: true, sameSite: "lax",
        });
    }
    return response;
}
