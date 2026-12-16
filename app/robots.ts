import type { MetadataRoute } from "next";
import { IS_PREVIEW, SITE_URL } from "../lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
    // Die Testversion auf GitHub Pages hat zusätzlich "noindex" in jeder Seite (siehe lib/site.ts).
    return {
        rules: { userAgent: "*", allow: "/", disallow: "/admin/" },
        ...(IS_PREVIEW ? {} : { sitemap: `${SITE_URL}/sitemap.xml` }),
    };
}
