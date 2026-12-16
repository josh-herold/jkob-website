"use client";

import { useEffect, useRef } from "react";
import styles from "./RevealList.module.css";

type Props = {
    children: React.ReactNode;
    className?: string;
};

export default function RevealList({ children, className }: Props) {
    const ref = useRef<HTMLUListElement>(null);

    // Läuft nach jedem Rendern, damit auch neu hinzugekommene Zeilen erfasst werden
    useEffect(() => {
        const list = ref.current;
        if (!list) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries
                    .filter((entry) => entry.isIntersecting)
                    .forEach((entry, n) => {
                        const el = entry.target as HTMLElement;
                        el.style.transitionDelay = `${n * 0.15}s`;
                        el.classList.add(styles.in);
                        observer.unobserve(el);
                    });
            },
            { threshold: 0.15, rootMargin: "0px 0px -12% 0px" },
        );

        (Array.from(list.children) as HTMLElement[]).forEach((el) => {
            if (el.classList.contains(styles.in)) return; // schon eingefahren
            el.classList.add(styles.item);
            observer.observe(el);
        });

        return () => observer.disconnect();
    });

    return (
        <ul ref={ref} className={className}>
            {children}
        </ul>
    );
}