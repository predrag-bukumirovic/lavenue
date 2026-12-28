import { rsd, type Category } from "@/content/services";
import s from "./Prices.module.scss";

export function Prices({ category }: { category: Category }) {
  return (
    <div className={s.prices}>
      {category.groups.map((g) => (
        <section key={g.name}>
          <h2>{g.name}</h2>
          <ul>
            {g.rows.map(([name, min, price, text]) => (
              <li key={name}>
                <div><h3>{name}</h3>{text && <p>{text}</p>}</div>
                <span>{min} min</span>
                <b>{rsd(price)}</b>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {category.note && <p className={s.note}>{category.note}</p>}
    </div>
  );
}
