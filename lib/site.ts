import type { Metadata } from "next";

/** Die echte Adresse der Website. Canonical-Links, Sitemap und Vorschaubilder zeigen immer hierhin. */
export const SITE_URL = "https://jkob-berlin.de";
export const SITE_NAME = "JKOB – Junges Kammerorchester Berlin";

/**
 * Die Testversion auf GitHub Pages wird mit basePath gebaut (/jkob-website).
 * Sie soll nicht bei Google landen, sonst gibt es die Seite doppelt.
 */
export const IS_PREVIEW = Boolean(process.env.NEXT_PUBLIC_BASE_PATH);

const OG_IMAGE = {
    url: "/og-image.jpg",
    width: 1200,
    height: 630,
    alt: "Das Junge Kammerorchester Berlin auf der Bühne",
};

/** Gemeinsame Einstellungen für alle Seiten (im Root-Layout verwendet). */
export const baseMetadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: {
        default: SITE_NAME,
        template: `%s | ${SITE_NAME}`,
    },
    applicationName: SITE_NAME,
    robots: IS_PREVIEW ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
        type: "website",
        locale: "de_DE",
        siteName: SITE_NAME,
        images: [OG_IMAGE],
    },
    twitter: {
        card: "summary_large_image",
        images: [OG_IMAGE.url],
    },
};

type PageMetaInput = {
    /** Seitentitel ohne Orchestername, z. B. "Galerie". Leer lassen für die Startseite. */
    title?: string;
    description: string;
    /** Pfad der Seite mit / am Ende, z. B. "/galerie/". */
    path: string;
};

/**
 * Metadaten für eine einzelne Seite: Titel, Beschreibung, Canonical-Link und
 * Vorschau beim Teilen (Open Graph). In jeder page.tsx verwenden:
 *
 *   export const metadata = pageMeta({ title: "Galerie", description: "…", path: "/galerie/" });
 */
export function pageMeta({ title, description, path }: PageMetaInput): Metadata {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
    return {
        ...(title ? { title } : { title: { absolute: SITE_NAME } }),
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            locale: "de_DE",
            siteName: SITE_NAME,
            url: path,
            title: fullTitle,
            description,
            images: [OG_IMAGE],
        },
        twitter: {
            card: "summary_large_image",
            title: fullTitle,
            description,
            images: [OG_IMAGE.url],
        },
    };
}
