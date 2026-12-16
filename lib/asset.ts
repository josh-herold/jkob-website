/**
 * Setzt den basePath vor Pfade aus dem public-Ordner.
 * Auf GitHub Pages liegt die Seite unter /jkob-website/, lokal und mit
 * eigener Domain unter /. Der Wert kommt aus next.config.ts (NEXT_PUBLIC_BASE_PATH).
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
    if (!path.startsWith("/")) return path;
    return `${basePath}${path}`;
}
