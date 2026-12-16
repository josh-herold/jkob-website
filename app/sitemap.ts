import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const base = "https://jkob-berlin.de";

export default function sitemap(): MetadataRoute.Sitemap {
    const pages = ["", "kalender", "orchester", "verein", "galerie", "kontakt", "impressum", "datenschutz"];
    return pages.map((p) => ({
        url: p ? `${base}/${p}/` : `${base}/`,
    }));
}