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
  lookbookUrl: "https://www.sredime.rs/lookbook/salon-lavenue",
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
  { href: "/usluge/", label: "Usluge" },
  { href: "/radovi/", label: "Radovi" },
  { href: "/o-nama/", label: "O nama" },
  { href: "/akademija/", label: "Akademija" },
  { href: "/coworking/", label: "Coworking" },
  { href: "/kontakt/", label: "Kontakt" },
];

export const profiles = {
  academy: { url: "https://www.instagram.com/lavenueacademy_beograd/", handle: "@lavenueacademy_beograd" },
  coworking: { url: "https://www.instagram.com/lavenue.beograd.coworking/", handle: "@lavenue.beograd.coworking" },
  brows: { url: "https://www.instagram.com/j.di.brows/", handle: "@j.di.brows" },
};

export const family = [
  { title: ["L’Avenue", "Academy"], text: "Grupne i individualne edukacije za one koji žele da se bave lepotom.", href: "/akademija/", label: "Više o akademiji" },
  { title: ["L’Avenue", "Coworking"], text: "Radno mesto u salonu za beauty profesionalce.", href: "/coworking/", label: "Više o coworkingu" },
  { title: ["J.Di", "Brows"], text: "Obrve i usne: pogledaj radove pre nego što zakažeš trajnu šminku.", href: "/radovi/", label: "Pogledaj radove" },
];

export const team = [
  { name: ["Jelena", "Divac"], role: "Master trajne šminke i edukator", text: "9 godina iskustva i više od 2.000 klijenata. Drži grupne i individualne edukacije.", skills: ["Trajna šminka", "Obrve", "Trepavice", "Spray tan"] },
  { name: ["Miona", "Popović"], role: "Kozmetičar-estetičar", text: "Analiza kože, savetovanje i tretmani lica i tela.", skills: ["Analiza kože", "Tretmani lica", "Depilacija", "Spray tan"] },
  { name: ["Diana", "Ferrarini"], role: "Manikir i nokti", text: "Bazna edukacija Larisa nails.", skills: ["Manikir", "Gel lak", "Izlivanje", "Ojačavanje"] },
];

export const faq = [
  { q: "Kako da zakažem termin?", a: "Na SrediMe izabereš uslugu i slobodan termin, u bilo koje doba dana. Ne moraš da zoveš." },
  { q: "Kako mogu da platim?", a: "Plaćanje je gotovinom, u salonu." },
  { q: "Da li radite nedeljom?", a: "Ne. Radimo od ponedeljka do subote, od 10 do 20 časova." },
  { q: "Ne znam koji tretman mi treba. Šta da radim?", a: "Zakaži konsultaciju. Traje 20 minuta i besplatna je." },
  { q: "Šta treba da kažem pre tretmana?", a: "Reci nam ako si trudna ili dojiš, ako imaš alergije ili bolest kože i koje lekove koristiš. Kod nekih tretmana to znači da prvo treba pitati lekara." },
  { q: "Da li je korekcija trajne šminke uračunata u cenu?", a: "Nije. Prva korekcija se zakazuje posebno i košta 11.500 RSD." },
];
