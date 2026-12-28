"use client";
import { useState } from "react";
import { courses } from "@/content/academy";
import { profiles, site } from "@/content/site";
import { asset } from "@/content/asset";
import { Arrow } from "./Arrow";
import { Lines } from "./Lines";
import s from "./Enroll.module.scss";

const levels = ["Počinjem od nule", "Već radim u beauty branši", "Radim trajnu šminku"];
const ways = ["Individualno", "U grupi", "Nisam sigurna"];

export function Enroll({ course }: { course?: string }) {
  const [name, setName] = useState("");
  const [pick, setPick] = useState(course ?? courses[0].name);
  const [level, setLevel] = useState(levels[0]);
  const [way, setWay] = useState(ways[0]);
  const [done, setDone] = useState<"" | "copied" | "manual">("");

  const message = `Zdravo${name.trim() ? `, ja sam ${name.trim()}` : ""}! Zanima me edukacija: ${pick}. Način rada: ${way.toLowerCase()}. Iskustvo: ${level.toLowerCase()}. Molim vas za program, prvi termin i cenu.`;

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const tab = window.open("", "_blank");
    let ok = true;
    try { await navigator.clipboard.writeText(message); } catch { ok = false; }
    setDone(ok ? "copied" : "manual");
    if (ok && tab) { tab.opener = null; tab.location.href = profiles.academy.dm; } else tab?.close();
  };
  const group = (label: string, id: string, items: string[], value: string, set: (v: string) => void) => (
    <fieldset>
      <legend>{label}</legend>
      <div>{items.map((x) => <label key={x}><input type="radio" name={id} checked={value === x} onChange={() => { set(x); setDone(""); }} /><span>{x}</span></label>)}</div>
    </fieldset>
  );

  return (
    <section id="prijava" className={s.wrap} style={{ backgroundImage: `url(${asset("/images/kap-2.jpg")})` }}>
      <div className={s.intro}>
        <Lines lines={["Upiši", <em key="e">edukaciju</em>]} />
        <p>Izaberi šta te zanima, a mi ti složimo poruku za akademiju. Prijava te ne obavezuje.</p>
      </div>
      <form className={s.form} onSubmit={send}>
        <label className={s.field}>Tvoje ime<input value={name} onChange={(e) => { setName(e.target.value); setDone(""); }} autoComplete="given-name" /></label>
        <label className={s.field}>Edukacija
          <select value={pick} onChange={(e) => { setPick(e.target.value); setDone(""); }}>{courses.map((c) => <option key={c.slug}>{c.name}</option>)}</select>
        </label>
        {group("Kako želiš da učiš?", "nacin", ways, way, setWay)}
        {group("Koliko iskustva imaš?", "iskustvo", levels, level, setLevel)}
        <button type="submit"><span>Kopiraj poruku i otvori Instagram</span><Arrow /></button>
        <div role="status">
          {done === "copied" && <p>Poruka je kopirana. Nalepi je u razgovor sa <a href={profiles.academy.dm} target="_blank" rel="noreferrer">{profiles.academy.handle}</a> i pošalji.</p>}
          {done === "manual" && <><p>Kopiraj ovu poruku i pošalji je na <a href={profiles.academy.dm} target="_blank" rel="noreferrer">{profiles.academy.handle}</a>:</p><textarea readOnly rows={5} value={message} onFocus={(e) => e.target.select()} /></>}
        </div>
        {site.phone && <a className={s.wa} href={`https://wa.me/${site.phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">Pošalji preko WhatsApp-a</a>}
      </form>
    </section>
  );
}
