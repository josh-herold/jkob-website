# Next.js Startpunkt

Next.js (App Router) mit TypeScript und einer eigenen CSS-Datei.

## Start

```bash
npm install
npm run dev
```

Dann http://localhost:3000 öffnen.

## Befehle

- `npm run dev` startet den Entwicklungsserver
- `npm run build` erzeugt die Produktionsversion
- `npm run start` startet die gebaute Version
- `npm run typecheck` prüft die Typen

Benötigt Node.js 20.9 oder neuer.

## Struktur

- `app/layout.tsx` Rahmen, Titel, Sprache
- `app/page.tsx` Startseite
- `app/globals.css` alle Stile, Farben oben als Variablen
- `public/` Bilder und Icons
