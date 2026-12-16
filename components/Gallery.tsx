"use client";

import { useRef, useState } from "react";
import { photos, type Photo } from "../data/gallery";
import { asset } from "../lib/asset";
import styles from "./Gallery.module.css";

function GalleryThumbnail({
    photo,
    index,
    onOpen,
}: {
    photo: Photo;
    index: number;
    onOpen: () => void;
}) {
    const [loaded, setLoaded] = useState(false);

    return (
        <li className={styles.item}>
            <button
                type="button"
                className={styles.thumb}
                onClick={onOpen}
                aria-label={`${photo.alt} vergrößern`}
            >
                <span className={`${styles.media} ${loaded ? styles.mediaLoaded : ""}`}>
                    <span className={styles.placeholder} aria-hidden="true" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        className={loaded ? styles.imageLoaded : ""}
                        src={asset(photo.src)}
                        alt=""
                        width={photo.w}
                        height={photo.h}
                        loading={index < 2 ? "eager" : "lazy"}
                        fetchPriority={index === 0 ? "high" : "low"}
                        decoding="async"
                        onLoad={() => setLoaded(true)}
                    />
                </span>
                <span className={styles.caption}>{photo.alt}</span>
            </button>
        </li>
    );
}

export default function Gallery() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const touchX = useRef<number | null>(null);
    const [current, setCurrent] = useState<number | null>(null);

    const photo = current !== null ? photos[current] : null;

    function open(i: number) {
        setCurrent(i);
        dialogRef.current?.showModal();
    }

    function close() {
        dialogRef.current?.close();
    }

    function step(dir: -1 | 1) {
        setCurrent((c) => (c === null ? c : (c + dir + photos.length) % photos.length));
    }

    function onKeyDown(e: React.KeyboardEvent<HTMLDialogElement>) {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
    }

    function onTouchEnd(e: React.TouchEvent) {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) step(dx > 0 ? -1 : 1);
    }

    return (
        <div>
            <ul className={styles.grid}>
                {photos.map((ph, i) => (
                    <GalleryThumbnail key={ph.src} photo={ph} index={i} onOpen={() => open(i)} />
                ))}
            </ul>

            <dialog
                ref={dialogRef}
                className={styles.lightbox}
                aria-label="Bildergalerie"
                onKeyDown={onKeyDown}
                onClose={() => setCurrent(null)}
                onClick={(e) => {
                    if (e.target === dialogRef.current) close();
                }}
            >
                {photo && (
                    <div
                        className={styles.stage}
                        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
                        onTouchEnd={onTouchEnd}
                    >
                        <div className={styles.toolbar}>
                            <span className={styles.eyebrow}>
                                JKOB <span className={styles.separator}>/</span> GALERIE
                            </span>
                            <button type="button" className={styles.closeBtn} onClick={close} aria-label="Schließen">
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="m6 6 12 12M18 6 6 18" />
                                </svg>
                                <span>Schließen</span>
                            </button>
                        </div>

                        <figure className={styles.figure}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={asset(photo.src)} alt={photo.alt} />
                            <figcaption>
                                <span className={styles.photoTitle}>{photo.alt}</span>
                                {photo.credit && <span className={styles.credit}>{photo.credit}</span>}
                                <span className={styles.count}>
                                    {String((current ?? 0) + 1).padStart(2, "0")}
                                    <span className={styles.countTotal}> / {String(photos.length).padStart(2, "0")}</span>
                                </span>
                            </figcaption>
                        </figure>

                        <button type="button" className={`${styles.nav} ${styles.prev}`} onClick={() => step(-1)} aria-label="Vorheriges Foto">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="m15 18-6-6 6-6" />
                            </svg>
                        </button>
                        <button type="button" className={`${styles.nav} ${styles.next}`} onClick={() => step(1)} aria-label="Nächstes Foto">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="m9 18 6-6-6-6" />
                            </svg>
                        </button>
                    </div>
                )}
            </dialog>
        </div>
    );
}