import type { ReactNode } from "react";
import { asset } from "@/content/asset";
import { Lines } from "./Lines";
import s from "./Split.module.scss";

export function Split({ title, photo, flip, children }: { title: [string, string]; photo: string; flip?: boolean; children: ReactNode }) {
  return (
    <section className={`${s.split} ${flip ? s.flip : ""}`}>
      <figure><img src={asset(photo)} alt="" loading="lazy" data-parallax="8" /></figure>
      <div>
        <Lines lines={[title[0], <em key="e">{title[1]}</em>]} />
        {children}
      </div>
    </section>
  );
}
