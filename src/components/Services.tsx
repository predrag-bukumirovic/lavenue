"use client";
import { useRef } from "react";
import { ArrowRight, ArrowUpRight, CalendarHeart } from "lucide-react";
import { asset } from "@/content/asset";
import { moreServices, services, site, type Service } from "@/content/site";
import { Lines } from "./Lines";
import s from "./Services.module.scss";

function Row({ service }: { service: Service }) {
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
          {service.items.map((item, i) => (
            <li key={item.name} style={{ background: service.tint }}>
              <a href={site.bookingUrl} target="_blank" rel="noreferrer" aria-label={`${item.name}, ${item.price} dinara, zakaži termin`}>
                <span className={s.tag}>{name}</span>
                <span className={s.icon}><CalendarHeart size={16} strokeWidth={1.5} aria-hidden /></span>
                <span className={s.drop} data-shape={i % 3} style={{ backgroundImage: `url(${asset(service.drop)})` }} />
                <span className={s.label}><strong>{item.name}</strong><small>{item.min} min<b>{item.price} RSD</b></small></span>
              </a>
            </li>
          ))}
        </ul>
        <p>{service.note}</p>
      </div>
    </article>
  );
}

export function Services() {
  return (
    <section id="usluge" className={s.services}>
      <Lines className={s.title} lines={["Izaberi", <em key="e">svoj ritual</em>]} />
      {services.map((x) => <Row key={x.photo} service={x} />)}
      <div className={s.more}>
        <Lines as="h3" lines={["Još", <em key="e">tretmana</em>]} />
        <div>
          <dl>
            {moreServices.map((m) => <div key={m.name}><dt>{m.name}</dt><dd>{m.price} RSD</dd></div>)}
          </dl>
          <a href={site.bookingUrl} target="_blank" rel="noreferrer">Ceo cenovnik i slobodni termini <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden /></a>
        </div>
      </div>
    </section>
  );
}
