"use client";
import { useRef } from "react";
import { ArrowRight, CalendarHeart } from "lucide-react";
import { asset } from "@/content/asset";
import { services, site, type Service } from "@/content/site";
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
            <li key={item} style={{ background: service.tint }}>
              <a href={site.bookingUrl} target="_blank" rel="noreferrer" aria-label={`${item}, zakaži termin`}>
                <span className={s.tag}>{name}</span>
                <span className={s.icon}><CalendarHeart size={16} strokeWidth={1.5} aria-hidden /></span>
                <span className={s.drop} data-shape={i % 3} style={{ backgroundImage: `url(${asset(service.drop)})` }} />
                <strong>{item}</strong>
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
    </section>
  );
}
