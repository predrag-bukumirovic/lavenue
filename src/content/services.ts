/** Ceo cenovnik. Redosled u nizu: naziv, trajanje u minutima, cena u RSD, kratak opis (opciono). */
type Row = [name: string, min: number, price: number, text?: string];

export type Category = {
  slug: string;
  title: [string, string]; // drugi red je u kurzivu
  intro: string;
  photo: string;
  tint: string; // boja kartica na početnoj
  drop: string; // tekstura na karticama
  featured: string[]; // nazivi tretmana na karticama početne strane
  groups: { name: string; extra?: boolean; rows: Row[] }[] /* extra: doplate i korekcije, ne ulaze u „cene od“ */;
  note?: string;
};

export const rsd = (n: number) => (n === 0 ? "Besplatno" : `${String(n).replace(/\B(?=(\d{3})+$)/g, ".")} RSD`);

export const categories: Category[] = [
  {
    slug: "tretmani-lica",
    title: ["Tretmani", "lica"],
    intro: "Od čišćenja do dubinske hidratacije. Ako nisi sigurna šta ti treba, počni od besplatne konsultacije.",
    photo: "/images/nega-lica.jpg",
    tint: "#efcfcd",
    drop: "/images/kap-2.jpg",
    featured: ["HydraFacial", "Higijenski tretman sa ultrazvučnim čišćenjem", "OXY JET tretman kiseonikom", "Dermapen", "Hemijski piling"],
    groups: [
      { name: "Čišćenje", rows: [
        ["Konsultacija", 20, 0, "Pogledamo kožu i dogovorimo šta ima smisla da radiš."],
        ["Ultrazvučno čišćenje lica", 60, 4000, "Čišćenje zvučnim talasima, bez mehaničkog istiskivanja."],
        ["Higijenski tretman lica", 90, 6000, "Čišćenje lica i ampula za hidrataciju na bazi morske vode."],
        ["Higijenski tretman sa ultrazvučnim čišćenjem", 90, 6000],
        ["Hidrodermoabrazija", 60, 4000, "Mlaz vode i vakuum uklanjaju površinski sloj i nečistoće."],
        ["HydraFacial", 60, 8000, "Čišćenje, piling i serumi u jednom tretmanu."],
      ] },
      { name: "Obnova i hidratacija", rows: [
        ["OXY JET tretman kiseonikom", 30, 4000],
        ["Biološki tretman lica", 60, 4000, "Maske i serumi sa enzimima i vitaminima."],
        ["Hemijski piling", 45, 5000, "Uklanja površinski sloj mrtvih ćelija."],
        ["Dermapen", 60, 8000, "Sitne sterilne iglice prave mikrokanale u koži."],
        ["Biorevitalizacija, piling i dermapen", 60, 14000],
        ["Mezoterapija lica bez igle", 60, 4000],
        ["Mezoterapija lica i dekoltea bez igle", 60, 7000],
        ["RF lifting očne regije", 30, 2000, "Zagrevanje kože oko očiju radiotalasima."],
        ["Hydralips, hidratacija usana", 45, 3000, "Hijaluronska kiselina za suve i ispucale usne."],
        ["Mezoterapija kose", 60, 5000],
      ] },
    ],
    note: "Pre pilinga, dermapena i mezoterapije reci nam ako si trudna ili dojiš, imaš alergije ili bolest kože i koje lekove koristiš.",
  },
  {
    slug: "trajna-sminka",
    title: ["Trajna", "šminka"],
    intro: "Obrve, usne i eyeliner. Oblik i boju dogovaramo pre nego što počnemo.",
    photo: "/images/sminka.jpg",
    tint: "#e6d9c8",
    drop: "/images/kap-4.jpg",
    featured: ["Puder obrve", "Microblading, japansko iscrtavanje", "HiBrows, kombinovana tehnika", "Lip Blush / Ombre lips", "Senčeni eyeliner"],
    groups: [
      { name: "Obrve", rows: [
        ["Puder obrve", 60, 23000, "Mek, osenčen izgled, kao da su obrve našminkane."],
        ["Microblading, japansko iscrtavanje", 120, 23000, "Iscrtavanje pojedinačnih dlačica za prirodan izgled."],
        ["HiBrows, kombinovana tehnika", 150, 29000, "Dlačice na početku obrve, puder efekat ka repu."],
      ] },
      { name: "Usne i oči", rows: [
        ["Lip Blush / Ombre lips", 150, 29000, "Blag prelaz boje, svetlije u sredini i tamnije ka ivici."],
        ["Senčeni eyeliner", 120, 23000],
      ] },
      { name: "Prva korekcija", extra: true, rows: [
        ["Puder obrve", 60, 11500],
        ["Microblading", 60, 11500],
        ["HiBrows", 60, 11500],
        ["Lip Blush / Ombre lips", 90, 11500],
        ["Senčeni eyeliner", 90, 11500],
      ] },
    ],
    note: "Pre tretmana reci nam ako si trudna ili dojiš, imaš alergije ili bolest kože i koje lekove koristiš, posebno one za razređivanje krvi.",
  },
  {
    slug: "obrve-i-trepavice",
    title: ["Obrve i", "trepavice"],
    intro: "Uredne obrve i podignute trepavice, bez trajne šminke.",
    photo: "/images/obrve.jpg",
    tint: "#ecd6d0",
    drop: "/images/kap-3.jpg",
    featured: ["Korejski lash lift sa farbanjem", "Korejski brow lift", "Korejski combo sa farbanjem", "Lash lift sa farbanjem", "Farbanje i oblikovanje obrva"],
    groups: [
      { name: "Trepavice", rows: [
        ["Korejski lash lift sa farbanjem", 60, 3000, "Novija tehnika laminacije, uz negu dlake keratinom."],
        ["Lash lift, laminacija trepavica", 45, 2000],
        ["Lash lift sa farbanjem", 60, 2500],
      ] },
      { name: "Obrve", rows: [
        ["Korejski brow lift", 60, 3000],
        ["Brow lift, laminacija obrva", 45, 2000],
        ["Brow lift sa farbanjem i botoxom za dlake", 60, 2500, "Botox za dlake je nega, ne injekcija."],
        ["Oblikovanje pincetom ili voskom", 30, 800],
        ["Farbanje i oblikovanje obrva", 45, 1500],
      ] },
      { name: "Zajedno", rows: [
        ["Korejski combo sa farbanjem", 90, 5000, "Laminacija i farbanje obrva i trepavica."],
        ["Combo, brow lift i lash lift sa farbanjem", 60, 4500],
        ["RE-GEN, regeneracija dlake", 30, 1500, "Nega za dlake oslabljene čestim laminacijama."],
      ] },
    ],
    note: "Ako si ranije reagovala na boju za obrve ili kosu, reci nam pre tretmana.",
  },
  {
    slug: "manikir-i-pedikir",
    title: ["Manikir i", "pedikir"],
    intro: "Od manikira sa običnim lakom do izlivanja noktiju i ruskog pedikira.",
    photo: "/images/nokti.jpg",
    tint: "#d9d0c5",
    drop: "/images/kap-1.jpg",
    featured: ["Manikir sa gel lakom", "Ruski pedikir i gel lak", "Ojačavanje rubber bazom", "Ojačavanje gelom", "Izlivanje gelom, S dužina"],
    groups: [
      { name: "Manikir", rows: [
        ["Manikir sa običnim lakom", 30, 700],
        ["Manikir sa gel lakom", 50, 1800, "Cena za prvo stavljanje."],
        ["Ojačavanje rubber bazom", 70, 2100],
        ["Ojačavanje gelom", 90, 2400],
        ["Izlivanje gelom, S dužina", 150, 2600],
        ["Izlivanje gelom, M dužina", 180, 3000],
      ] },
      { name: "Korekcije", extra: true, rows: [
        ["Korekcija gel laka", 60, 2100],
        ["Korekcija rubber baze", 70, 1600],
        ["Korekcija gela", 90, 2100],
        ["Korekcija izlivenih noktiju", 120, 2400],
      ] },
      { name: "Pedikir", rows: [
        ["Ruski pedikir", 60, 2500, "Suva obrada stopala, noktiju i zanoktica aparatom."],
        ["Ruski pedikir i lakiranje", 75, 2800],
        ["Ruski pedikir i gel lak", 90, 3500],
      ] },
      { name: "Dodaci i skidanje", extra: true, rows: [
        ["French, uz uslugu", 15, 250],
        ["Hrom, uz uslugu", 15, 150],
        ["Popravka jednog nokta", 30, 350],
        ["Skidanje materijala", 30, 600],
        ["Skidanje gel laka sa nogu, tuđi rad", 30, 800],
        ["Korekcija tuđeg rada, doplata", 30, 300],
      ] },
    ],
  },
  {
    slug: "depilacija",
    title: ["Depilacija", "bez žurbe"],
    intro: "Vosak ili šećerna pasta, po izboru.",
    photo: "/images/kap-2.jpg",
    tint: "#efcfcd",
    drop: "/images/kap-2.jpg",
    featured: [],
    groups: [
      { name: "Šećerna pasta", rows: [
        ["Brazilska depilacija, za dame", 30, 1500],
        ["Cele noge", 45, 2000],
        ["Pola nogu", 30, 1200],
        ["Cele ruke, za dame", 15, 1200],
        ["Pola ruku", 20, 1000],
        ["Duboke prepone", 20, 1200],
        ["Plitke prepone", 20, 1000],
        ["Leđa", 30, 1200],
        ["Stomak", 30, 1000],
        ["Nausnice, za dame", 15, 600],
      ] },
      { name: "Vosak", rows: [
        ["Brazilska depilacija toplim voskom, za dame", 30, 1200],
        ["Cele noge", 30, 1800],
        ["Pola nogu", 20, 1000],
        ["Cele ruke", 20, 1000],
        ["Pola ruku", 15, 800],
        ["Duboke prepone, topli vosak", 20, 1000],
        ["Plitke prepone, topli vosak", 20, 800],
        ["Leđa", 20, 1000],
        ["Stomak", 20, 800],
        ["Nausnice", 15, 500],
      ] },
    ],
  },
  {
    slug: "masaze-i-telo",
    title: ["Masaže i", "telo"],
    intro: "Masaže lica, limfna drenaža, nega leđa i spray tan.",
    photo: "/images/lice-osmeh.jpg",
    tint: "#e6d9c8",
    drop: "/images/kap-1.jpg",
    featured: [],
    groups: [
      { name: "Masaže", rows: [
        ["Relax masaža lica, vrata i dekoltea", 45, 2000],
        ["Lifting Face Gym masaža lica", 30, 2500, "Dinamična masaža mišića lica."],
        ["Limfna drenaža lica", 30, 1500],
        ["Limfna drenaža nogu i stomaka", 45, 2000],
      ] },
      { name: "Telo", rows: [
        ["Spray tan, celo telo i lice", 20, 2500, "Potamnjivanje kože airbrush tehnikom, bez sunca."],
        ["Higijenski tretman leđa", 60, 6000, "Čišćenje, piling i hidratacija kože leđa."],
      ] },
    ],
  },
];

export const minPrice = (c: Category) => Math.min(...c.groups.filter((g) => !g.extra).flatMap((g) => g.rows.map((r) => r[2])).filter(Boolean));
export const findRow = (c: Category, name: string) => {
  const row = c.groups.flatMap((g) => g.rows).find((r) => r[0] === name);
  if (!row) throw new Error(`Nema tretmana „${name}“ u ${c.slug}`);
  return row;
};
