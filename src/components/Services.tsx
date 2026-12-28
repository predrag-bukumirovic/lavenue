"use client";
import { useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { asset } from "@/content/asset";
import { services, site } from "@/content/site";
import s from "./Services.module.scss";

export function Services() {
  const [active, setActive] = useState(0);
  return (
    <section id="usluge" className={s.services}>
      <h2>Izaberi <em>svoj ritual</em></h2>
      <div className={s.grid}>
        <div className={s.frame} aria-hidden>
          {services.map((x, i) => (
            <img key={x.name} src={asset(x.image)} alt="" className={i === active ? s.on : ""} />
          ))}
        </div>
        <ul className={s.list}>
          {services.map((x, i) => {
            const open = i === active;
            return (
              <li key={x.name} className={open ? s.open : ""}>
                <h3>
                  <button type="button" aria-expanded={open} aria-controls={`usluga-${i}`} onClick={() => setActive(open ? -1 : i)}>
                    {x.name}<Plus size={26} strokeWidth={1.25} aria-hidden />
                  </button>
                </h3>
                <div id={`usluga-${i}`} className={s.panel} inert={!open}>
                  <div>
                    <p>{x.text}</p>
                    <ul>{x.items.map((t) => <li key={t}>{t}</li>)}</ul>
                    <a href={site.bookingUrl} target="_blank" rel="noreferrer">
                      Pitaj za termin i cenu <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden />
                    </a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
