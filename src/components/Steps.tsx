import { Lines } from "./Lines";
import s from "./Steps.module.scss";

export function Steps({ title, steps }: { title: [string, string]; steps: { title: string; text: string }[] }) {
  return (
    <section className={s.steps}>
      <Lines lines={[title[0], <em key="e">{title[1]}</em>]} />
      <ol data-rise>{steps.map((x) => <li key={x.title}><h3>{x.title}</h3><p>{x.text}</p></li>)}</ol>
    </section>
  );
}
