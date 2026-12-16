import type { EventItem } from "../data/events";
import { asset } from "../lib/asset";
import styles from "./Calendar.module.css";

export function toDate(iso: string): Date {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
}

function formatTime(time: string): string {
    const [h, min] = time.split(":");
    return min === "00" ? `${Number(h)} Uhr` : `${time} Uhr`;
}

function Action({ e }: { e: EventItem }) {
    if (e.status === "soldout") return <span className={styles.status}>Ausverkauft</span>;
    if (e.status === "free") return <span className={styles.status}>Eintritt frei</span>;
    if (!e.ticketUrl) return <span className={styles.status}>Karten folgen</span>;
    return (
        <a className="button" href={e.ticketUrl} target="_blank" rel="noopener noreferrer">
            {e.status === "few" ? "Nur noch wenige Karten" : "Karten kaufen"}
        </a>
    );
}

export default function EventRow({ e, past = false }: { e: EventItem; past?: boolean }) {
    const d = toDate(e.date);
    return (
        <li className={styles.row}>
            <time className={styles.date} dateTime={e.date}>
                <span className={styles.day}>{String(d.getDate()).padStart(2, "0")}</span>
                <span className={styles.mon}>
                    {d.toLocaleDateString("de-DE", { month: "short" }).replace(".", "")}
                </span>
                <span className={styles.year}>{d.getFullYear()}</span>
            </time>

            <div className={styles.body}>
                <p className={styles.meta}>
                    {d.toLocaleDateString("de-DE", { weekday: "long" })}, {formatTime(e.time)}
                    <br />
                    {e.venue}
                </p>
                <ul className={styles.tags} aria-label="Art">
                    {e.categories.map((c) => (
                        <li key={c}>{c}</li>
                    ))}
                </ul>
                <h3 className={styles.title}>{e.title}</h3>
                {e.subtitle && <p className={styles.subtitle}>{e.subtitle}</p>}
                {e.performers && (
                    <ul className={styles.plain}>
                        {e.performers.map((p) => (
                            <li key={p}>{p}</li>
                        ))}
                    </ul>
                )}
                {e.program && (
                    <ul className={styles.plain}>
                        {e.program.map((p) => (
                            <li key={p}>{p}</li>
                        ))}
                    </ul>
                )}
                {(e.infoUrl || !past) && (
                    <div className={styles.actions}>
                        {e.infoUrl && (
                            <a className="button button-quiet" href={e.infoUrl} target="_blank"
                                rel="noopener noreferrer">
                                Mehr erfahren
                            </a>
                        )}
                        {!past && <Action e={e} />}
                    </div>
                )}
            </div>

            <figure className={styles.figure}>
                {e.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={asset(e.image)} alt="" loading="lazy" />
                ) : (
                    <div className={styles.placeholder} aria-hidden="true" />
                )}
                {e.imageCredit && <figcaption>{e.imageCredit}</figcaption>}
            </figure>
        </li>
    );
}