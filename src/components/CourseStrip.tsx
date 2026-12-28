"use client";
import Link from "next/link";
import { useRef } from "react";
import type { Course } from "@/content/academy";
import { Arrow } from "./Arrow";
import { Lines } from "./Lines";
import { Technique } from "./Technique";
import s from "./CourseStrip.module.scss";

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link href={`/akademija/${course.slug}/`} className={s.card} style={{ background: course.tint }}>
      <span className={s.tag}>Edukacija</span>
      <Technique art={course.art} className={s.art} />
      <span className={s.name}><strong>{course.name}</strong><small>{course.price ?? "Cena na upit"}</small></span>
      <Arrow dir="out" size={18} />
    </Link>
  );
}

export function CourseStrip({ title, text, courses }: { title: readonly [string, string]; text: string; courses: Course[] }) {
  const ref = useRef<HTMLUListElement>(null);
  const next = () => {
    const el = ref.current!;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
    el.scrollTo({ left: end ? 0 : el.scrollLeft + el.firstElementChild!.clientWidth + 16, behavior: "smooth" });
  };
  return (
    <div className={s.body}>
      <div className={s.top}>
        <Lines as="h3" lines={[title[0], <em key="e">{title[1]}</em>]} />
        <button type="button" onClick={next} aria-label={`Sledeća edukacija: ${title.join(" ")}`}><Arrow /></button>
      </div>
      <ul ref={ref} className={s.strip} data-fan data-lenis-prevent-horizontal>
        {courses.map((c) => <li key={c.slug}><CourseCard course={c} /></li>)}
      </ul>
      <p>{text}</p>
    </div>
  );
}
