export type Photo = {
    src: string;
    w: number;
    h: number;
    alt: string;
    credit?: string;
};

export const photos: Photo[] = Array.from({ length: 85 }, (_, index) => {
    const number = index + 1;
    const label = String(number).padStart(2, "0");

    return {
        src: `/gallery/phil%20(${number}).webp`,
        w: 800,
        h: 533,
        alt: `Konzertfoto in der Philharmonie, Bild ${label}`,
    };
});
