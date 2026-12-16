import Calendar from "../../components/Calendar";
import styles from "./page.module.css";
import { pageMeta } from "../../lib/site";
import { EventsJsonLd } from "../../components/JsonLd";

export const metadata = pageMeta({
    title: "Kalender",
    path: "/kalender/",
    description:
        "Alle Konzerte des Jungen Kammerorchesters Berlin mit Datum, Ort, Programm und Tickets im Überblick.",
});

export default function KalenderPage() {
  return (
    <main>
      <section className={styles.intro}>
        <h1>Konzertkalender</h1>
        <p className="lead">Alle Auftritte im Überblick. Filtere nach Art oder suche nach einem Werk.</p>
      </section>
      <Calendar />
      <EventsJsonLd />
    </main>
  );
}
