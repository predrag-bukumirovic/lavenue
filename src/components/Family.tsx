import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { family } from "@/content/site";
import { Lines } from "./Lines";
import s from "./Family.module.scss";

export function Family() {
  return (
    <section className={s.family} aria-label="Još iz L'Avenue">
      {family.map((f) => (
        <Link key={f.href} href={f.href}>
          <i><ArrowUpRight size={24} strokeWidth={1.25} aria-hidden /></i>
          <Lines lines={[f.title[0], <em key="e">{f.title[1]}</em>]} />
          <p>{f.text}</p>
          <span>{f.label}</span>
        </Link>
      ))}
    </section>
  );
}
