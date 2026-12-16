// Die Termine stehen in data/events.json und werden über die Eingabemaske
// unter /admin/ gepflegt (Sveltia CMS, Einstellungen in public/admin/config.yml).
// Diese Datei liest sie ein und bringt sie in eine einheitliche Form.

import rawEvents from "./events.json";

export const categories = ["Konzert", "Kammermusik", "Education", "Gastspiel"] as const;
export type Category = (typeof categories)[number];

export type TicketStatus = "tickets" | "few" | "soldout" | "free";

export type EventItem = {
  id: string;
  date: string; // "JJJJ-MM-TT"
  time: string; // "HH:MM"
  venue: string;
  categories: Category[];
  title: string;
  subtitle?: string;
  performers?: string[]; // z. B. "Name, Instrument"
  program?: string[]; // z. B. "Komponist, Werk"
  image?: string; // z. B. "/events/herbstkonzert.jpg" (Datei in public/events/)
  imageCredit?: string;
  status: TicketStatus;
  ticketUrl?: string;
  infoUrl?: string;
};

type RawEvent = Partial<Record<keyof EventItem, unknown>>;

const str = (v: unknown): string => (typeof v === "string" ? v.trim() : "");
const optional = (v: unknown): string | undefined => str(v) || undefined;
const list = (v: unknown): string[] | undefined => {
  const items = Array.isArray(v) ? v.map(str).filter(Boolean) : [];
  return items.length ? items : undefined;
};

/** "2027-1-10" -> "2027-01-10" */
function normalizeDate(v: unknown): string {
  const [y = "", m = "", d = ""] = str(v).slice(0, 10).split("-");
  return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
}

/** "20:00:00" oder "8:00" -> "20:00" / "08:00" */
function normalizeTime(v: unknown): string {
  const [h = "00", min = "00"] = str(v).split(":");
  return `${h.padStart(2, "0")}:${min.padStart(2, "0")}`;
}

function normalize(e: RawEvent): EventItem {
  const date = normalizeDate(e.date);
  const title = str(e.title);
  const cats = (Array.isArray(e.categories) ? e.categories : [e.categories])
    .filter((c): c is Category => categories.includes(c as Category));
  const status = (["tickets", "few", "soldout", "free"] as const).includes(e.status as TicketStatus)
    ? (e.status as TicketStatus)
    : "tickets";

  return {
    id: `${date}-${title}`,
    date,
    time: normalizeTime(e.time),
    venue: str(e.venue),
    categories: cats.length ? cats : ["Konzert"],
    title,
    subtitle: optional(e.subtitle),
    performers: list(e.performers),
    program: list(e.program),
    image: optional(e.image),
    imageCredit: optional(e.imageCredit),
    status,
    ticketUrl: optional(e.ticketUrl),
    infoUrl: optional(e.infoUrl),
  };
}

export const events: EventItem[] = (rawEvents as RawEvent[])
  .filter((e) => str(e.title) && str(e.date))
  .map(normalize);
