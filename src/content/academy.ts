/**
 * AKADEMIJA. Tehnike su preuzete iz ponude salona (Jelena Divac), a teme programa su PREDLOG:
 * neka ih akademija potvrdi pre objave. Kada se unese `price` ili `days`, prikazuju se na sajtu.
 */
export type Art = "powder" | "strokes" | "combo" | "lips" | "liner" | "lashes";
export type Course = {
  slug: string; name: string; group: "sminka" | "pogled"; art: Art; tint: string;
  lead: string; topics: string[]; for: string; days?: string; price?: string;
};

export const courses: Course[] = [
  { slug: "puder-obrve", name: "Puder obrve", group: "sminka", art: "powder", tint: "#efcfcd",
    lead: "Tehnika senčenja za mek izgled, kao da su obrve tek našminkane.",
    topics: ["Merenje i crtanje oblika prema licu", "Izbor pigmenta za ton kože", "Rad mašinicom: pritisak, pokret, prelaz", "Higijena i priprema radnog mesta", "Nega posle tretmana i korekcija"],
    for: "Dobar prvi korak ako tek ulaziš u trajnu šminku." },
  { slug: "microblading", name: "Microblading", group: "sminka", art: "strokes", tint: "#e6d9c8",
    lead: "Japansko iscrtavanje: dlačica po dlačica, da obrva izgleda kao prirodna.",
    topics: ["Pravac i ritam prirodne dlake", "Crtanje mustre i vežbanje poteza", "Dubina rada i zatezanje kože", "Kojoj koži ova tehnika odgovara", "Nega posle tretmana i korekcija"],
    for: "Za one koji vole precizan rad rukom." },
  { slug: "hibrows", name: "HiBrows", group: "sminka", art: "combo", tint: "#ecd6d0",
    lead: "Kombinovana tehnika: iscrtane dlačice na početku obrve, puder ka repu.",
    topics: ["Kada spojiti dve tehnike", "Prelaz iz dlačice u senku", "Oblik koji podiže pogled", "Planiranje tretmana korak po korak", "Nega posle tretmana i korekcija"],
    for: "Za one koji već rade puder ili microblading." },
  { slug: "lip-blush", name: "Lip Blush i Ombre lips", group: "sminka", art: "lips", tint: "#e8bdb9",
    lead: "Blag prelaz boje na usnama, svetlije u sredini i tamnije ka ivici.",
    topics: ["Crtanje i ujednačavanje konture", "Izbor pigmenta za usne", "Senčenje bez tvrde ivice", "Higijena i priprema klijentkinje", "Nega posle tretmana i korekcija"],
    for: "Za one koji žele da prošire ponudu izvan obrva." },
  { slug: "eyeliner", name: "Senčeni eyeliner", group: "pogled", art: "liner", tint: "#d9d0c5",
    lead: "Tanka senka uz liniju trepavica, za pogled koji je uvek dovršen.",
    topics: ["Oblici oka i položaj linije", "Bezbedan rad na kapku", "Senčenje i završetak linije", "Šta reći klijentkinji pre tretmana", "Nega posle tretmana i korekcija"],
    for: "Za one koji već imaju iskustva sa trajnom šminkom." },
  { slug: "lash-brow-lift", name: "Lash i brow lift", group: "pogled", art: "lashes", tint: "#efcfcd",
    lead: "Laminacija i farbanje trepavica i obrva, klasična i korejska tehnika.",
    topics: ["Izbor jastučića i oblika podizanja", "Redosled i vreme delovanja preparata", "Farbanje i oblikovanje obrva", "Test osetljivosti i kontraindikacije", "Nega dlake posle tretmana"],
    for: "Dobar početak bez mašinice i igala." },
];

export const courseGroups = [
  { id: "sminka", title: ["Trajna", "šminka"], photo: "/images/sminka.jpg", text: "Obrve i usne: tehnike koje Jelena radi u salonu." },
  { id: "pogled", title: ["Oči i", "trepavice"], photo: "/images/obrve.jpg", text: "Tretmani za pogled, sa mašinicom ili bez nje." },
] as const;

export const reasons = [
  { icon: "award", title: "Učiš od mastera", text: "Jelena Divac ima 9 godina iskustva i više od 2.000 klijenata." },
  { icon: "store", title: "Akademija uz salon", text: "Ista osoba koja te uči radi ove tretmane sa klijentkinjama." },
  { icon: "users", title: "Grupa ili jedan na jedan", text: "Biraš način rada koji ti prija, na svakoj edukaciji." },
  { icon: "sparkles", title: "Šest tehnika", text: "Kreni od jedne, pa dodaj sledeću kada budeš spremna." },
] as const;

export const modes = [
  { title: "Individualno", lines: ["Samo ti i edukator", "Tempo se prilagođava tebi", "Termin po dogovoru"] },
  { title: "U grupi", lines: ["Učiš i iz tuđih pitanja", "Vežbaš uz druge polaznice", "Termin kada se grupa formira"] },
];

export const academyFaq = [
  { q: "Da li mogu da dođem bez iskustva?", a: "Možeš. Napiši u prijavi da počinješ od nule, pa ćemo ti reći od koje tehnike je najbolje da kreneš." },
  { q: "Koliko košta edukacija?", a: "Cena zavisi od tehnike i od toga da li učiš u grupi ili individualno. Dobijaš je u odgovoru na prijavu, pre nego što se odlučiš." },
  { q: "Kada je sledeći termin?", a: "Individualne termine dogovaramo sa tobom. Za grupu ti javljamo prvi slobodan datum." },
  { q: "Da li me prijava na nešto obavezuje?", a: "Ne. Prijava je poruka u kojoj pitaš za program, termin i cenu." },
  { q: "Gde se održava?", a: "U Beogradu. Tačno mesto dobijaš uz termin." },
];
