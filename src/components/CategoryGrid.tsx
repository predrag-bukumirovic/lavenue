import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { asset } from "@/content/asset";
import { categories, minPrice, rsd } from "@/content/services";
import s from "./CategoryGrid.module.scss";

export function CategoryGrid({ except }: { except?: string }) {
  return (
    <ul className={s.grid}>
      {categories.filter((c) => c.slug !== except).map((c) => (
        <li key={c.slug}>
          <Link href={`/usluge/${c.slug}/`}>
            <img src={asset(c.photo)} alt="" loading="lazy" />
            <span><strong>{c.title[0]} <em>{c.title[1]}</em></strong><small>od {rsd(minPrice(c))}</small></span>
            <i><ArrowUpRight size={20} strokeWidth={1.4} aria-hidden /></i>
          </Link>
        </li>
      ))}
    </ul>
  );
}
