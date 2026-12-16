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
    <main className={styles.page}>
      <h1>Datenschutzerklärung</h1>
      <p className={styles.stand}>Stand: 8.10.2026</p>

      <h2>1. Verantwortlich</h2>
      <p>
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
      </p>

      <h2>2. Hosting und Server-Logfiles</h2>
      <p>
        Diese Website wird bei Hetzner GmbH betrieben. Beim Aufruf der Seite
        speichert der Server automatisch Daten, die dein Browser übermittelt: IP-Adresse, Datum
        und Uhrzeit, aufgerufene Seite, Browsertyp und Betriebssystem. Das ist technisch nötig,
        um die Seite auszuliefern und sicher zu betreiben. Rechtsgrundlage ist Art. 6 Abs. 1 lit.
        f DSGVO (berechtigtes Interesse am sicheren, stabilen Betrieb). Die Logdaten werden
        nach [Dauer, laut Hoster] gelöscht.
      </p>

      <h2>3. Kontaktaufnahme</h2>
      <p>
        Wenn du uns per E-Mail schreibst, speichern wir deine Nachricht und deine Adresse, um
        dein Anliegen zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b oder f DSGVO. Wir
        löschen die Daten, sobald sie nicht mehr gebraucht werden und keine gesetzlichen
        Aufbewahrungspflichten entgegenstehen.
      </p>

      <h2>4. Schriftarten</h2>
      <p>
        Die auf dieser Website verwendeten Schriften werden von unserem eigenen Server
        ausgeliefert. Dabei wird keine Verbindung zu Servern von Google oder anderen Anbietern
        aufgebaut.
      </p>

      <h2>5. Externe Links</h2>
      <p>
        Diese Website enthält Links zu externen Angeboten, zum Beispiel zum Ticketshop bei
        [Anbieter, z. B. SnapTicket] und zu [Instagram]. Beim Anklicken verlässt du unsere
        Website. Für die Datenverarbeitung dort ist der jeweilige Anbieter verantwortlich, dessen
        Datenschutzerklärung du bitte beachtest.
      </p>

      <h2>6. Cookies und Analyse</h2>
      <p>
        [..]
      </p>

      <h2>7. Deine Rechte</h2>
      <p>
        Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art.
        17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und
        Widerspruch (Art. 21). Eine erteilte Einwilligung kannst du jederzeit mit Wirkung für
        die Zukunft widerrufen. Wende dich dafür an die oben genannte Adresse.
      </p>

      <h2>8. Beschwerderecht</h2>
      <p>
        Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren. Für Berlin ist das die
        Berliner Beauftragte für Datenschutz und Informationsfreiheit.
      </p>

      <h2>9. Änderungen</h2>
      <p>
        Wir passen diese Erklärung an, wenn sich die Website oder die rechtlichen Vorgaben
        ändern. Es gilt die jeweils hier veröffentlichte Fassung.
      </p>
    </main>
  );
}