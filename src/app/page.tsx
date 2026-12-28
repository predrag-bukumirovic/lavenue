import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Visit } from "@/components/Visit";
import { Services } from "@/components/Services";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";
import { site } from "@/content/site";

export default function Home() {
  return (
    <>
      <a className="skip" href="#sadrzaj">Pređi na sadržaj</a>
      <Header />
      <main id="sadrzaj">
        <Hero />
        <Visit />
        <Services />
        <Gallery />
      </main>
      <Contact />
      {site.isDraft && <p className="draft">Radna verzija: usluge i slike su primeri</p>}
    </>
  );
}
