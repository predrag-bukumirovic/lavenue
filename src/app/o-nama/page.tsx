import type { Metadata } from "next";
import Link from "next/link";
import { Ethos } from "@/components/Ethos";
import { PageHero } from "@/components/PageHero";
import { Split } from "@/components/Split";
import { Team } from "@/components/Team";

export const metadata: Metadata = { title: "O nama", description: "Upoznaj L'Avenue, kozmetički salon na Dorćolu, i tim koji te dočekuje." };

export default function Page() {
  return (
    <>
      <PageHero photo="/images/lice-osmeh.jpg" title={["Salon na", "Dorćolu"]} text="Nega lica i tela, trajna šminka, obrve, trepavice i nokti na jednoj adresi. Uz salon radi i akademija." />
      <Split title={["Sve na", "jednom mestu"]} photo="/images/nokti.jpg">
        <p>L&rsquo;Avenue je kozmetički salon u ulici Tadeuša Košćuška. Možeš da dođeš samo na oblikovanje obrva, a možeš i da odvojiš pola dana za sebe.</p>
        <p>Cene i trajanje svakog tretmana su na sajtu, da unapred znaš šta te čeka.</p>
        <Link className="link" href="/usluge/">Pogledaj usluge i cene</Link>
      </Split>
      <Team />
      <Ethos />
    </>
  );
}
