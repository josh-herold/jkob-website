"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { asset } from "../lib/asset";
import styles from "./PhotoStrip.module.css";

// Hier die drei Bilder eintragen (Dateien in public/gallery/).
// "from": -1 = kommt von links, 1 = kommt von rechts.
const photos = [
  { src: "/gallery/1.webp", color: "#ffffff", from: -1 },
  { src: "/gallery/2.webp", color: "#ffffff", from: 1 },
  { src: "/gallery/3.webp", color: "#ffffff", from: -1 },
];

export default function PhotoStrip() {
  const stripRef = useRef<HTMLAnchorElement>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setArmed(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" aria-labelledby="galerie-titel">
      <div className={styles.head}>

      </div>

      <Link
        ref={stripRef}
        href="/galerie"
        className={[styles.strip, armed && styles.armed, visible && styles.in]
          .filter(Boolean)
          .join(" ")}
        tabIndex={-1}
        aria-hidden="true"
      >
        {photos.map((p, i) => (
          <div
            key={p.src}
            className={styles.photo}
            style={
              { backgroundColor: p.color, "--i": i, "--d": p.from } as React.CSSProperties
            }
          >
            <div className={styles.image} style={{ backgroundImage: `url(${asset(p.src)})` }} />
          </div>
        ))}
      </Link>
      <Link className={`button button-quiet ${styles.galleryButton}`} href="/galerie">
        Zur Galerie
      </Link>
    </section>
  );
}