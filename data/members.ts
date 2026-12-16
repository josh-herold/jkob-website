// Hier pflegst du die Personen. Alle Angaben sind Platzhalter.
export type Member = {
    name: string;
    role: string; // z. B. Instrument oder Funktion
    image?: string; // z. B. "/members/anna.jpg" (Datei in public/members/)
    imageCredit?: string;
    href?: string; // optional: Link zu einer eigenen Seite
};

export const members: Member[] = [
    { name: "Kilian Schubert", role: "Dirigent", image: "/profiles/profile (2).webp" },
    { name: "Gwendal Schmeling", role: "Violine", image: "/profiles/profile (3).webp" },
    { name: "Ludwig Niesner", role: "Dirigent/Violine", image: "/profiles/profile (4).webp" },
    { name: "Kolja Roterberg", role: "Violine", image: "/profiles/profile (1).webp" },

];