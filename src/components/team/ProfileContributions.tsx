"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import type { Insight } from "@/content/insights";
import styles from "./ProfileSurfaces.module.css";

type Filter = "all" | Insight["kind"];
type Entry = { href: string; kind: Insight["kind"]; row: ReactNode };
const previewSize = 4;

function EntryList({ entries }: { entries: Entry[] }) {
    return <ul>{entries.map(entry => <li key={entry.href}>{entry.row}</li>)}</ul>;
}

// All links are in the initial document. Only the filter needs JavaScript.
export function ProfileContributions({ shortName, entries }: { shortName: string; entries: Entry[] }) {
    const [filter, setFilter] = useState<Filter>("all");
    const filters = [
        { key: "all", label: "Alle" },
        { key: "own", label: `Von ${shortName}` },
        { key: "external", label: `Über ${shortName}` },
    ] as const;
    const showFilters = entries.some(item => item.kind === "own") && entries.some(item => item.kind === "external");
    const results = filter === "all" ? entries : entries.filter(item => item.kind === filter);

    return (
        <section className={styles.archive} aria-labelledby="profile-articles">
            <div className={`between ${styles.heading}`}>
                <h2 id="profile-articles">Beiträge und Medien</h2>
                {showFilters && (
                    <div className={styles.filters} role="group" aria-label="Beiträge filtern">
                        {filters.map(({ key, label }) => (
                            <button type="button" key={key} aria-pressed={key === filter} onClick={() => setFilter(key)}>
                                {label}
                            </button>
                        ))}
                    </div>
                )}
            </div>
            <p className="sr-only" role="status">{results.length === 1 ? "1 Beitrag" : `${results.length} Beiträge`}</p>
            <EntryList entries={results.slice(0, previewSize)} />
            {results.length > previewSize && (
                <details key={filter}>
                    <summary>
                        <span>Weitere Beiträge</span>
                        <span>Weniger Beiträge</span>
                        <ChevronDown size={18} aria-hidden="true" />
                    </summary>
                    <EntryList entries={results.slice(previewSize)} />
                </details>
            )}
        </section>
    );
}
