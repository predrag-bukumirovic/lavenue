import Link from "next/link";
import { asset } from "@/content/asset";
import { enrollHref, nav, profiles, site } from "@/content/site";
import { Arrow } from "./Arrow";
import { Lines } from "./Lines";
import s from "./Contact.module.scss";

export function Contact() {
  return (
    <footer id="kontakt" className={s.contact}>
      <div className={s.photo}><img src={asset("/images/svila.jpg")} alt="" loading="lazy" data-parallax="8" /></div>
      <div className={s.card}>
        <Lines as="h3" lines={["Upiši se na", "akademiju"]} />
        <p>Izaberi tehniku i pošalji prijavu. Program i cenu dobijaš u odgovoru.</p>
        <Link className={s.write} href={enrollHref}><Arrow dir="out" size={30} /><span>Prijava</span></Link>
        <p className={s.or}>Za tretman u salonu <a href={site.bookingUrl} target="_blank" rel="noreferrer">zakaži termin</a>.</p>
      </div>
      <div className={s.base}>
        <div className={s.cols}>
          <nav aria-label="Meni u podnožju"><b>Sajt</b>{nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}</nav>
          <div><b>Instagram</b>
            <a href={profiles.academy.url} target="_blank" rel="noreferrer">Academy</a><a href={site.instagramUrl} target="_blank" rel="noreferrer">Salon</a>
            <a href={profiles.brows.url} target="_blank" rel="noreferrer">J.Di Brows</a><a href={profiles.coworking.url} target="_blank" rel="noreferrer">Coworking</a></div>
          <div><b>Salon</b><a href={site.mapUrl} target="_blank" rel="noreferrer">{site.address}</a>{site.hours.map((h) => <span key={h.days}>{h.days} {h.time}</span>)}
            {site.phone && <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}>{site.phone}</a>}</div>
        </div>
        <div className={s.end}><strong>L&rsquo;Avenue</strong><p>© {new Date().getFullYear()} {site.name}</p></div>
      </div>
    </footer>
  );
}
