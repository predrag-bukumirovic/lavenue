import { team } from "@/content/site";
import { Lines } from "./Lines";
import s from "./Team.module.scss";

export function Team() {
  return (
    <section className={s.team}>
      <Lines lines={["Ko te", <em key="e">dočekuje</em>]} />
      <ul data-rise>
        {team.map((t) => (
          <li key={t.name[1]}>
            <h3>{t.name[0]}<em>{t.name[1]}</em></h3>
            <strong>{t.role}</strong>
            <p>{t.text}</p>
            <div>{t.skills.map((k) => <span key={k}>{k}</span>)}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
