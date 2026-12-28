import type { Metadata } from "next";
import { CategoryGrid } from "@/components/CategoryGrid";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Stranica ne postoji" };

export default function NotFound() {
  return (
    <>
      <PageHero title={["Ove stranice", "nema"]} text="Link je možda star ili pogrešno otkucan. Ispod su sve naše usluge." cta={null} />
      <CategoryGrid />
    </>
  );
}
