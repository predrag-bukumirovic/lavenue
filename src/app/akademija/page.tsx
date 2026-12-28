import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Split } from "@/components/Split";
import { Steps } from "@/components/Steps";
import { profiles } from "@/content/site";

export const metadata: Metadata = { title: "Akademija", description: "L'Avenue Academy: grupne i individualne edukacije u Beogradu." };

export default function Page() {
  return (
    <>
      <PageHero title={["L’Avenue", "Academy"]} text="Grupne i individualne edukacije u Beogradu." photo="/images/obrve.jpg" cta={{ href: profiles.academy.url, label: "Pitaj za edukaciju" }} />
      <Split title={["Uči od", "Jelene Divac"]} photo="/images/sminka.jpg" flip>
        <p>Jelena je master trajne šminke, sa 9 godina iskustva i više od 2.000 klijenata. U salonu radi trajnu šminku, obrve i trepavice, a znanje prenosi na grupnim i individualnim edukacijama.</p>
        <a href={profiles.brows.url} target="_blank" rel="noreferrer">Pogledaj njene radove, {profiles.brows.handle}</a>
      </Split>
      <Steps
        title={["Kako da se", "prijaviš"]}
        steps={[
          { title: "Piši akademiji", text: `Javi se na Instagramu, ${profiles.academy.handle}.` },
          { title: "Reci šta želiš da učiš", text: "Napiši i da li si početnica ili već radiš." },
          { title: "Izaberi način rada", text: "U grupi ili individualno. Program, termin i cenu dobijaš u poruci." },
        ]}
      />
    </>
  );
}
