import Link from "next/link";
import { asset } from "@/content/asset";
import { enrollHref } from "@/content/site";
import { Arrow } from "./Arrow";
import { Lines } from "./Lines";
import s from "./Offer.module.scss";

export function Offer() {
  return (
    <section className={s.wrap}>
      <div className={s.left}>
        <svg viewBox="0 0 700 260" fill="none" aria-hidden><path data-draw pathLength={1} d="M-10 20C120 170 400 250 640 70" /><path d="m618 74 23-5-3 23" /></svg>
        <div className={s.small}><img src={asset("/images/obrve.jpg")} alt="" data-parallax="8" /></div>
        <Lines as="h3" lines={["Grupa ili jedan na", "jedan, kako ti", "više prija."]} />
        <p>Program, termin i cenu dobijaš pre nego što se odlučiš.</p>
      </div>
      <div className={s.right} style={{ backgroundImage: `url(${asset("/images/kap-1.jpg")})` }}>
        <div>
          <Lines as="h3" lines={["Tvoje mesto", <>na <em>akademiji</em></>]} />
          <p>Reci nam šta želiš da učiš.</p>
        </div>
        <Link href={enrollHref}><Arrow dir="out" size={24} /><span>Upiši se</span></Link>
      </div>
    </section>
  );
}
