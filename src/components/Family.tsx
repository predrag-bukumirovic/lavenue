import { ArrowUpRight } from "lucide-react";
import { family } from "@/content/site";
import { Lines } from "./Lines";
import s from "./Family.module.scss";

export function Family() {
  return (
    <section className={s.family} aria-label="Još iz L'Avenue">
      {family.map((f) => (
        <a key={f.id} id={f.id} href={f.url} target="_blank" rel="noreferrer">
          <i><ArrowUpRight size={24} strokeWidth={1.25} aria-hidden /></i>
          <Lines lines={[f.title[0], <em key="e">{f.title[1]}</em>]} />
          <p>{f.text}</p>
          <span>{f.handle}</span>
        </a>
      ))}
    </section>
  );
}
