"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import styles from "./MenuDrawer.module.css";

// Hier pflegst du die Links des Menüs.
const links = [
    { label: "Start", href: "/" },
    { label: "Konzerte", href: "/kalender" },
    { label: "Orchester", href: "/orchester" },
    { label: "Verein", href: "/verein" },
    { label: "Galerie", href: "/galerie" },
    { label: "Kontakt", href: "/kontakt" },
];

const legal = [
    { label: "Impressum", href: "/impressum" },
    { label: "Datenschutz", href: "/datenschutz" },
];

const TICKETS = "https://shop.snapticket.de/seller/jugendkammerorchesterberlin-xkzo";
const INSTAGRAM = "https://www.instagram.com/jkob_berlin?utm_source=qr";

export default function MenuDrawer() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const timer = useRef<number | undefined>(undefined);
    const [open, setOpen] = useState(false);

    function openMenu() {
        const d = dialogRef.current;
        if (!d) return;
        window.clearTimeout(timer.current);
        if (!d.open) {
            d.showModal();
            void d.offsetWidth; // Startzustand anwenden, damit die Animation läuft
        }
        setOpen(true);
    }

    function closeMenu() {
        const d = dialogRef.current;
        if (!d || !d.open) return;
        setOpen(false);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        timer.current = window.setTimeout(() => d.close(), reduce ? 0 : 350);
    }

    return (
        <>
            <button
                type="button"
                className={styles.burger}
                onClick={openMenu}
                aria-label="Menü öffnen"
                aria-haspopup="dialog"
                aria-expanded={open}
            >
                <span />
                <span />
                <span />
            </button>

            <dialog
                ref={dialogRef}
                className={`${styles.drawer} ${open ? styles.open : ""}`}
                aria-label="Menü"
                onCancel={(e) => {
                    e.preventDefault(); // Esc: erst die Ausfahr-Animation, dann schließen
                    closeMenu();
                }}
                onClick={(e) => {
                    if (e.target === dialogRef.current) closeMenu(); // Klick neben das Panel
                }}
            >
                <div className={styles.inner}>
                    <div className={styles.top}>
                        <button type="button" className={styles.close} onClick={closeMenu} aria-label="Menü schließen">
                            ×
                        </button>
                    </div>

                    <nav aria-label="Seiten">
                        <ul className={styles.list}>
                            {links.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} onClick={closeMenu}>
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <a
                        className={`button ${styles.cta}`}
                        href={TICKETS}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Tickets
                    </a>

                    <ul className={styles.legal}>
                        {legal.map((l) => (
                            <li key={l.href}>
                                <Link href={l.href} onClick={closeMenu}>
                                    {l.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                                Instagram
                            </a>
                        </li>
                    </ul>
                </div>
            </dialog>
        </>
    );
}