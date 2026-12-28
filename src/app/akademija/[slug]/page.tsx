import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { CourseStrip } from "@/components/CourseStrip";
import { Enroll } from "@/components/Enroll";
import { Lines } from "@/components/Lines";
import { Technique } from "@/components/Technique";
import { courses } from "@/content/academy";
import s from "./page.module.scss";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return courses.find((c) => c.slug === slug) ?? notFound();
};

export const dynamicParams = false;
export const generateStaticParams = () => courses.map(({ slug }) => ({ slug }));

export async function generateMetadata(props: Props): Promise<Metadata> {
  const c = await find(props);
  return { title: `Edukacija: ${c.name}`, description: `${c.lead} Grupno ili individualno, L'Avenue Academy, Beograd.` };
}

export default async function Page(props: Props) {
  const c = await find(props);
  return (
    <>
      <section className={s.top}>
        <div className={s.art} style={{ background: c.tint }}><Technique art={c.art} /></div>
        <div className={s.info}>
          <Lines as="h1" lines={["Edukacija", <em key="e">{c.name}</em>]} />
          <p>{c.lead}</p>
          <dl>
            <div><dt>Za koga je</dt><dd>{c.for}</dd></div>
            <div><dt>Način rada</dt><dd>U grupi ili individualno</dd></div>
            <div><dt>Trajanje</dt><dd>{c.days ?? "Dobijaš uz program"}</dd></div>
            <div><dt>Cena</dt><dd>{c.price ?? "Na upit"}</dd></div>
          </dl>
          <a className={s.cta} href="#prijava"><span>Upiši se</span><Arrow dir="down" /></a>
        </div>
      </section>
      <section className={s.topics}>
        <Lines lines={["Šta", <em key="e">učiš</em>]} />
        <div>
          <ul data-rise>{c.topics.map((t) => <li key={t}>{t}</li>)}</ul>
          <p>Tačan program, termin i cenu dobijaš u odgovoru na prijavu.</p>
        </div>
      </section>
      <Enroll course={c.name} />
      <CourseStrip title={["Dodaj još", "jednu tehniku"]} text="Možeš da se prijaviš i za više edukacija odjednom." courses={courses.filter((x) => x.slug !== c.slug)} />
    </>
  );
}
