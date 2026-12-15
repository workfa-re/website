import assert from "node:assert/strict";
import { request as httpRequest } from "node:http";

// Run against a locally started production build; never follow a redirect during these checks.
const origin = new URL(process.argv[2] ?? "http://127.0.0.1:3100");
assert(["localhost", "127.0.0.1", "[::1]"].includes(origin.hostname), "Use a local production server");
assert.equal(origin.protocol, "http:", "Use the local HTTP production server");

function request(path, host, method = "GET", headers = {}) {
  return new Promise((resolve, reject) => {
    // Node's fetch may replace Host; the HTTP client keeps the explicit host under test.
    const req = httpRequest(new URL(path, origin), { method, headers: { ...headers, host } }, (res) => {
      let text = "";
      res.setEncoding("utf8");
      res.on("data", (chunk) => { text += chunk; });
      res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, location: res.headers.location, text }));
      res.on("error", reject);
    });
    req.setTimeout(15000, () => req.destroy(new Error(`Timeout: ${host}${path}`)));
    req.on("error", reject);
    req.end();
  });
}

let checked = 0;
const site = "https://jobbridge.app";
const app = "https://my.jobbridge.app";
const routes = new Map([
  ["/", site + "/"], ["/app", site + "/#how-it-works"], ["/my", app + "/"],
  ["/login", app + "/?authMode=signin"], ["/anmelden", app + "/?authMode=signin"],
  ["/start", app + "/?authMode=signup"], ["/eltern", site + "/eltern"],
  ["/jobs", app + "/app-home/jobs"], ["/anbieten", app + "/app-home/offers/new"],
  ["/kosten", app + "/legal/mitgliedschaft"], ["/hilfe", site + "/sicherheit#hilfe"],
  ["/presse", site + "/einblicke#presse"], ["/wissen", site + "/einblicke"],
  ["/team", site + "/einblicke/ueber-uns#team"],
  ["/rezan", site + "/team/rezan-yalcin"],
  ["/metin", site + "/team/metin-yalcin"],
  ["/tim", site + "/team/tim-lohmeier"],
  ["/idee", site + "/einblicke/warum-jobbridge-entstanden-ist"],
  ["/wdr-studio", site + "/einblicke/wdr-studiogespraech-rezan-yalcin-app-entwickler"],
  ["/lokalzeit", site + "/einblicke/wdr-lokalzeit-bonn-jobbridge-video"],
  ["/wdr", site + "/einblicke/wdr-rezan-jobbridge-jugend-forscht"],
  ["/blick", site + "/einblicke/blick-aktuell-jugend-forscht-bundesfinale-4-platz"],
  ["/radio-bonn", site + "/einblicke/radio-bonn-jugend-forscht-bundesfinale"],
  ["/jufo26", site + "/einblicke/jugend-forscht-jobbridge-offiziell-4-preis"],
  ["/rheinbacher", site + "/einblicke/rheinbacher-jugend-forscht-nrw"],
  ["/sg-rheinbach", site + "/einblicke/sg-rheinbach-jugend-forscht-landesebene-2026"],
  ["/rub", site + "/einblicke/rub-jugend-forscht-nrw-spitzenforschertalente"],
  ...["schule", "schulen", "wechsel", "konto-loeschen"].map(name => ["/" + name, site + "/kontakt"]),
  ...["kontakt", "sicherheit", "plattform", "datenschutz", "impressum"].map(name => ["/" + name, site + "/" + name]),
]);
for (const [slug, target] of routes) {
  for (const host of ["jobbrid.ge", "www.jobbrid.ge"]) {
    for (const method of ["GET", "HEAD"]) {
      const path = (method === "HEAD" && slug !== "/" ? slug.toUpperCase() + "/" : slug)
        + "?url=https%3A%2F%2Fexample.org&token=discard&next=external";
      const r = await request(path, host, method);
      assert.equal(r.status, 307, host + path);
      assert.equal(r.location, target.startsWith(app + "/") ? target + "#start" : target, "exact target with no forwarded query");
      assert.match(r.headers["cache-control"], /no-store/);
      assert.equal(r.headers["referrer-policy"], "no-referrer");
      checked++;
    }
  }
}

