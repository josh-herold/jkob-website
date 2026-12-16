import styles from "./page.module.css";
import { pageMeta } from "../../lib/site";

export const metadata = pageMeta({
    title: "Datenschutz",
    path: "/datenschutz/",
    description:
        "Datenschutzerklärung des Junges Kammerorchester Berlin e.V.: welche Daten beim Besuch dieser Website verarbeitet werden.",
});

export default function DatenschutzPage() {
    return (
        <main>
            <section className={styles.intro}>
                <h1>Datenschutzerklärung</h1>
                <p className={styles.stand}>Stand: 16.12.2026</p>
            </section>

            <section className="section">
                <dl className={styles.list}>
                    <div>
                        <dt>1. Verantwortlich</dt>
                        <dd>
                            Verantwortlich für die Verarbeitung personenbezogener Daten auf dieser Website ist:
                            <br />
                            Junges Kammerorchester Berlin e.V.
                            <br />
                            Kilian Schubert
                            <br />
                            Albrechtstraße 11
                            <br />
                            10117 Berlin
                            <br />
                            E-Mail: info(at)jkob-berlin.de
                        </dd>
                    </div>

                    <div>
                        <dt>2. Hosting und Server-Logfiles</dt>
                        <dd>
                            Diese Website wird bei der Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen,
                            betrieben. Beim Aufruf der Seite speichert der Server automatisch Daten, die dein Browser
                            übermittelt: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browsertyp und
                            Betriebssystem. Das ist technisch nötig, um die Seite auszuliefern und sicher zu
                            betreiben. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am
                            sicheren, stabilen Betrieb). Die IP-Adresse wird dabei nur gekürzt gespeichert: Bei IPv4
                            wird der letzte Zahlenblock ersetzt, bei IPv6 der hintere Teil der Adresse. Nicht
                            gekürzte Logdaten werden nach sieben Tagen gelöscht. Danach liegen nur noch anonymisierte
                            Daten vor, die keinen Rückschluss auf einzelne Besucherinnen und Besucher zulassen.
                        </dd>
                    </div>

                    <div>
                        <dt>3. Kontaktaufnahme</dt>
                        <dd>
                            Wenn du uns per E-Mail schreibst, speichern wir deine Nachricht und deine Adresse, um
                            dein Anliegen zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b oder f DSGVO. Wir
                            löschen die Daten, sobald sie nicht mehr gebraucht werden und keine gesetzlichen
                            Aufbewahrungspflichten entgegenstehen.
                        </dd>
                    </div>

                    <div>
                        <dt>4. Schriftarten</dt>
                        <dd>
                            Die auf dieser Website verwendeten Schriften werden von unserem eigenen Server
                            ausgeliefert. Dabei wird keine Verbindung zu Servern von Google oder anderen Anbietern
                            aufgebaut.
                        </dd>
                    </div>

                    <div>
                        <dt>5. Externe Links</dt>
                        <dd>
                            Diese Website enthält Links zu externen Angeboten: zum Ticketshop SnapTicket
                            (shop.snapticket.de), zu unserem Instagram-Profil (Meta Platforms Ireland Ltd.) und zur
                            Website der Berliner Philharmoniker. Es handelt sich um einfache Links. Daten werden erst
                            übertragen, wenn du einen Link anklickst und damit unsere Website verlässt. Für die
                            Datenverarbeitung dort ist der jeweilige Anbieter verantwortlich, dessen
                            Datenschutzerklärung du bitte beachtest.
                        </dd>
                    </div>

                    <div>
                        <dt>6. Cookies und Analyse</dt>
                        <dd>
                            Diese Website setzt keine Cookies und speichert keine Daten in deinem Browser. Wir
                            verwenden keine Analyse-, Tracking- oder Werbedienste und binden keine Inhalte von
                            Drittanbietern ein (zum Beispiel Videos, Karten oder Social-Media-Plugins).
                        </dd>
                    </div>

                    <div>
                        <dt>7. Deine Rechte</dt>
                        <dd>
                            Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art.
                            17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und
                            Widerspruch (Art. 21). Eine erteilte Einwilligung kannst du jederzeit mit Wirkung für
                            die Zukunft widerrufen. Wende dich dafür an die oben genannte Adresse.
                        </dd>
                    </div>

                    <div>
                        <dt>8. Beschwerderecht</dt>
                        <dd>
                            Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren. Für Berlin ist das die
                            Berliner Beauftragte für Datenschutz und Informationsfreiheit.
                        </dd>
                    </div>

                    <div>
                        <dt>9. Änderungen</dt>
                        <dd>
                            Wir passen diese Erklärung an, wenn sich die Website oder die rechtlichen Vorgaben
                            ändern. Es gilt die jeweils hier veröffentlichte Fassung.
                        </dd>
                    </div>
                </dl>
            </section>
        </main>
    );
}
