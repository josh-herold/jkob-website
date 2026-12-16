import Reveal from "../../components/Reveal";
import ViolinHero from "../../components/ViolinHero";
import styles from "../orchester/page.module.css";
import { pageMeta } from "../../lib/site";

export const metadata = pageMeta({
    title: "Zweites Orchester",
    path: "/orchester-zwei/",
    description:
        "Informationen zum zweiten Orchester des Jungen Kammerorchesters Berlin.",
});

export default function ZweitesOrchesterPage() {
    return (
        <main>
            <section className={`${styles.hero} ${styles.threeHero}`}>
                <ViolinHero />
                <div className={styles.shade} />
                <div className={styles.heroText}>
                    <h1>Das zweite Orchester</h1>
                    <p>Eine neue Seite für unser weiteres Orchesterangebot.</p>
                </div>
            </section>

            <section className={styles.intro}>
                <Reveal className={styles.text}>
                    <p>
                        Diese Seite ist als eigenständige Unterseite für das zweite
                        Orchester angelegt.
                    </p>
                    <p>
                        Die Inhalte können hier unabhängig von der bestehenden
                        Orchester-Seite ergänzt werden.
                    </p>
                </Reveal>
            </section>
        </main>
    );
}
