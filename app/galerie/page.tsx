import type { Metadata } from "next";
import Gallery from "../../components/Gallery";
import styles from "./page.module.css";

export const metadata: Metadata = {
    title: "Galerie",
    description: "Fotos von Konzerten, Proben und hinter den Kulissen.",
};

export default function GaleriePage() {
    return (
        <div className={styles.dark}>
            <main>
                <section className={styles.intro}>
                    <h1>Galerie</h1>
                </section>
                <Gallery />
            </main>
        </div>
    );
}