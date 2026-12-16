import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
    title: "Kontakt",
};

export default function KontaktPage() {
    return (
        <main>
            <section className={styles.intro}>
                <h1>Kontakt</h1>

            </section>

            <section className="section">
                <dl className={styles.list}>
                    <div>
                        <dt>E-Mail</dt>
                        <dd>
                            <a href="mailto:info(at)jkob-berlin.de">info(at)jkob-berlin.de</a>
                        </dd>
                    </div>
                    <div>
                        <dt>Telefon</dt>
                        <dd>
                            0175 7148481
                        </dd>
                    </div>
                    <div>
                        <dt>Adresse</dt>
                        <dd>
                            Kilian Schubert<br />
                            Albrecht Str. 11<br />
                            10117 Berlin

                        </dd>
                    </div>
                </dl>
                <a className="button" href="mailto:info(at)jkob-berlin.de">
                    E-Mail schreiben
                </a>
            </section>
        </main>
    );
}