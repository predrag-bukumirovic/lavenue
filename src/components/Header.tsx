"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarHeart, Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import s from "./Header.module.scss";

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const onScroll = () => setSolid(scrollY > (document.querySelector("[data-hero] > div, [data-hero=full]")?.clientHeight ?? 0) - 90);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("keydown", onKey);
    };
  }, [path]);

  return (
    <header className={`${s.header} ${solid || open ? s.solid : ""}`}>
      <Link href="/" className={s.logo} aria-label={`${site.name}, početna`} onClick={() => setOpen(false)}>L&rsquo;Avenue</Link>
      <nav id="meni" className={`${s.nav} ${open ? s.open : ""}`} aria-label="Glavni meni">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined} onClick={() => setOpen(false)}>{n.label}</Link>
        ))}
      </nav>
      <div className={s.pill}>
        <a href={site.bookingUrl} target="_blank" rel="noreferrer">
          <CalendarHeart size={18} strokeWidth={1.6} aria-hidden /> Zakaži
        </a>
        <button type="button" aria-expanded={open} aria-controls="meni" aria-label={open ? "Zatvori meni" : "Otvori meni"} onClick={() => setOpen(!open)}>
          {open ? <X size={20} strokeWidth={1.6} /> : <Menu size={20} strokeWidth={1.6} />}
        </button>
      </div>
    </header>
  );
}
