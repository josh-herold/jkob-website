import { events } from "../data/events";
import calendar from "./Calendar.module.css";
import styles from "./UpcomingEvents.module.css";
import EventRow from "./EventRow";
import RevealList from "./RevealList";

export default function PastConcerts() {
    const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });

    const past = [...events]
        .filter((event) => event.date < today)
        .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time));

    return (
        <section className="section" aria-labelledby="vergangene-konzerte">
            <div className={styles.head}>
                <h2 id="vergangene-konzerte">Vergangene Konzerte</h2>
            </div>

            {past.length === 0 ? (
                <p className={calendar.empty}>Bisher sind keine vergangenen Konzerte eingetragen.</p>
            ) : (
                <RevealList className={calendar.list}>
                    {past.map((event) => (
                        <EventRow key={event.id} e={event} past />
                    ))}
                </RevealList>
            )}
        </section>
    );
}
