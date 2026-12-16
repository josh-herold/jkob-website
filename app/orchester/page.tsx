import Members from "../../components/Members";
import { orchestra } from "../../data/orchestra";
import { asset } from "../../lib/asset";
import styles from "./page.module.css";
import Reveal from "../../components/Reveal";
import { pageMeta } from "../../lib/site";

export const metadata = pageMeta({
    title: "Orchester",
    path: "/orchester/",
    description:
        "Das Junge Kammerorchester Berlin: wer wir sind, wer bei uns spielt und wer dirigiert.",
});

export default function OrchesterPage() {
    return (
        <main>
            <section className={styles.hero}>
                <div
                    className={styles.wallpaper}
                    style={{ backgroundImage: `url(${asset("/header-neu.webp")})` }}
                    role="img"
                    aria-label="Das gesamte Orchester auf der Bühne"
                />
                <div className={styles.shade} />
                <div className={styles.heroText}>
                    <h1>Das Orchester</h1>
                    <p>Junge Musikerinnen und Musiker aus aller Welt.</p>
                </div>
            </section>

            <section className={styles.intro}>

                <Reveal className={styles.text}>
                    <p>
                        Unsere Projekte sind vielfältig und reichen von Konzerten im großen Saal der Philharmonie zusammen mit Musiker*innen der Berliner Philharmoniker über besondere Konzertformate und Experimente mit den Potentialen von Aufführungen, die alle Sinne ansprechen wollen, bis hin zu Uraufführungen junger, zeitgenössischer Komponist:innen. Bei unseren Probenphasen profitieren alle Nachwuchsmusiker*innen und ambitionierten Amateure von den exzellenten, ebenfalls noch jungen Profimusiker:innen, die als Stimmprobendozent*innen hilfreiche Tipps geben und selbst auch als Verstärkung und Vorbilder mitspielen.

                    </p>
                    <p>
                        Besondere Dozent:innen waren bei den Streichern zum Beispiel schon Raimar Orlovsky, Kotowa Machida, Peter Riegelbauer, Matthew Hunter und Christoph Igelbrink, bei den Bläsern Paolo Mendes und Andreas Ottensamer.
                        Gleichzeitig können wertvolle Erfahrungen in musikalischen Führungspositionen und beim Anleiten von Proben gesammelt werden. Insgesamt profitieren bei uns alle von der gemischten Altersstruktur von Jugendlichen LJO Mitgliedern bis zu Studierenden, die ihr Instrument auf hohem Niveau spielen.
                    </p>
                    <p>
                        Durch diesen regen Wissens- und Erfahrungsaustausch wächst das Orchester stetig über sich hinaus.
                        Unsere Probenphasen sind kurz und intensiv und ermöglichen uns so eine gute Vorbereitung unserer Konzerte auch für Mitspielende, die einen wöchentlichen Probentermin nicht einrichten können.
                    </p>
                    <p>
                        Wir sind ein selbstorganisierter und selbstbestimmter gemeinnütziger Verein, der es jedem und jeder seiner Mitglieder ermöglicht, sich in die Projektgestaltung und Vereinsarbeit einzubringen. Unser Engagement spiegelt sich in unserer Spielfreude wider.
                    </p>

                </Reveal>
            </section>

            {/* <Members
                items={orchestra}
                title="Die Musikerinnen und Musiker"
                id="musiker"
                animate={false}
            /> */}
        </main>
    );
}