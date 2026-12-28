import { modes } from "@/content/academy";
import { enrollHref } from "@/content/site";
import { Arrow } from "./Arrow";
import { Lines } from "./Lines";
import s from "./Modes.module.scss";

export function Modes() {
  return (
    <section className={s.modes}>
      <Lines lines={["Kako želiš", <em key="e">da učiš?</em>]} />
      <div data-rise>
        {modes.map((m) => (
          <a key={m.title} href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${enrollHref}`}><h3>{m.title}</h3><ul>{m.lines.map((l) => <li key={l}>{l}</li>)}</ul><span>Pitaj za termin</span><Arrow dir="out" size={24} /></a>
        ))}
      </div>
    </section>
  );
}
