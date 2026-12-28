import { asset } from "@/content/asset";
import { profiles } from "@/content/site";
import { Arrow } from "./Arrow";
import { Lines } from "./Lines";
import s from "./Follow.module.scss";

export function Follow() {
  return (
    <section className={s.follow}>
      <div className={s.a}><img src={asset("/images/nokti.jpg")} alt="" loading="lazy" data-parallax="8" /></div>
      <div className={s.mid}>
        <Lines lines={["Pogledaj", "radove"]} />
        <a href={profiles.brows.url} target="_blank" rel="noreferrer" aria-label="J.Di Brows na Instagramu">
          <img src={asset("/images/obrve.jpg")} alt="" loading="lazy" /><Arrow dir="out" size={26} />
        </a>
        <Lines lines={[<em key="e">na Instagramu</em>]} />
        <p>{profiles.brows.handle}</p>
      </div>
      <div className={s.b}><img src={asset("/images/lice-osmeh.jpg")} alt="" loading="lazy" data-parallax="8" /></div>
    </section>
  );
}
