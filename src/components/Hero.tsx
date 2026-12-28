import Link from "next/link";
import { asset } from "@/content/asset";
import { enrollHref } from "@/content/site";
import { Arrow } from "./Arrow";
import { HeroSlides } from "./HeroSlides";
import { Lines } from "./Lines";
import { Silk } from "./Silk";
import s from "./Hero.module.scss";

export function Hero() {
  return (
    <section className={s.hero} data-hero style={{ backgroundImage: `url(${asset("/images/svila.jpg")})` }}>
      <Silk className={s.silk} />
      <HeroSlides />
      <div className={s.copy}>
        <Lines as="h1" lines={[<><em>Nauči</em> da crtaš</>, <em key="l">lepotu</em>]} />
        <Lines as="p" lines={["Edukacije iz trajne šminke, obrva i", "trepavica. L’Avenue Academy, Beograd."]} />
      </div>
      <Link className={s.cta} href={enrollHref}><span>Upiši edukaciju</span><Arrow /></Link>
      <Link className={s.second} href="/usluge/">Dolaziš na tretman? Pogledaj salon</Link>
    </section>
  );
}
