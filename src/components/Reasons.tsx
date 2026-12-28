import { Award, Sparkles, Store, UsersRound } from "lucide-react";
import { reasons } from "@/content/academy";
import { asset } from "@/content/asset";
import { Lines } from "./Lines";
import s from "./Reasons.module.scss";

const icons = { award: Award, store: Store, users: UsersRound, sparkles: Sparkles };

export function Reasons() {
  return (
    <section className={s.wrap}>
      <div className={s.head}>
        <Lines lines={["Znanje iz", "salona, ne iz", <em key="e">udžbenika.</em>]} />
        <p>L&rsquo;Avenue Academy vodi Jelena Divac, master trajne šminke.</p>
      </div>
      <div className={s.stage}>
        <svg className={s.road} viewBox="0 0 1260 900" fill="none" aria-hidden>
          <path data-draw pathLength={1} d="M640 -190C1010 -300 1290 0 1190 290" />
          <path d="m1180 272 9 20 18-13" />
        </svg>
        <div className={s.blob} data-grow><img src={asset("/images/lice-osmeh.jpg")} alt="" data-parallax="6" /></div>
        <img className={s.bit} src={asset("/images/kap-2.jpg")} alt="" data-float="90" />
        <img className={`${s.bit} ${s.bit2}`} src={asset("/images/kap-4.jpg")} alt="" data-float="-70" />
        <ul className={s.cards} data-rise>
          {reasons.map(({ icon, title, text }) => {
            const Icon = icons[icon];
            return <li key={title}><span><Icon size={30} strokeWidth={1.2} aria-hidden /></span><h3>{title}</h3><p>{text}</p></li>;
          })}
        </ul>
      </div>
    </section>
  );
}
