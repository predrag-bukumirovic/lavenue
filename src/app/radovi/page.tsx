import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Lines } from "@/components/Lines";
import { PageHero } from "@/components/PageHero";
import { asset } from "@/content/asset";
import { profiles, site } from "@/content/site";
import { works } from "@/content/works";
import s from "./page.module.scss";

export const metadata: Metadata = { title: "Radovi", description: "Radovi salona L'Avenue: obrve, usne, trepavice, nokti i tretmani lica." };

const links = [
  { title: ["J.Di", "Brows"], text: "Trajna šminka obrva i usana.", url: profiles.brows.url, label: profiles.brows.handle },
  { title: ["Slike", "tretmana"], text: "Oko 200 fotografija iz salona na SrediMe.", url: site.lookbookUrl, label: "Otvori LookBook" },
  { title: ["L’Avenue", "Instagram"], text: "Novosti i radovi iz salona.", url: site.instagramUrl, label: "@lavenue_beautyconcept" },
];

export default function Page() {
  return (
    <>
      <PageHero title={["Pogledaj", "radove"]} text="Prave slike naših klijentkinja, pre nego što izabereš tretman." />
      {works.length > 0 && (
        <ul className={s.grid}>{works.map((w) => <li key={w.src}><img src={asset(w.src)} alt={w.alt} loading="lazy" /></li>)}</ul>
      )}
      <div className={s.links}>
        {links.map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
            <Lines lines={[l.title[0], <em key="e">{l.title[1]}</em>]} />
            <p>{l.text}<span>{l.label}</span></p>
            <i><ArrowUpRight size={26} strokeWidth={1.25} aria-hidden /></i>
          </a>
        ))}
      </div>
    </>
  );
}
