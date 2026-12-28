import type { Metadata } from "next";
import { Courses } from "@/components/Courses";
import { Enroll } from "@/components/Enroll";
import { Faq } from "@/components/Faq";
import { Marquee } from "@/components/Marquee";
import { Modes } from "@/components/Modes";
import { PageHero } from "@/components/PageHero";
import { Reasons } from "@/components/Reasons";
import { Split } from "@/components/Split";
import { academyFaq } from "@/content/academy";
import { enrollHref, profiles } from "@/content/site";

export const metadata: Metadata = { title: "Akademija: edukacije iz trajne šminke", description: "Puder obrve, microblading, HiBrows, lip blush, eyeliner i lash lift. Grupne i individualne edukacije, L'Avenue Academy, Beograd." };

export default function Page() {
  return (
    <>
      <PageHero title={["L’Avenue", "Academy"]} text="Edukacije iz trajne šminke, obrva i trepavica. U grupi ili jedan na jedan." photo="/images/obrve.jpg" cta={{ href: enrollHref, label: "Upiši edukaciju" }} />
      <Marquee />
      <Reasons />
      <Courses />
      <Modes />
      <Split title={["Uči od", "Jelene Divac"]} photo="/images/lice-osmeh.jpg" flip>
        <p>Master trajne šminke, sa 9 godina iskustva i više od 2.000 klijenata. U salonu radi obrve, usne i trepavice, a znanje prenosi na grupnim i individualnim edukacijama.</p>
        <a className="link" href={profiles.brows.url} target="_blank" rel="noreferrer">Pogledaj njene radove, {profiles.brows.handle}</a>
      </Split>
      <Enroll />
      <Faq items={academyFaq} />
    </>
  );
}
