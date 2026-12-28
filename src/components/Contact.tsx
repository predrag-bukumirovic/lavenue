import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { asset } from "@/content/asset";
import { nav, site } from "@/content/site";
import s from "./Contact.module.scss";

export function Contact() {
  return (
    <footer id="kontakt" className={s.contact} style={{ backgroundImage: `url(${asset("/images/svila-tamna.jpg")})` }}>
      <h2>Vidimo se <em>u L&rsquo;Avenue</em></h2>
      <a className={s.cta} href={site.bookingUrl} target="_blank" rel="noreferrer">
        <span>Piši nam na Instagramu</span>
        <i><ArrowRight size={20} strokeWidth={1.6} aria-hidden /></i>
      </a>
      <dl className={s.info}>
        <div>
          <dt><MapPin size={22} strokeWidth={1.25} aria-hidden /> Adresa</dt>
          <dd>{site.address ? <a href={site.mapUrl ?? undefined}>{site.address}</a> : "Uskoro"}</dd>
        </div>
        <div>
          <dt><Phone size={22} strokeWidth={1.25} aria-hidden /> Telefon</dt>
          <dd>{site.phone ? <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a> : "Uskoro"}</dd>
        </div>
        <div>
          <dt><Clock size={22} strokeWidth={1.25} aria-hidden /> Radno vreme</dt>
          {site.hours.length ? site.hours.map((h) => <dd key={h.days}>{h.days}: {h.time}</dd>) : <dd>Uskoro</dd>}
        </div>
      </dl>
      <div className={s.base}>
        <span>© {new Date().getFullYear()} {site.name}</span>
        <nav aria-label="Meni u podnožju">{nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
      </div>
    </footer>
  );
}
