/**
 * Sav sadržaj sajta je u ovom fajlu.
 * Sve što je označeno sa PRIMER treba zameniti pravim podacima salona,
 * a zatim postaviti `isDraft` na false (skida oznaku i dozvoljava Google indeksiranje).
 */
export const site = {
  isDraft: true,
  name: "L'Avenue Beauty Concept",
  description: "L'Avenue Beauty Concept: usluge, galerija i zakazivanje termina.",
  instagramHandle: "@lavenue_beautyconcept",
  instagramUrl: "https://www.instagram.com/lavenue_beautyconcept/",
  bookingUrl: "https://ig.me/m/lavenue_beautyconcept",
  // null = na sajtu piše da podatak stiže uskoro
  phone: null as string | null,
  address: null as string | null,
  mapUrl: null as string | null,
  hours: [] as { days: string; time: string }[],
};

export const nav = [
  { href: "#dolazak", label: "Dolazak" },
  { href: "#usluge", label: "Usluge" },
  { href: "#galerija", label: "Galerija" },
  { href: "#kontakt", label: "Kontakt" },
];

export type Service = { name: string; text: string; image: string; items: string[] };

// PRIMER: zameniti pravim uslugama
export const services: Service[] = [
  {
    name: "Nega lica",
    text: "Tretman biramo prema tome kako se tvoja koža ponaša danas.",
    image: "/images/usluga-1.jpg",
    items: ["Čišćenje lica", "Hidratacija", "Masaža lica"],
  },
  {
    name: "Nokti",
    text: "Od prirodnog sjaja do boje koju si sačuvala na telefonu.",
    image: "/images/usluga-2.jpg",
    items: ["Manikir", "Gel lak", "Pedikir"],
  },
  {
    name: "Obrve i trepavice",
    text: "Oblik koji prati crte tvog lica i ostaje uredan između dva dolaska.",
    image: "/images/usluga-3.jpg",
    items: ["Oblikovanje obrva", "Laminacija", "Lifting trepavica"],
  },
  {
    name: "Šminka",
    text: "Za dan kada te svi fotografišu, ili samo zato što ti se može.",
    image: "/images/usluga-4.jpg",
    items: ["Dnevna šminka", "Večernja šminka", "Šminka za svadbu"],
  },
];

// PRIMER: zameniti fotografijama sa Instagrama
export const gallery = [
  "/images/galerija-1.jpg",
  "/images/galerija-2.jpg",
  "/images/galerija-3.jpg",
  "/images/galerija-4.jpg",
  "/images/galerija-5.jpg",
];
