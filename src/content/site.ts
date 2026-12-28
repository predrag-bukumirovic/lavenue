/**
 * Sav sadržaj sajta je u ovom fajlu.
 * Usluge, cene, adresa i radno vreme preuzeti su sa sredime.rs/beograd/salon-lavenue (28.12.2026).
 * Kada salon potvrdi cene i stignu prave fotografije, postavi `isDraft` na false
 * (skida oznaku „Radna verzija“ i dozvoljava Google indeksiranje).
 */
export const site = {
  isDraft: true,
  name: "L'Avenue Beauty Concept",
  description:
    "L'Avenue, kozmetički salon na Dorćolu: tretmani lica, trajna šminka, obrve i trepavice, manikir i pedikir. Tadeuša Košćuška 86, Beograd.",
  bookingUrl: "https://www.sredime.rs/beograd/salon-lavenue",
  instagramUrl: "https://www.instagram.com/lavenue_beautyconcept/",
  phone: null as string | null, // bez broja se red ne prikazuje
  address: "Tadeuša Košćuška 86, Beograd",
  mapUrl: "https://www.google.com/maps?q=Tadeu%C5%A1a+Ko%C5%A1%C4%87u%C5%A1ka+86+Beograd",
  hours: [
    { days: "Pon–Sub", time: "10–20h" },
    { days: "Nedelja", time: "zatvoreno" },
  ],
};

export const nav = [
  { href: "#usluge", label: "Usluge" },
  { href: "#o-nama", label: "O nama" },
  { href: "#akademija", label: "Akademija" },
  { href: "#kontakt", label: "Kontakt" },
];

export type Treatment = { name: string; min: number; price: string }; // cena u RSD

export type Service = {
  title: [string, string]; // drugi red je u kurzivu
  photo: string;
  tint: string; // boja kartica
  drop: string; // tekstura na karticama
  note: string;
  items: Treatment[];
};

export const services: Service[] = [
  {
    title: ["Tretmani", "lica"],
    photo: "/images/nega-lica.jpg",
    tint: "#efcfcd",
    drop: "/images/kap-2.jpg",
    note: "Ne znaš šta ti treba? Konsultacija traje 20 minuta i besplatna je.",
    items: [
      { name: "HydraFacial", min: 60, price: "8.000" },
      { name: "Higijenski tretman sa ultrazvukom", min: 90, price: "6.000" },
      { name: "OXY JET tretman kiseonikom", min: 30, price: "4.000" },
      { name: "Dermapen", min: 60, price: "8.000" },
      { name: "Hemijski piling", min: 45, price: "5.000" },
      { name: "Mezoterapija bez igle", min: 60, price: "4.000" },
    ],
  },
  {
    title: ["Trajna", "šminka"],
    photo: "/images/sminka.jpg",
    tint: "#e6d9c8",
    drop: "/images/kap-4.jpg",
    note: "Prva korekcija se zakazuje posebno i košta 11.500 RSD.",
    items: [
      { name: "Puder obrve", min: 60, price: "23.000" },
      { name: "Microblading obrva", min: 120, price: "23.000" },
      { name: "HiBrows, kombinovana tehnika", min: 150, price: "29.000" },
      { name: "Lip Blush / Ombre lips", min: 150, price: "29.000" },
      { name: "Senčeni eyeliner", min: 120, price: "23.000" },
    ],
  },
  {
    title: ["Obrve i", "trepavice"],
    photo: "/images/obrve.jpg",
    tint: "#ecd6d0",
    drop: "/images/kap-3.jpg",
    note: "Uredne obrve i podignute trepavice, bez trajne šminke.",
    items: [
      { name: "Korejski lash lift sa farbanjem", min: 60, price: "3.000" },
      { name: "Korejski brow lift", min: 60, price: "3.000" },
      { name: "Korejski combo, obrve i trepavice", min: 90, price: "5.000" },
      { name: "Lash lift sa farbanjem", min: 60, price: "2.500" },
      { name: "Farbanje i oblikovanje obrva", min: 45, price: "1.500" },
    ],
  },
  {
    title: ["Manikir i", "pedikir"],
    photo: "/images/nokti.jpg",
    tint: "#d9d0c5",
    drop: "/images/kap-1.jpg",
    note: "Od manikira sa običnim lakom do izlivanja noktiju.",
    items: [
      { name: "Manikir sa gel lakom", min: 50, price: "1.800" },
      { name: "Ruski pedikir + gel lak", min: 90, price: "3.500" },
      { name: "Ojačavanje rubber bazom", min: 70, price: "2.100" },
      { name: "Ojačavanje gelom", min: 90, price: "2.400" },
      { name: "Izlivanje gelom, S dužina", min: 150, price: "2.600" },
    ],
  },
];

export const moreServices = [
  { name: "Depilacija voskom", price: "od 500" },
  { name: "Depilacija šećernom pastom", price: "od 600" },
  { name: "Masaže i limfna drenaža", price: "od 1.500" },
  { name: "Spray tan, celo telo i lice", price: "2.500" },
  { name: "Hydralips, hidratacija usana", price: "3.000" },
  { name: "Higijenski tretman leđa", price: "6.000" },
];

export const family = [
  {
    id: "akademija",
    title: ["L’Avenue", "Academy"],
    text: "Edukacije za one koji žele da se bave lepotom. Termine i programe pitaj na Instagramu.",
    url: "https://www.instagram.com/lavenueacademy_beograd/",
    handle: "@lavenueacademy_beograd",
  },
  {
    id: "coworking",
    title: ["L’Avenue", "Coworking"],
    text: "Radni prostor u Beogradu za beauty profesionalce. Za slobodna mesta piši na Instagramu.",
    url: "https://www.instagram.com/lavenue.beograd.coworking/",
    handle: "@lavenue.beograd.coworking",
  },
  {
    id: "jdi-brows",
    title: ["J.Di", "Brows"],
    text: "Obrve i usne: pogledaj radove pre nego što zakažeš trajnu šminku.",
    url: "https://www.instagram.com/j.di.brows/",
    handle: "@j.di.brows",
  },
];
