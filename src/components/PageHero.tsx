import type { ReactNode } from "react";
import { asset } from "@/content/asset";
import { site } from "@/content/site";
import { Arrow } from "./Arrow";
import { Lines } from "./Lines";
import s from "./PageHero.module.scss";

type Props = { title: readonly [string, string]; text: ReactNode; photo?: string; cta?: { href: string; label: string } | null };

/** Naslov u dva ugla, a između njih avenija od tri luka kroz koju se vidi fotografija. */
export function PageHero({ title, text, photo = "/images/svila.jpg", cta = { href: site.bookingUrl, label: "Zakaži termin" } }: Props) {
  const out = cta?.href.startsWith("http");
  return (
    <section className={s.hero}>
      <svg className={s.road} viewBox="0 0 1440 500" preserveAspectRatio="none" fill="none" aria-hidden>
        <path data-draw="load" pathLength={1} vectorEffect="non-scaling-stroke" d="M-10 120C220 60 360 420 720 300S1200 200 1450 270" />
      </svg>
      <h1 className={s.sr}>{title.join(" ")}</h1>
      <div className={s.one} aria-hidden><Lines as="p" lines={[title[0]]} /></div>
      <div className={s.arches} aria-hidden>{[0, 1, 2].map((i) => <div key={i}><img src={asset(photo)} alt="" /></div>)}</div>
      <div className={s.two} aria-hidden><Lines as="p" lines={[<em key="e">{title[1]}</em>]} /></div>
      <div className={s.text}>
        <p>{text}</p>
        {cta && <a href={cta.href} {...(out && { target: "_blank", rel: "noreferrer" })}>{cta.label}<Arrow dir={out ? "out" : "right"} size={18} /></a>}
      </div>
    </section>
  );
}
