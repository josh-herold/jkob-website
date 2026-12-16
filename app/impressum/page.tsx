import styles from "./page.module.css";
import { pageMeta } from "../../lib/site";

export const metadata = pageMeta({
    title: "Impressum",
    path: "/impressum/",
    description:
        "Impressum des Junges Kammerorchester Berlin e.V. mit Anschrift, Vertretung und Kontakt.",
});

export default function ImpressumPage() {
    return (
        <main>
            <section className={styles.intro}>
                <h1>Impressum</h1>

            </section>

            <section className="section">
                <dl className={styles.list}>
                    <div>
                        <dt>Junges Kammerorchester Berlin e.V.</dt>
                        <dd>
                            Vorsitzender - Kilian Schubert<br />
                            Stellv. Vorsitzender - Gwendal Schmeling<br />

                        </dd>
                    </div>
                    <div>
                        <dt>Adresse</dt>
                        <dd>
                            Albrechtstrasse 11<br />

                            10117 Berlin<br />

                        </dd>
                    </div>
                    <div>
                        <dt>E-Mail</dt>
                        <dd>
                            <a href="mailto:info(at)jkob-berlin.de">info(at)jkob-berlin.de</a>
                        </dd>
                    </div>
                    <div>
                        <dt>Telefon</dt>
                        <dd>
                            +49 172 5640706
                        </dd>
                    </div>

                </dl>

            </section>
        </main>
    );
}