import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { asset } from "@/content/asset";
import { nav, site } from "@/content/site";
import { Lines } from "./Lines";
import s from "./Contact.module.scss";

export function Contact() {
  return (
    <footer id="kontakt" className={s.contact}>
      <div className={s.photo} style={{ backgroundImage: `url(${asset("/images/svila.jpg")})` }}>
        <Lines className={s.title} lines={["Vidimo se", <em key="e">u L&rsquo;Avenue</em>]} />
      </div>
      <div className={s.card}>
        <h3>Zakaži termin</h3>
        <p>Pošalji poruku na Instagramu i napiši koji tretman i dan ti odgovaraju.</p>
        <a className={s.write} href={site.bookingUrl} target="_blank" rel="noreferrer">
          <i><ArrowUpRight size={30} strokeWidth={1.1} aria-hidden /></i>
          <span>Piši nam</span>
        </a>
        <dl>
          <div><dt><MapPin size={18} strokeWidth={1.4} aria-hidden /> Adresa</dt><dd>{site.address ? <a href={site.mapUrl ?? undefined}>{site.address}</a> : "Uskoro"}</dd></div>
          <div><dt><Phone size={18} strokeWidth={1.4} aria-hidden /> Telefon</dt><dd>{site.phone ? <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a> : "Uskoro"}</dd></div>
          <div><dt><Clock size={18} strokeWidth={1.4} aria-hidden /> Radno vreme</dt>{site.hours.length ? site.hours.map((h) => <dd key={h.days}>{h.days}: {h.time}</dd>) : <dd>Uskoro</dd>}</div>
        </dl>
      </div>
      <div className={s.base}>
        <nav aria-label="Meni u podnožju">
          {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          <a href={site.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
        </nav>
        <div>
          <strong>L&rsquo;Avenue</strong>
          <p>© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
