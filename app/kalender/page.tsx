import type { Metadata } from "next";
import Calendar from "../../components/Calendar";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Kalender",
  description: "Alle Konzerte und Auftritte im Überblick.",
};

export default function KalenderPage() {
  return (
    <main>
      <section className={styles.intro}>
        <h1>Konzertkalender</h1>
        <p className="lead">Alle Auftritte im Überblick. Filtere nach Art oder suche nach einem Werk.</p>
      </section>
      <Calendar />
    </main>
  );
}
