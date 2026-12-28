import Link from "next/link";
import { HeartHandshake, PenLine } from "lucide-react";
import { asset } from "@/content/asset";
import { Arrow } from "./Arrow";
import { Lines } from "./Lines";
import s from "./Ethos.module.scss";

const points = [
  { icon: PenLine, title: "Prvo ruka", text: "Oblik i mustra dolaze pre mašinice. Dobra obrva počinje od crteža." },
  { icon: HeartHandshake, title: "Pa klijentkinja", text: "Učiš i kako da pričaš o željama, bojama i nezi, jer se dobar tretman dogovara." },
];

export function Ethos() {
  return (
    <section className={s.ethos}>
      <Lines className={s.title} lines={["Jedna", "linija.", <em key="e">Tvoj</em>, "potpis."]} />
      <Link className={s.link} href="/akademija/"><Arrow dir="out" size={24} /><span>Upoznaj<br />akademiju</span></Link>
      <img className={s.smears} src={asset("/images/teksture.jpg")} alt="" loading="lazy" data-float="60" />
      <dl className={s.points} data-rise>
        {points.map(({ icon: Icon, title, text }) => (
          <div key={title}><dt><Icon size={32} strokeWidth={1.2} aria-hidden /> {title}</dt><dd>{text}</dd></div>
        ))}
      </dl>
    </section>
  );
}
