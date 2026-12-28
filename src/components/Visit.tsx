import { Armchair, CalendarCheck, MessageCircle, Sparkles } from "lucide-react";
import { asset } from "@/content/asset";
import { Lines } from "./Lines";
import s from "./Visit.module.scss";

const steps = [
  { icon: MessageCircle, title: "Pišeš nam", text: "Pošalji poruku na Instagramu i reci šta želiš da uradiš." },
  { icon: CalendarCheck, title: "Biramo termin", text: "Dogovorimo dan i sat koji ti odgovaraju." },
  { icon: Armchair, title: "Dolaziš", text: "Pre početka prođemo kroz želje i odgovorimo na pitanja." },
  { icon: Sparkles, title: "Izlaziš drugačija", text: "Uz savet kako da rezultat potraje kod kuće." },
];

export function Visit() {
  return (
    <section id="dolazak" className={s.visit}>
      <div className={s.head}>
        <Lines lines={["Od poruke", <>do <em>ogledala.</em></>]} />
        <p>Četiri koraka, bez čekanja na telefonu.</p>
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
