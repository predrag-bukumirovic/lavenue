import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Steps } from "@/components/Steps";
import { Split } from "@/components/Split";
import { profiles, site } from "@/content/site";

export const metadata: Metadata = { title: "Coworking", description: "L'Avenue Coworking: radno mesto za beauty profesionalce na Dorćolu, Beograd." };

export default function Page() {
  return (
    <>
      <PageHero title={["L’Avenue", "Coworking"]} text="Radno mesto za beauty profesionalce, u salonu na Dorćolu." photo="/images/nokti.jpg" cta={{ href: profiles.coworking.url, label: "Pitaj za mesto" }} />
      <Split title={["Tvoji klijenti,", "naš prostor"]} photo="/images/sminka.jpg" flip>
        <p>Radiš samostalno, a ne želiš sama da otvaraš salon? Piši nam šta radiš i koliko dana ti treba, pa ćemo ti reći šta je slobodno.</p>
        <a className="link" href={site.mapUrl} target="_blank" rel="noreferrer">{site.address}</a>
      </Split>
      <Steps
        title={["Kako do", "svog mesta"]}
        steps={[
          { title: "Javi se", text: `Piši na Instagramu, ${profiles.coworking.handle}.` },
          { title: "Dođi da vidiš prostor", text: "Dogovorimo kratak obilazak kada ti odgovara." },
          { title: "Dogovorimo dane", text: "Uslove i cenu dobijaš pre nego što odlučiš." },
        ]}
      />
    </>
  );
}
