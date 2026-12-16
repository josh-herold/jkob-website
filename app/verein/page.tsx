import Link from "next/link";
import Reveal from "../../components/Reveal";
import { asset } from "../../lib/asset";
import styles from "./page.module.css";
import { pageMeta } from "../../lib/site";

export const metadata = pageMeta({
    title: "Verein",
    path: "/verein/",
    description:
        "Der selbstorganisierte, gemeinnützige Verein hinter dem Jungen Kammerorchester Berlin.",
});

export default function VereinPage() {
    return (
        <main>
            <section className={styles.hero}>
                <div
                    className={styles.wallpaper}
                    style={{ backgroundImage: `url(${asset("/gallery/orchester.webp")})` }}
                    role="img"
                    aria-label="Das Junge Kammerorchester Berlin gemeinsam auf der Bühne"
                />
                <div className={styles.shade} />
                <div className={styles.heroText}>
                    <h1>Der Verein</h1>
                    <p>Gemeinsam Musik und Projekte möglich machen.</p>
                </div>
            </section>

            <section className={styles.intro}>
                <Reveal className={styles.text}>
                    <h2>Selbstbestimmt und gemeinsam</h2>
                    <p>
                        Das Junge Kammerorchester Berlin ist ein selbstorganisierter,
                        selbstbestimmter und gemeinnütziger Verein. Wir gestalten unsere
                        Projekte und die Vereinsarbeit gemeinsam.
                    </p>
                    <p>
                        Jedes Mitglied kann eigene Ideen einbringen und sich an der
                        Projektgestaltung beteiligen. So können alle das JKOB nicht nur
                        musikalisch, sondern auch im Vereinsleben mitprägen.
                    </p>
                    <p>
                        Du möchtest mehr über den Verein erfahren? <Link href="/kontakt">Nimm Kontakt mit uns auf.</Link>
                    </p>
                </Reveal>
            </section>
        </main>
    );
}