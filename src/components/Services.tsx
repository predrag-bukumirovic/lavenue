"use client";
import Link from "next/link";
import { useRef } from "react";
import { ArrowRight, ArrowUpRight, CalendarHeart } from "lucide-react";
import { asset } from "@/content/asset";
import { categories, findRow, minPrice, rsd, type Category } from "@/content/services";
import { site } from "@/content/site";
import { Lines } from "./Lines";
import s from "./Services.module.scss";

function Row({ service }: { service: Category }) {
  const strip = useRef<HTMLUListElement>(null);
  const name = service.title.join(" ");
  const next = () => {
    const el = strip.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + el.firstElementChild!.clientWidth + 16, behavior: "smooth" });
  };
  return (
    <article className={s.row}>
      <div className={s.photo}><img src={asset(service.photo)} alt={name} loading="lazy" /></div>
      <div className={s.body}>
        <div className={s.top}>
          <Lines as="h3" lines={[service.title[0], <em key="e">{service.title[1]}</em>]} />
          <button type="button" onClick={next} aria-label={`Sledeći tretman: ${name}`}><ArrowRight size={20} strokeWidth={1.4} /></button>
        </div>
        <ul ref={strip} className={s.cards}>
          {service.featured.map((f) => findRow(service, f)).map(([title, min, price], i) => (
            <li key={title} style={{ background: service.tint }}>
              <a href={site.bookingUrl} target="_blank" rel="noreferrer" aria-label={`${title}, ${rsd(price)}, zakaži termin`}>
                <span className={s.tag}>{name}</span>
                <span className={s.icon}><CalendarHeart size={16} strokeWidth={1.5} aria-hidden /></span>
                <span className={s.drop} data-shape={i % 3} style={{ backgroundImage: `url(${asset(service.drop)})` }} />
                <span className={s.label}><strong>{title}</strong><small>{min} min<b>{rsd(price)}</b></small></span>
              </a>
            </li>
          ))}
        </ul>
        <Link className={s.all} href={`/usluge/${service.slug}/`}>{`${name}: svi tretmani i cene`} <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden /></Link>
      </div>
    </article>
  );
}

export function Services() {
  return (
    <section id="usluge" className={s.services}>
      <Lines className={s.title} lines={["Izaberi", <em key="e">svoj ritual</em>]} />
      {categories.filter((c) => c.featured.length).map((c) => <Row key={c.slug} service={c} />)}
      <div className={s.more}>
        <Lines as="h3" lines={["Još", <em key="e">tretmana</em>]} />
        <div>
          <ul>
            {categories.filter((c) => !c.featured.length).map((c) => (
              <li key={c.slug}><Link href={`/usluge/${c.slug}/`}><strong>{c.title.join(" ")}</strong><span>{c.intro}</span><b>od {rsd(minPrice(c))}</b></Link></li>
            ))}
          </ul>
          <Link className={s.all} href="/usluge/">Sve usluge i cene <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}
