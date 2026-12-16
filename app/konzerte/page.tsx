import PastConcerts from "../../components/PastConcerts";
import styles from "./page.module.css";
import { pageMeta } from "../../lib/site";

export const metadata = pageMeta({
    title: "Konzerte",
    path: "/konzerte/",
    description:
        "Aktuelle Konzerte und Rückblick auf vergangene Auftritte des Jungen Kammerorchesters Berlin.",
});

export default function KonzertePage() {
    return (
        <main>
            <section className={styles.intro}>
                <h1>Konzerte</h1>
                <p className="lead">
                    Aktuelle Termine und ein Rückblick auf vergangene Auftritte.
                </p>
            </section>
            <PastConcerts />
        </main>
    );
}