for (const path of ["/unbekannt", "/brand/workfare-logo.png", "/private/code", "/toString", "/constructor", "/auth/callback", "/_next/image", "/%2Fexample.org"]) {
  const r = await request(path, "jobbrid.ge");
  assert.equal(r.status, 404, path);
  assert.equal(r.location, undefined);
  assert.match(r.text, /Kurzlink ist unbekannt/);
  checked++;
}
for (const method of ["POST", "PUT", "DELETE"]) {
  const r = await request("/app", "jobbrid.ge", method);
  assert.equal(r.status, 405, method);
  assert.equal(r.location, undefined);
  checked++;
}
for (const host of ["www.jobbridge.app", "workfa.re", "www.workfa.re"]) {
  for (const path of ["/", "/kontakt?ref=qr&tag=1&tag=2", "/einblicke/a%2Fb?value=a%2Bb", "/robots.txt", "/sitemap.xml", "/og-image.png"]) {
    for (const method of ["GET", "HEAD"]) {
      const r = await request(path, host, method);
      assert.equal(r.status, 308, host + path);
      assert.equal(r.location, new URL(path, site).href);
      assert.match(r.headers["cache-control"], /no-store/);
      assert.equal(r.headers["set-cookie"], undefined);
      checked++;
    }
  }
  for (const method of ["POST", "PUT"]) {
    assert.equal((await request("/kontakt", host, method)).location, undefined);
    checked++;
  }
}
for (const host of ["jobbridge.app", "www.jobbridge.app", "workfa.re", "www.workfa.re"]) {
  const clean = await request("/einblicke/alle/?ref=qr&tag=a%2Bb", host);
  assert.equal(clean.status, 308);
  assert.equal(clean.location, site + "/einblicke/alle?ref=qr&tag=a%2Bb");
  checked++;
}
for (const host of ["workfa.re", "www.workfa.re"]) {
  for (const path of ["/", "/kontakt?ref=qr&tag=a%2Bb&tag=2"]) {
    const nav = { "sec-fetch-mode": "navigate" };
    const first = await request(path, host, "GET", nav);
    assert.equal(first.status, 308);
    assert.equal(first.location, site + path);
    const flag = first.headers["set-cookie"]?.[0];
    assert.match(flag, /^__Host-jb-move=[0-9a-f]{16};/);
    assert.match(flag, /Max-Age=5;/);
    assert.match(flag, /Secure/);
    assert.match(flag, /HttpOnly/);
    const nextHeaders = { ...nav, cookie: flag.split(";")[0] };
    for (const other of ["/sicherheit", "/kontakt?ref=different"]) {
      const fresh = await request(other, host, "GET", nextHeaders);
      assert.equal(fresh.status, 308);
      assert.equal(fresh.location, site + other);
      checked++;
    }
    const retry = await request(path, host, "GET", nextHeaders);
    assert.equal(retry.status, 307);
    assert.equal(retry.location, site + path + (path.includes("?") ? "&" : "?") + "_jb_move=1");
    assert.match(retry.headers["set-cookie"][0], /Max-Age=0/);
    const final = await request(retry.location.slice(site.length), "jobbridge.app");
    assert.equal(final.status, 200);
    assert.equal(final.location, undefined);
    checked++;
  }
}
for (const host of ["jobbridge.app", "localhost", "my.jobbridge.app", "app.jobbridge.app", "app.workfa.re", "jobbridXge", "jobbrid.ge.example.org", "workfa.re.example.org"]) {
  const r = await request("/", host);
  assert.equal(r.status, 200, host);
  assert.equal(r.location, undefined);
  assert.match(r.text, /rel="canonical" href="https:\/\/jobbridge\.app\/?"/);
  checked++;
}
for (const path of ["/robots.txt", "/sitemap.xml", "/news-sitemap.xml", "/feed.xml", "/manifest.webmanifest"]) {
  const { status, text } = await request(path, "jobbridge.app");
  assert.equal(status, 200, path);
  if (path === "/manifest.webmanifest") {
    assert.equal(JSON.parse(text).start_url, "/");
  } else if (path !== "/news-sitemap.xml" || text.includes("<url>")) {
    assert(text.includes(site), path);
  } else assert.match(text, /<urlset\b/);
  assert(!/https?:\/\/(?:www\.)?workfa\.re(?:[\/\s<"]|$)/i.test(text), path);
  checked++;
}
const sitemap = (await request("/sitemap.xml", "jobbridge.app")).text;
const pages = new Set([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname));
for (const dest of routes.values()) {
  const url = new URL(dest);
  if (url.origin === site) assert(pages.has(url.pathname), "unlisted short link target " + dest);
}
for (const path of pages) {
  const { status, text } = await request(path, "jobbridge.app");
  assert.equal(status, 200, path);
  const canonical = text.match(/rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(new URL(canonical).href, new URL(path, site).href, path);
  assert(!text.includes("https://app.workfa.re"), path);
  const footer = text.match(/<footer\b[^>]*class="site-foot"[^>]*>(.*?)<\/footer>/s)?.[1];
  assert(footer, "missing footer on " + path);
  const about = footer.match(/<nav aria-label="Über JobBridge">(.*?)<\/nav>/s)?.[1];
  assert(about, "missing website links on " + path);
  assert.deepEqual([...about.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(([, href, label]) => [href, label]), [
    ["/einblicke/ueber-uns", "Über uns"], ["/kontakt", "Kontakt"], ["/einblicke", "Einblicke"],
  ], "footer links on " + path);
  checked++;
  if (text.includes('class="article-actions ') || text.includes('class="between profile-tools"')) {
    const url = text.match(/<button [^>]*title="(https:\/\/jobbrid\.ge\/[a-z0-9-]+)"[^>]*>.*?Link kopieren<\/span>/s)?.[1];
    assert(url, "missing share link on " + path);
    const share = new URL(url);
    const redirect = await request(share.pathname, share.host);
    assert.equal(redirect.status, 307, url);
    assert.equal(redirect.location, canonical, "copy link must return to the same page " + path);
    checked++;
  }
  if (path === "/") {
    const intro = text.match(/<div [^>]*data-hero-intro[^>]*>(.*?)<\/div>/s)?.[1];
    assert(intro, "missing homepage intro");
    assert.equal(intro.match(/<(?:a|button)\b/g)?.length, 1, "one primary action above the cards");
    assert(intro.includes(`href="${app}"`), "intro opens the platform");
    const steps = text.match(/<section [^>]*id="how-it-works"[^>]*>(.*?)<\/section>/s)?.[1];
    assert(steps, "missing walkthrough");
    assert.match(steps, /<a [^>]*href="\/plattform"[^>]*>Mehr erfahren\b/, "open the guide from the beginning");
    const audiences = text.match(/<section [^>]*id="fuer-wen"[^>]*>(.*?)<\/section>/s)?.[1];
    assert(audiences?.includes("JobBridge bringt euch zusammen."), "explain how the two sides meet");
    assert(!/<(?:a|button)\b/.test(audiences), "avoid duplicate actions in the audience section");
    const deck = text.match(/<div [^>]*data-hero-visual[^>]*>(.*?)<\/section>/s)?.[1];
    assert(deck?.includes("data-hero-card") && !/<a\b/.test(deck), "example cards must be link-free");
    assert(!deck.includes("Beispiel"), "category labels on the job cards");
    const closing = text.match(/<section [^>]*id="so-gehts"[^>]*>(.*?)<\/section>/s)?.[1];
    assert(closing?.includes(`href="${app}"`), "closing action opens the platform");
    assert(!text.includes('href="/demo"') && !text.includes("<iframe"), "no embedded demo on the homepage");
  }
  if (path === "/kontakt") {
    const chat = text.match(/<section [^>]*id="chat"[^>]*>(.*?)<\/section>/s)?.[1];
    assert(chat, "missing chat contact");
    if (/<button [^>]*disabled/.test(chat)) {
      assert.match(chat, /id="chat-outage"[^>]*>[^<]*Chat pausiert/i, "scope the pause to chat, not the contact page");
      assert(chat.includes('aria-describedby="chat-outage"') && chat.includes("mailto:support@jobbridge.team"), "describe the disabled button and offer email");
    }
  }
  if (path === "/plattform") {
    for (const role of ["job-finden", "job-anbieten"]) {
      assert(text.includes(`id="${role}"`), "missing role anchor " + role);
    }
    const categories = [...text.matchAll(/<li [^>]*id="kategorie-([a-z_]+)"[^>]*>(.*?)<\/li>/gs)];
    assert(text.includes('id="kategorien"'), "missing category overview");
    assert.equal(categories.length, 9);
    assert.deepEqual(new Set(categories.map(([, id]) => id)),
      new Set(["garden", "household", "babysitting", "tutoring", "it_help", "moving", "pets", "shopping", "other"]));
    for (const [, id, card] of categories) {
      assert.match(card, /<h3>[^<]+<\/h3><p>[^<]+<\/p>/, "missing title or category description");
      const file = `/illustrations/categories/${id}.svg`;
      assert(card.includes(`src="${file}"`), "missing category artwork " + id);
      const svg = await request(file, "jobbridge.app");
      assert.equal(svg.status, 200, file);
      assert.match(svg.headers["content-type"], /^image\/svg\+xml/);
    }
  }
  for (const dest of routes.values()) {
    const url = new URL(dest);
    if (url.origin === site && url.pathname === path && url.hash) {
      assert(text.includes(`id="${url.hash.slice(1)}"`), "missing short link anchor " + dest);
    }
  }
  checked++;
}
console.log(`Domain checks passed: ${checked} checks including ${routes.size} short paths and ${pages.size} sitemap pages.`);
