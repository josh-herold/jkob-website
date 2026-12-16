import type { Metadata } from "next";
import PastConcerts from "../../components/PastConcerts";
import styles from "./page.module.css";

export const metadata: Metadata = {
    title: "Konzerte",
};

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