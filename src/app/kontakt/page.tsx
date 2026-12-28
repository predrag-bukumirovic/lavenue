import type { Metadata } from "next";
import { Faq } from "@/components/Faq";
import { PageHero } from "@/components/PageHero";
import { faq, site } from "@/content/site";
import s from "./page.module.scss";

export const metadata: Metadata = { title: "Kontakt", description: `${site.address}. Ponedeljak do subote, 10 do 20 časova.` };

export default function Page() {
  return (
    <>
      <PageHero title={["Dođi", "na Dorćol"]} photo="/images/kap-4.jpg" text="Termin zakaži online, a za pitanja nam piši na Instagramu." />
      <dl className={s.info}>
        <div><dt>Adresa</dt><dd><a href={site.mapUrl} target="_blank" rel="noreferrer">{site.address}</a></dd><dd>Stajalište Dorćol /Dunavska/ je na oko 120 metara.</dd></div>
        <div><dt>Radno vreme</dt>{site.hours.map((h) => <dd key={h.days}>{h.days} {h.time}</dd>)}</div>
        <div><dt>Poruke</dt>{site.phone && <dd><a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a></dd>}<dd><a href={site.instagramUrl} target="_blank" rel="noreferrer">@lavenue_beautyconcept</a></dd></div>
      </dl>
      <Faq items={faq} />
    </>
  );
}
