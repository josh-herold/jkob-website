import { asset } from "../lib/asset";
import styles from "./page.module.css";
import Slider from "../components/Slider";
import Members from "../components/Members";
import PhotoStrip from "../components/PhotoStrip";
import UpcomingEvents from "../components/UpcomingEvents";
import { pageMeta } from "../lib/site";
import { EventsJsonLd } from "../components/JsonLd";

export const metadata = pageMeta({
    path: "/",
    description:
        "Das Junge Kammerorchester Berlin: junge Musikerinnen und Musiker mit Konzerten in der Berliner Philharmonie und ganz Berlin. Aktuelle Termine und Tickets.",
});

const BAR_COUNT = 7;


export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <h1 className={styles.title}>
          <span className={styles.line}>Junges</span>
          <span className={`${styles.line} ${styles.outline}`}>
            Kammer<br className={styles.mobileBreak} />orchester
          </span>
          <span className={styles.line}>Berlin</span>
        </h1>



        <div
          className={styles.bars}
          style={{ "--n": BAR_COUNT, "--hero-image": `url(${asset("/gallery/orchester.webp")})` } as React.CSSProperties}
          role="img"
          aria-label="Landschaft mit Hügeln und Sonne"
        >
          {Array.from({ length: BAR_COUNT }, (_, i) => (
            <div key={i} className={styles.bar}>
              <div
                className={styles.slice}
                style={{ "--i": i } as React.CSSProperties}
              />
            </div>
          ))}
        </div>

      </section>
      <Slider />
      <UpcomingEvents />
      <EventsJsonLd />
      <Members linkHref="/orchester" linkLabel="Das ganze Orchester" />
      <PhotoStrip />


    </main>
  );
}