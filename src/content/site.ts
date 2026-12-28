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
  { href: "#o-nama", label: "O nama" },
  { href: "#kontakt", label: "Kontakt" },
];

export type Service = {
  title: [string, string]; // drugi red je u kurzivu
  photo: string;
  tint: string; // boja kartica
  drop: string; // tekstura na karticama
  note: string;
  items: string[];
};

// PRIMER: zameniti pravim uslugama i fotografijama
export const services: Service[] = [
  {
    title: ["Nega", "lica"],
    photo: "/images/nega-lica.jpg",
    tint: "#efcfcd",
    drop: "/images/kap-2.jpg",
    note: "Tretman biramo prema tome kako se tvoja koža ponaša danas.",
    items: ["Čišćenje lica", "Hidratacija", "Masaža lica"],
  },
  {
    title: ["Nokti", "po meri"],
    photo: "/images/nokti.jpg",
    tint: "#d9d0c5",
    drop: "/images/kap-4.jpg",
    note: "Od prirodnog sjaja do boje koju si sačuvala na telefonu.",
    items: ["Manikir", "Gel lak", "Pedikir"],
  },
  {
    title: ["Obrve i", "trepavice"],
    photo: "/images/obrve.jpg",
    tint: "#e6d9c8",
    drop: "/images/kap-3.jpg",
    note: "Oblik koji prati crte tvog lica.",
    items: ["Oblikovanje obrva", "Laminacija", "Lifting trepavica"],
  },
  {
    title: ["Šminka", "za tebe"],
    photo: "/images/sminka.jpg",
    tint: "#ecd6d0",
    drop: "/images/kap-1.jpg",
    note: "Za dan kada te svi fotografišu, ili samo zato što ti se može.",
    items: ["Dnevna šminka", "Večernja šminka", "Šminka za svadbu"],
  },
];
