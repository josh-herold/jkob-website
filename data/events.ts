// Hier pflegst du die Termine. Alle Angaben sind Platzhalter.
// Datum als "JJJJ-MM-TT", Uhrzeit als "HH:MM". Die Reihenfolge ist egal, sortiert wird automatisch.

export const categories = ["Konzert", "Kammermusik", "Education", "Gastspiel"] as const;
export type Category = (typeof categories)[number];

export type TicketStatus = "tickets" | "few" | "soldout" | "free";

export type EventItem = {
  id: string;
  date: string;
  time: string;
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

export const events: EventItem[] = [
  {
    id: "Jubiläumskonzert des JKOB",
    date: "2026-10-13",
    time: "20:00",
    venue: "Philharmonie Großer Saal, Berlin",
    categories: ["Konzert"],
    title: "Jubiläumskonzert des JKOB",
    subtitle: "Mahler Symphonie Nr. 2 c-Moll »Auferstehung«",
    image: "/events/header.jpg",
    performers: ["Kilian Schubert, Dirigent", "Heike Peetz, Sopran", "Laura Murphy, Mezzosopran",
      "Großer Chor des Collegium Musicum"],
    program: [""],
    status: "few",
    ticketUrl: "https://shop.snapticket.de/event/jubilaumskonzert-des-jkob-cfck0w",
    infoUrl: "https://www.berliner-philharmoniker.de/",
  },
  {
    id: "Neujahrskonzert",
    date: "2027-1-10",
    time: "20:00",
    venue: "Großer Saal der UDK, Berlin",
    categories: ["Konzert"],
    title: "Neujahrskonzert",
    subtitle: "",
    image: "/gallery/orchester.webp",
    performers: ["Ludwig Niesner, Dirigent", "Julia Stephan, Solistin"],
    program: ["Glinka - Overtüre zu Ruslan und Ludmila", "Saint-Saens - Klavierkonzert Nr.5", "Schumann - Sinfonie Nr.3"],
    status: "tickets",
    ticketUrl: "https://shop.snapticket.de/seller/jugendkammerorchesterberlin-xkzo",
    infoUrl: "",
  }
];
