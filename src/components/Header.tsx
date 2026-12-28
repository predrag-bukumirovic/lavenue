"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { enrollHref, nav, site } from "@/content/site";
import s from "./Header.module.scss";

export function Header() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false); // beli tekst preko naslovne slike
  const [away, setAway] = useState(false); // sakriveno pri skrolu nadole
  const path = usePathname();

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const hero = document.querySelector("[data-hero]");
      setLight(!!hero && scrollY < hero.clientHeight - 80);
      if (Math.abs(scrollY - last) > 6) { setAway(scrollY > last && scrollY > 200); last = scrollY; }
    };
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    onScroll(); setAway(false); close();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    addEventListener("av:leave", close);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", onKey); removeEventListener("av:leave", close); };
  }, [path]);

  return (
    <header className={[s.header, light && !open && s.light, away && !open && s.away, open && s.opened].filter(Boolean).join(" ")}>
      <Link href="/" className={s.logo} aria-label={`${site.name}, početna`}>L&rsquo;Avenue</Link>
      <nav id="meni" className={`${s.nav} ${open ? s.open : ""}`} aria-label="Glavni meni" data-lenis-prevent>
        {nav.map((n) => <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined}><span>{n.label}</span></Link>)}
        <a className={s.book} href={site.bookingUrl} target="_blank" rel="noreferrer">Zakaži tretman u salonu</a>
      </nav>
      <div className={s.pill}>
        <Link href={enrollHref}>Upiši se</Link>
        <button type="button" aria-expanded={open} aria-controls="meni" aria-label={open ? "Zatvori meni" : "Otvori meni"} onClick={() => setOpen(!open)}>
          {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>
      </div>
    </header>
  );
}
