import { courses } from "@/content/academy";
import { Technique } from "./Technique";
import s from "./Marquee.module.scss";

export function Marquee() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>{courses.map((c) => <li key={c.slug}><span style={{ background: c.tint }}><Technique art={c.art} /></span>{c.name}</li>)}</ul>
  );
  return <div className={s.wrap}><div>{row(false)}{row(true)}</div></div>;
}
