"use client";

import { useMemo, useState } from "react";
import { categories, events, type Category, type EventItem } from "../data/events";
import EventRow, { toDate } from "./EventRow";
import styles from "./Calendar.module.css";
import RevealList from "./RevealList";

const PAGE_SIZE = 5;

type Filter = "Alle" | Category;

function monthKey(iso: string): string {
  return iso.slice(0, 7);
}

function monthLabel(iso: string): string {
  return toDate(iso).toLocaleDateString("de-DE", { month: "long", year: "numeric" });
}

function matches(e: EventItem, query: string): boolean {
  if (!query) return true;
  const haystack = [e.title, e.subtitle, e.venue, ...(e.performers ?? []), ...(e.program ?? [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return haystack.includes(query.toLowerCase());
}

export default function Calendar() {
  const [filter, setFilter] = useState<Filter>("Alle");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(
    () =>
      [...events]
        .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
        .filter((e) => filter === "Alle" || e.categories.includes(filter))
        .filter((e) => matches(e, query)),
    [filter, query],
  );

  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });
  const upcoming = filtered.filter((event) => event.date >= today);
  const past = filtered
    .filter((event) => event.date < today)
    .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));
  const shown = upcoming.slice(0, visible);

  const groups: { key: string; label: string; items: EventItem[] }[] = [];
  for (const e of shown) {
    const key = monthKey(e.date);
    const last = groups[groups.length - 1];
    if (last && last.key === key) last.items.push(e);
    else groups.push({ key, label: monthLabel(e.date), items: [e] });
  }

  function chooseFilter(f: Filter) {
    setFilter(f);
    setVisible(PAGE_SIZE);
  }

  return (
    <div>
      <div className={styles.tools}>
        <div className={styles.chips} role="group" aria-label="Nach Art filtern">
          {(["Alle", ...categories] as Filter[]).map((f) => (
            <button
              key={f}
              type="button"
              className={styles.chip}
              aria-pressed={filter === f}
              onClick={() => chooseFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <label className={styles.search}>
          <span className={styles.visuallyHidden}>Konzert, Werk oder Ort suchen</span>
          <input
            type="search"
            placeholder="Konzert, Werk oder Ort suchen"
            value={query}
            onChange={(ev) => {
              setQuery(ev.target.value);
              setVisible(PAGE_SIZE);
            }}
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className={styles.empty}>
          Keine Termine gefunden. Wähle eine andere Art oder ändere den Suchbegriff.
        </p>
      ) : (
        <>
          {groups.map((g) => (
            <section key={g.key} aria-label={g.label}>
              <h2 className={styles.month}>{g.label}</h2>
              <RevealList className={styles.list}>
                {g.items.map((e) => (
                  <EventRow key={e.id} e={e} />
                ))}
              </RevealList>
            </section>
          ))}

          {upcoming.length > visible && (
            <div className={styles.more}>
              <button
                type="button"
                className="button button-quiet"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
              >
                Mehr laden
              </button>
            </div>
          )}

          <section aria-labelledby="vergangene-konzerte">
            <h2 id="vergangene-konzerte" className={styles.month}>Vergangene Konzerte</h2>
            {past.length === 0 ? (
              <p className={styles.empty}>Bisher sind keine vergangenen Konzerte eingetragen.</p>
            ) : (
              <RevealList className={styles.list}>
                {past.map((event) => (
                  <EventRow key={event.id} e={event} past />
                ))}
              </RevealList>
            )}
          </section>
        </>
      )}
    </div>
  );
}