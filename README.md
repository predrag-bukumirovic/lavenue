# L'Avenue Beauty Concept

Prezentacioni sajt salona. Next.js (statički export), Sass moduli, Lucide ikonice.

    npm install
    npm run dev      # http://localhost:3000
    npm run build    # gotov sajt u folderu out/

## Kretanje

`src/components/Motion.tsx` drži brojač, zavesu između stranica, mekani skrol (Lenis) i animacije (GSAP).
Element se animira atributom: `data-parallax`, `data-fan`, `data-draw`, `data-grow`, `data-rise`, `data-float`.
Ko u telefonu uključi smanjeno kretanje, dobija mirnu verziju sajta.

## Izmena sadržaja

- Edukacije, programi, cene i pitanja: `src/content/academy.ts`
- Usluge i cene: `src/content/services.ts` (prate stranicu salona na SrediMe, menjaj na oba mesta)
- Kontakt, tim, pitanja i meni: `src/content/site.ts`
- Fotografije radova: `src/content/works.ts`
- Ostale slike: `public/images`, zadrži ista imena
- Kada je sve potvrđeno, postavi `isDraft: false`. To skida oznaku „Radna verzija“ i dozvoljava Google indeksiranje.

## Objava

Poveži repozitorijum na Vercel (Add New > Project). Svaki push na `main` objavljuje sajt.
