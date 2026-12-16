import Link from "next/link";
import { events } from "../data/events";
import EventRow from "./EventRow";
import calendar from "./Calendar.module.css";
import styles from "./UpcomingEvents.module.css";
import RevealList from "./RevealList";

export default function UpcomingEvents({ count = 3 }: { count?: number }) {
    // Heutiges Datum in Berliner Zeit als "JJJJ-MM-TT"
    const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });

    const upcoming = [...events]
        .filter((e) => e.date >= today)
        .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time))
        .slice(0, count);

    return (
        <section className="section" aria-labelledby="naechste-konzerte">
            <div className={styles.head}>
                <h2 id="naechste-konzerte">Nächste Konzerte</h2>
                <Link className="button button-quiet button-section" href="/kalender">
                    Alle Konzerte
                </Link>
            </div>

            {upcoming.length === 0 ? (
                <p className={calendar.empty}>Aktuell sind keine Termine geplant.</p>
            ) : (
                <RevealList className={calendar.list}>
                    {upcoming.map((e) => (
                        <EventRow key={e.id} e={e} />
                    ))}
                </RevealList>
            )}
        </section>
    );
}