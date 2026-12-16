import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
    title: "Impressum",
};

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