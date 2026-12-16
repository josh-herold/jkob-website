"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Reveal.module.css";

type Props = {
    children: React.ReactNode;
    className?: string;
};

export default function Reveal({ children, className }: Props) {
    const ref = useRef<HTMLDivElement>(null);
    const [armed, setArmed] = useState(false);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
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
            { threshold: 0.15 },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={[className, armed && styles.armed, visible && styles.in]
                .filter(Boolean)
                .join(" ")}
        >
            {children}
        </div>
    );
}