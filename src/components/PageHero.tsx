import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { asset } from "@/content/asset";
import { site } from "@/content/site";
import { Lines } from "./Lines";
import s from "./PageHero.module.scss";

type Props = { title: [string, string]; text: ReactNode; photo?: string; cta?: { href: string; label: string } | null };

export function PageHero({ title, text, photo, cta = { href: site.bookingUrl, label: "Zakaži termin" } }: Props) {
  return (
    <section className={`${s.hero} ${photo ? s.split : ""}`} data-hero>
      <div className={s.copy} style={{ backgroundImage: `url(${asset("/images/svila.jpg")})` }}>
        <Lines as="h1" lines={[title[0], <em key="e">{title[1]}</em>]} />
        <p>{text}</p>
        {cta && (
          <a href={cta.href} target="_blank" rel="noreferrer">
            {cta.label}<i><ArrowRight size={18} strokeWidth={1.6} aria-hidden /></i>
          </a>
        )}
      </div>
      {photo && <img src={asset(photo)} alt="" />}
    </section>
  );
}
