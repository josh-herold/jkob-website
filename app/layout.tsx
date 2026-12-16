import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { asset } from "../lib/asset";
import { baseMetadata } from "../lib/site";
import { OrganizationJsonLd } from "../components/JsonLd";
import { Outfit, Archivo } from "next/font/google";
import ScrollTopLink from "../components/ScrollTopLink";
import MenuDrawer from "../components/MenuDrawer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  ...baseMetadata,
  description:
    "Das Junge Kammerorchester Berlin: junge Musikerinnen und Musiker mit Konzerten in der Berliner Philharmonie und ganz Berlin.",
  icons: {
    icon: asset("/logo-schwarz.png"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${outfit.variable} ${archivo.variable}`} suppressHydrationWarning>
      <body>
        <OrganizationJsonLd />
        <header className="site-header">
          <ScrollTopLink className="logo" href="/">
            <img src={asset("/logo1.png")} alt="JKOB Logo" />
          </ScrollTopLink>

          <div className="header-actions">
            <nav aria-label="Hauptnavigation">
              <Link href="/kalender">KONZERTE</Link>
              <Link className="hide-mobile" href="/orchester">ORCHESTER</Link>
              <Link className="hide-mobile" href="/verein">VEREIN</Link>
              <a
                className="nav-cta"
                href="https://shop.snapticket.de/seller/jugendkammerorchesterberlin-xkzo"
                target="_blank"
                rel="noopener noreferrer"
              >
                TICKETS
              </a>
            </nav>
            <MenuDrawer />
          </div>
        </header>
        {children}

        <footer className="site-footer">
          <div className="site-footer-inner">
            <div className="footer-about">
              <p className="footer-brand">JKOB</p>
              <p>Junges Kammerorchester Berlin. Musik von jungen Menschen für alle.</p>
            </div>

            <nav aria-label="Seiten">

              <ul>
                <li><Link href="/kalender">Konzerte</Link></li>
                <li><Link href="/orchester">Orchester</Link></li>
                <li><Link href="/verein">Verein</Link></li>
                <li>
                  <a
                    href="https://shop.snapticket.de/seller/jugendkammerorchesterberlin-xkzo"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Tickets
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Rechtliches">

              <ul>
                <li><Link href="/impressum">Impressum</Link></li>
                <li><Link href="/datenschutz">Datenschutz</Link></li>
              </ul>
            </nav>

            <div>

              <ul>
                <li><Link href="/kontakt">Kontakt</Link></li>
                <li>
                  <a href="https://www.instagram.com/jkob_berlin?utm_source=qr" target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <p className="footer-copy">© {new Date().getFullYear()} Junges Kammerorchester Berlin - webdesign by <a href="https://www.janoschherold.de" target="_blank" rel="noopener noreferrer">Janosch Herold</a></p>
        </footer>
      </body>
    </html>
  );
}