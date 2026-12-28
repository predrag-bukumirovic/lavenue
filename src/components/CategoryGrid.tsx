import Link from "next/link";
import { asset } from "@/content/asset";
import { categories, minPrice, rsd } from "@/content/services";
import { Arrow } from "./Arrow";
import s from "./CategoryGrid.module.scss";

export function CategoryGrid({ except }: { except?: string }) {
  return (
    <ul className={s.grid} data-rise>
      {categories.filter((c) => c.slug !== except).map((c) => (
        <li key={c.slug}>
          <Link href={`/usluge/${c.slug}/`}>
            <div><img src={asset(c.photo)} alt="" loading="lazy" data-parallax="5" /></div>
            <span><strong>{c.title[0]} <em>{c.title[1]}</em></strong><small>od {rsd(minPrice(c))}</small></span>
            <Arrow dir="out" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
