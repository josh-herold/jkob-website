import { events, type EventItem, type TicketStatus } from "../data/events";
import { SITE_NAME, SITE_URL } from "../lib/site";

/**
 * Strukturierte Daten (schema.org) für Google. Damit kann Google das Orchester
 * und die Konzerte mit Datum, Ort und Tickets direkt in den Suchergebnissen zeigen.
 * Testen: https://search.google.com/test/rich-results
 */

function JsonLdScript({ data }: { data: object }) {
    return (
        <script
            type="application/ld+json"
            // "<" escapen, damit Text aus den Daten das Script-Tag nicht beenden kann
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
        />
    );
}

const organization = {
    "@type": "MusicGroup",
    "@id": `${SITE_URL}/#orchester`,
    name: "Junges Kammerorchester Berlin",
    alternateName: ["JKOB", "Junges Kammerorchester Berlin e.V."],
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo-schwarz.png`,
    image: `${SITE_URL}/og-image.jpg`,
    genre: "Klassische Musik",
    email: "info@jkob-berlin.de",
    address: {
        "@type": "PostalAddress",
        streetAddress: "Albrechtstraße 11",
        postalCode: "10117",
        addressLocality: "Berlin",
        addressCountry: "DE",
    },
};

export function OrganizationJsonLd() {
    return (
        <JsonLdScript
            data={{
                "@context": "https://schema.org",
                "@graph": [
                    organization,
                    {
                        "@type": "WebSite",
                        "@id": `${SITE_URL}/#website`,
                        name: SITE_NAME,
                        url: `${SITE_URL}/`,
                        inLanguage: "de-DE",
                        publisher: { "@id": organization["@id"] },
                    },
                ],
            }}
        />
    );
}

/** "2027-1-10" -> "2027-01-10" (in events.ts sind auch einstellige Monate/Tage erlaubt) */
function normalizeDate(date: string): string {
    const [y, m, d] = date.split("-");
    return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
}

/** Datum + Uhrzeit mit Berliner Zeitzone, z. B. "2026-10-13T20:00:00+02:00" (Sommerzeit beachtet) */
function toIsoBerlin(date: string, time: string): string {
    const day = normalizeDate(date);
    const [h = "00", min = "00"] = time.split(":");
    const local = `${day}T${h.padStart(2, "0")}:${min.padStart(2, "0")}:00`;
    // Offset von Berlin für diesen Tag ermitteln (12 Uhr UTC liegt sicher am selben Tag)
    const offsetName = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Berlin", timeZoneName: "longOffset" })
        .formatToParts(new Date(`${day}T12:00:00Z`))
        .find((p) => p.type === "timeZoneName")?.value; // z. B. "GMT+02:00"
    const offset = offsetName?.replace("GMT", "") || "+01:00";
    return `${local}${offset}`;
}

const availability: Record<TicketStatus, string> = {
    tickets: "https://schema.org/InStock",
    few: "https://schema.org/LimitedAvailability",
    soldout: "https://schema.org/SoldOut",
    free: "https://schema.org/InStock",
};

function eventToSchema(e: EventItem) {
    const image = e.image ? `${SITE_URL}${e.image}` : `${SITE_URL}/og-image.jpg`;
    const performers = (e.performers ?? []).filter(Boolean).map((p) => ({
        "@type": "Person",
        name: p.split(",")[0].trim(),
    }));
    const program = (e.program ?? []).filter((p) => p.trim()).join(", ");
    const description = [e.subtitle, program].filter(Boolean).join(" – ");

    return {
        "@type": "MusicEvent",
        name: e.title,
        ...(description ? { description } : {}),
        startDate: toIsoBerlin(e.date, e.time),
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        image: [image],
        location: {
            "@type": "Place",
            name: e.venue,
            address: {
                "@type": "PostalAddress",
                addressLocality: "Berlin",
                addressCountry: "DE",
            },
        },
        organizer: { "@type": "MusicGroup", name: organization.name, url: organization.url },
        performer: [{ "@type": "MusicGroup", name: organization.name }, ...performers],
        ...(e.ticketUrl || e.status === "free"
            ? {
                  offers: {
                      "@type": "Offer",
                      ...(e.ticketUrl ? { url: e.ticketUrl } : {}),
                      ...(e.status === "free" ? { price: 0, priceCurrency: "EUR" } : {}),
                      availability: availability[e.status],
                  },
              }
            : {}),
    };
}

/** Kommende Konzerte (Stand: Zeitpunkt des Builds, also des letzten Pushs). */
export function EventsJsonLd() {
    const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });
    const upcoming = events.filter((e) => normalizeDate(e.date) >= today);
    if (upcoming.length === 0) return null;

    return (
        <JsonLdScript
            data={{
                "@context": "https://schema.org",
                "@graph": upcoming.map(eventToSchema),
            }}
        />
    );
}
