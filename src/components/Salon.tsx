import Link from "next/link";
import { asset } from "@/content/asset";
import { categories, minPrice, rsd } from "@/content/services";
import { Arrow } from "./Arrow";
import { Lines } from "./Lines";
import s from "./Salon.module.scss";

export function Salon() {
  const [first, ...rest] = categories;
  const card = (c: (typeof categories)[number]) => (
    <Link key={c.slug} href={`/usluge/${c.slug}/`} className={s.card}>
      <div><img src={asset(c.photo)} alt="" loading="lazy" data-parallax="6" /></div>
      <h3>{c.title[0]} <em>{c.title[1]}</em></h3>
      <span>od {rsd(minPrice(c))}<Arrow dir="out" size={18} /></span>
    </Link>
  );
  return (
    <section className={s.salon}>
      <div className={s.big}>{card(first)}</div>
      <div className={s.side}>
        <Lines lines={["Salon", <em key="e">na Dorćolu</em>]} />
        <p>Dolaziš po tretman, a ne po znanje? I to je ovde.</p>
        <div className={s.pair}>{rest.slice(0, 2).map(card)}</div>
        <Link className={s.all} href="/usluge/"><Arrow dir="out" size={24} /><span>Sve usluge i cene</span></Link>
      </div>
    </section>
  );
}
