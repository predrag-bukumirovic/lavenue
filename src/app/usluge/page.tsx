import type { Metadata } from "next";
import { CategoryGrid } from "@/components/CategoryGrid";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Usluge i cene", description: "Tretmani lica, trajna šminka, obrve i trepavice, manikir i pedikir, depilacija i masaže u salonu L'Avenue na Dorćolu, sa cenama." };

export default function Page() {
  return (
    <>
      <PageHero photo="/images/nega-lica.jpg" title={["Usluge", "i cene"]} text="Izaberi šta te zanima. Uz svaki tretman piše koliko traje i koliko košta." />
      <CategoryGrid />
    </>
  );
}
