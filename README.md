# JobBridge Website

Öffentliche Website unter [jobbridge.app](https://jobbridge.app), entwickelt mit Next.js App Router, React, TypeScript und Tailwind CSS. Die Veröffentlichung erfolgt über Dokploy aus dem Repository [workfa-re/website](https://github.com/workfa-re/website).

## Lokal starten

Die geprüfte Entwicklungsumgebung verwendet Node.js 24 und npm 11. Die installierte Next.js-Version benötigt mindestens Node.js 20.9.0.

```bash
npm ci
npm run dev
```

Danach ist die Website unter [localhost:3000](http://localhost:3000) erreichbar. Abhängigkeiten werden über `package.json` und `package-lock.json` gemeinsam verwaltet. Die Schriften werden lokal ausgeliefert.

## Prüfen und Produktionsstand ansehen

```bash
npm run lint
npm run seo:verify
npm run build
npm run start -- --port 3100
```

Während der Produktionsserver läuft, in einem zweiten Terminal:

```bash
npm run domains:verify -- http://127.0.0.1:3100
```

Die Domainprüfung verwendet ausschließlich einen lokalen Server. Sie kontrolliert permanente Weiterleitungen, erhaltene Pfade und Suchparameter, die Abgrenzung zu anderen Hosts sowie Canonical-, Sitemap-, Robots- und Feed-Adressen.

## Projektaufbau

- `src/app/`: Seiten, Metadaten, globale Styles sowie Sitemap-, RSS- und Bildrouten.
- `src/components/`: gemeinsam verwendete Oberflächen und Animationen.
- `src/config/site.ts`: aktuelle Marke, Website-Adresse, Navigation und Dienstverknüpfungen.
- `src/content/`: historische Beiträge, externe Medienquellen und Teamprofile.
- `public/`: unmittelbar erreichbare, tatsächlich verwendete statische Dateien.
- `scripts/`: vorhandene Prüfungen für Suchmaschinenangaben und Domainwechsel.
- `docs/`: [Dateiinventur](docs/file-audit.md) und [Bildherkunft](docs/image-provenance.md).

Die öffentliche Website ist unter `https://jobbridge.app` erreichbar. `www.jobbridge.app`, `workfa.re` und `www.workfa.re` führen dauerhaft auf die entsprechende Seite der Hauptdomain. Die Web-App läuft unter `my.jobbridge.app`, Kurzlinks unter `jobbrid.ge`.

## Seiten und Nachrichten veröffentlichen

Neue öffentliche Seiten unter `src/app` erhalten mit `pageMeta(pfad, titel, beschreibung)` einen eigenen Titel, die kanonische Adresse und Vorschauen. Verlinke die Seite von mindestens einer erreichbaren Seite aus. Die [Sitemap](https://jobbridge.app/sitemap.xml) erfasst statische Seiten beim Build. Routen in `(unlisted)` brauchen zusätzlich eine Weiterleitung oder `noindex`. Neue dynamische Seitentypen liefern ihre konkreten Pfade wie Einblicke und Teamprofile aus ihrer Datenquelle. Unfertige Profile bleiben mit `profilePending` ausgeschlossen.

1. Eigene Beiträge in `src/content/insights.ts` mit stabilem Slug, Kurzcode, öffentlichem Autor und datierten Zeitstempeln samt Zeitzone ergänzen. `updatedAt` anfangs auf `publishedAt` setzen und nur bei inhaltlichen Änderungen anpassen. Entwürfe und zukünftige Veröffentlichungen gehören noch nicht in die Produktionsdaten.
2. Für Nachrichten `newsEligible: true` und ein passendes Bild mit Alternativtext verwenden. `previewOnly` kennzeichnet reine Vorschaugrafiken. `searchTitle` kann die Seitenüberschrift für Suche und Linkvorschau kompakter formulieren. Originaltitel externer Quellen bleiben im Artikel und im Feed erhalten.
3. `npm run build` prüft die Inhaltsdaten und gleicht die erzeugten HTML-Seiten samt Metadaten und internen Links mit der Sitemap ab. Nach dem Deployment stehen neue Beiträge in Archiv, [RSS](https://jobbridge.app/feed.xml) und Sitemap. Die [Artikel-Sitemap](https://jobbridge.app/news-sitemap.xml) enthält eigene Beiträge. Nur freigegebene Nachrichten erhalten für 48 Stunden ab Erstveröffentlichung die [Google-News-Angaben](https://developers.google.com/search/docs/crawling-indexing/sitemaps/news-sitemap).
4. Google ruft die gleichbleibenden Sitemap-Adressen wieder ab. In der [Search Console](https://search.google.com/search-console/sitemaps?resource_id=sc-domain%3Ajobbridge.app) lassen sich Abrufe und über die URL-Prüfung der Indexstatus einzelner Seiten kontrollieren. Die frühere Dokumentation zu `workfa.re` ist historisch.

Änderungen werden lokal geprüft und anschließend bewusst über Git veröffentlicht. Ein lokaler Build oder ein bearbeiteter Dateistand veröffentlicht die Website noch nicht. Der Microsoft-Chat benötigt außerdem die passende Domainfreigabe im externen Dienst; eine Quelltextänderung allein richtet diese nicht ein.

## Bilder und historische Inhalte

Neue Bilder erhalten eine nachvollziehbare Herkunft und einen konkreten Verwendungszweck. In [image-provenance.md](docs/image-provenance.md) werden Quelle, Dateipfad, vorhandene Metadaten und bekannte Bearbeitungen dokumentiert. Ein Quellenlink ersetzt keine erforderliche Nutzungserlaubnis.

Keine Entwürfe, ungenutzten Bilder, Zugangsdaten oder internen Berichte in `public/` ablegen: Dateien dort sind direkt erreichbar, auch wenn keine Seite sie verlinkt. Bestätigte generative KI-Bilder müssen als solche dokumentiert werden; das Aussehen oder fehlende Kameradaten allein beweist keine KI-Herkunft. Suchmaschinenregeln werden bei Bedarf gezielt für einzelne Inhalte festgelegt.

Historische Presseberichte, deren Originaltitel, Quellen, Personenangaben und frühere Markenbezeichnungen bleiben unverändert. Aktuelle Oberflächentexte beziehen die neue Marke möglichst aus `siteConfig`.

## Lizenz

Der Quellcode steht unter der [MIT-Lizenz mit den dort aufgeführten Ausnahmen](LICENSE). Marken, Logos und Textinhalte sind von dieser Freigabe ausgenommen. Die Umbenennung und diese Dokumentation ändern keine bestehenden Rechte oder Nutzungsbedingungen. Für fremde Pressebilder gelten die Rechte ihrer jeweiligen Urheber; die Herkunftsliste erteilt keine zusätzliche Nutzungserlaubnis.
