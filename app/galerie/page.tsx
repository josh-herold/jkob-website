import Gallery from "../../components/Gallery";
import styles from "./page.module.css";
import { pageMeta } from "../../lib/site";

export const metadata = pageMeta({
    title: "Galerie",
    path: "/galerie/",
    description:
        "Fotos des Jungen Kammerorchesters Berlin von Konzerten, Proben und hinter den Kulissen.",
});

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