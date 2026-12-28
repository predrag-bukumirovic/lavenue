import { ArrowUpRight, Clock, HeartHandshake } from "lucide-react";
import { asset } from "@/content/asset";
import { site } from "@/content/site";
import { Lines } from "./Lines";
import s from "./Ethos.module.scss";

const points = [
  { icon: Clock, title: "Bez žurbe", text: "Dolaziš u dogovoreno vreme i taj sat je samo tvoj." },
  { icon: HeartHandshake, title: "Uz dogovor", text: "Prvo razgovaramo o tome šta želiš, pa tek onda počinjemo." },
];

export function Ethos() {
  return (
    <section id="o-nama" className={s.ethos}>
      <Lines className={s.title} lines={["Manje", "žurbe.", <em key="e">Više</em>, "tebe."]} />
      <a className={s.link} href={site.instagramUrl} target="_blank" rel="noreferrer">
        <i><ArrowUpRight size={24} strokeWidth={1.25} aria-hidden /></i>
        <span>Pogledaj nas<br />na Instagramu</span>
      </a>
      <img className={s.smears} src={asset("/images/teksture.jpg")} alt="" loading="lazy" />
      <dl className={s.points}>
        {points.map(({ icon: Icon, title, text }) => (
          <div key={title}>
            <dt><Icon size={32} strokeWidth={1.2} aria-hidden /> {title}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
