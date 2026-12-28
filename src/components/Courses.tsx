import { asset } from "@/content/asset";
import { courseGroups, courses } from "@/content/academy";
import { CourseStrip } from "./CourseStrip";
import { Lines } from "./Lines";
import s from "./Courses.module.scss";

export function Courses() {
  return (
    <section id="edukacije" className={s.wrap}>
      <Lines className={s.title} lines={["Izaberi", <em key="e">svoju tehniku</em>]} />
      {courseGroups.map((g) => (
        <article key={g.id} className={s.row}>
          <div className={s.photo}><img src={asset(g.photo)} alt="" data-parallax="8" /></div>
          <CourseStrip title={g.title} text={g.text} courses={courses.filter((c) => c.group === g.id)} />
        </article>
      ))}
    </section>
  );
}
