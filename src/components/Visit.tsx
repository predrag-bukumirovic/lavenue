import { Armchair, CalendarCheck, MousePointerClick, Sparkles } from "lucide-react";
import { asset } from "@/content/asset";
import { Lines } from "./Lines";
import s from "./Visit.module.scss";

const steps = [
  { icon: MousePointerClick, title: "Biraš tretman", text: "Pogledaj cene i trajanje, pa izaberi šta ti treba." },
  { icon: CalendarCheck, title: "Zakazuješ online", text: "Slobodne termine vidiš na SrediMe, u bilo koje doba dana." },
  { icon: Armchair, title: "Dolaziš", text: "Pre početka prođemo kroz želje i odgovorimo na pitanja." },
  { icon: Sparkles, title: "Izlaziš drugačija", text: "Uz savet kako da rezultat potraje kod kuće." },
];

export function Visit() {
  return (
    <section id="dolazak" className={s.visit}>
      <div className={s.head}>
        <Lines lines={["Od klika", <>do <em>ogledala.</em></>]} />
        <p>Četiri koraka, bez pozivanja telefonom.</p>
      </div>
      <div className={s.stage}>
        <svg className={s.road} viewBox="0 0 1260 900" fill="none" aria-hidden>
          <path pathLength={1} d="M640 -150 C 1010 -260 1290 40 1190 330 C 1120 540 800 420 660 560 C 540 690 330 640 120 860" />
        </svg>
        <div className={s.blob}><img src={asset("/images/lice-osmeh.jpg")} alt="" /></div>
        <ol className={s.steps}>
          {steps.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <span><Icon size={28} strokeWidth={1.25} aria-hidden /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
