# L'Avenue Beauty Concept

Prezentacioni sajt salona. Next.js (statički export), Sass moduli, Lucide ikonice.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # gotov sajt u folderu out/

## Izmena sadržaja

Usluge i cene prate stranicu salona na SrediMe. Kada se tamo promene, izmeni i `site.ts`.

- Tekstovi, usluge i kontakt: `src/content/site.ts`
- Slike: `public/images` (zadrži ista imena ili promeni putanje u `site.ts`)
- Kada su podaci pravi, postavi `isDraft: false`. To skida oznaku „Radna verzija“ i dozvoljava Google indeksiranje.

## Objava

Poveži repozitorijum na Vercel (Add New > Project). Svaki push na `main` objavljuje sajt.
