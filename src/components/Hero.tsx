import { ArrowRight } from "lucide-react";
import { asset } from "@/content/asset";
import { site } from "@/content/site";
import { Lines } from "./Lines";
import { Silk } from "./Silk";
import s from "./Hero.module.scss";

export function Hero() {
  return (
    <section className={s.hero} data-hero="full" style={{ backgroundImage: `url(${asset("/images/svila.jpg")})` }}>
      <Silk className={s.silk} />
      <div className={s.copy}>
        <Lines as="h1" lines={[<><em>Lepota</em> ima</>, <>svoju <em>aveniju</em></>]} />
        <p>Kozmetički salon na Dorćolu. Uspori, uđi i prepusti se.</p>
      </div>
      <a className={s.cta} href={site.bookingUrl} target="_blank" rel="noreferrer">
        <span>Zakaži termin</span>
        <i><ArrowRight size={20} strokeWidth={1.6} aria-hidden /></i>
      </a>
    </section>
  );
}
