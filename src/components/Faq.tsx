import { Plus } from "lucide-react";
import { faq } from "@/content/site";
import { Lines } from "./Lines";
import s from "./Faq.module.scss";

export function Faq() {
  return (
    <section className={s.faq}>
      <Lines lines={["Česta", <em key="e">pitanja</em>]} />
      <div>
        {faq.map((f) => (
          <details key={f.q}>
            <summary>{f.q}<Plus size={24} strokeWidth={1.25} aria-hidden /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
