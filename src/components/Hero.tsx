import { ArrowRight } from "lucide-react";
import { asset } from "@/content/asset";
import { site } from "@/content/site";
import { Silk } from "./Silk";
import s from "./Hero.module.scss";

export function Hero() {
  return (
    <section className={s.hero} style={{ backgroundImage: `url(${asset("/images/svila.jpg")})` }}>
      <Silk className={s.silk} />
      <div className={s.copy}>
        <h1><em>Lepota</em> ima<br />svoju <em>aveniju</em></h1>
        <p>L&rsquo;Avenue Beauty Concept. Uspori, uđi i prepusti se.</p>
      </div>
      <a className={s.cta} href={site.bookingUrl} target="_blank" rel="noreferrer">
        <span>Zakaži termin</span>
        <i><ArrowRight size={20} strokeWidth={1.6} aria-hidden /></i>
      </a>
    </section>
  );
}
