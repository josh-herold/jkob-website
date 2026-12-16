"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { asset } from "../lib/asset";
import styles from "./Slider.module.css";

const INTERVAL_MS = 3000;

type Slide = {
  src: string;
  alt: string;
  color: string; // Ersatzfarbe, solange das Bild fehlt
  title: string;
  text: string;
  href?: string; // optional: ohne Wert ist der Slide nicht klickbar
};

const slides: Slide[] = [
  {
    src: "/neujahr.jpeg",
    alt: "Das Orchester bei einem Konzert",
    color: "transparent",
    title: "Neujahrsskonzert des JKOB",
    text: "10. Januar 2027, UdK Großer Saal, 20 Uhr.",
    href: "https://shop.snapticket.de/event/neujahrskonzert-des-jkob-0l4d1x",
  },
  {
    src: "/image.jpg",
    alt: "Probe mit Dirigent",
    color: "white",
    title: "Proben",
    text: "Wir proben wöchentlich und arbeiten in Phasen auf die Konzerte hin.",
  },
];

export default function Slider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const hovered = useRef(false);
  const lastTouch = useRef(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return; // wer weniger Bewegung wünscht, bekommt keinen Autoplay

    const timer = window.setInterval(() => {
      if (hovered.current) return;
      if (Date.now() - lastTouch.current < INTERVAL_MS) return;
      if (document.hidden) return;

      const current = Math.round(el.scrollLeft / el.clientWidth);
      const next = (current + 1) % slides.length;
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  function markTouched() {
    lastTouch.current = Date.now();
  }

  return (
    <section
      className={styles.slider}
      aria-label="Bildergalerie"
      onMouseEnter={() => (hovered.current = true)}
      onMouseLeave={() => (hovered.current = false)}
      onFocus={() => (hovered.current = true)}
      onBlur={() => (hovered.current = false)}
    >
      <div
        ref={trackRef}
        className={styles.track}
        tabIndex={0}
        onPointerDown={markTouched}
        onWheel={markTouched}
        onKeyDown={markTouched}
      >
        {slides.map((s) => (
          <figure
            key={s.title}
            className={styles.slide}
            style={{ "--c": s.color } as React.CSSProperties}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={styles.image} src={asset(s.src)} alt={s.alt} loading="lazy" />

            {s.href &&
              (s.href.startsWith("http") ? (
                <a
                  className={styles.cover}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.title}: mehr erfahren (öffnet in neuem Fenster)`}
                />
              ) : (
                <Link
                  className={styles.cover}
                  href={s.href}
                  aria-label={`${s.title}: mehr erfahren`}
                />
              ))}

            <figcaption className={styles.box}>
              <strong>{s.title}</strong>
              <span>{s.text}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}