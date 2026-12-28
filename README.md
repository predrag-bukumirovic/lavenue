# L'Avenue Beauty Concept

Prezentacioni sajt salona. Next.js (statički export), Sass moduli, Lucide ikonice.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # gotov sajt u folderu out/

## Izmena sadržaja

- Usluge i cene: `src/content/services.ts` (prate stranicu salona na SrediMe, menjaj na oba mesta)
- Kontakt, tim, pitanja i meni: `src/content/site.ts`
- Fotografije radova: `src/content/works.ts`
- Ostale slike: `public/images`, zadrži ista imena
- Kada je sve potvrđeno, postavi `isDraft: false`. To skida oznaku „Radna verzija“ i dozvoljava Google indeksiranje.

## Objava

Poveži repozitorijum na Vercel (Add New > Project). Svaki push na `main` objavljuje sajt.
