"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { members, type Member } from "../data/members";
import { asset } from "../lib/asset";
import styles from "./Members.module.css";

type Props = {
  items?: Member[];
  title?: string;
  id?: string;
  animate?: boolean;
  linkHref?: string;
  linkLabel?: string;
};

export default function Members({
  items = members,
  title = "Das Orchester stellt sich vor",
  id = "orchester",
  animate = true,
  linkHref,
  linkLabel = "Das ganze Orchester",
}: Props) {
  const listRef = useRef<HTMLUListElement>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = listRef.current;
    if (!el || !animate) return;

    // Wer weniger Bewegung wünscht, sieht die Karten sofort
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setArmed(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [animate]);

  return (
    <section id={id} className={`section ${styles.wrap}`}>
      <h2>{title}</h2>

      <ul ref={listRef} className={styles.grid}>
        {items.map((m, i) => (
          <li
            key={`${m.name}-${m.role}-${i}`}
            className={[styles.card, armed && styles.armed, visible && styles.in]
              .filter(Boolean)
              .join(" ")}
            style={{ "--i": i } as React.CSSProperties}
          >
            <figure className={styles.figure}>
              {m.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(m.image)} alt="" loading="lazy" />
              ) : (
                <div className={styles.placeholder} aria-hidden="true" />
              )}
              {m.imageCredit && <figcaption>{m.imageCredit}</figcaption>}
            </figure>
            <h3 className={styles.name}>
              {m.href ? (
                <a className={styles.link} href={m.href}>
                  {m.name}
                </a>
              ) : (
                m.name
              )}
            </h3>
            <p className={styles.role}>{m.role}</p>
            {m.href && <p className={styles.more}>Mehr Infos</p>}
          </li>
        ))}
      </ul>

      {linkHref && (
        <div className={styles.footerLink}>
          <Link className="button button-quiet button-section" href={linkHref}>
            {linkLabel}
          </Link>
        </div>
      )}
    </section>
  );
}