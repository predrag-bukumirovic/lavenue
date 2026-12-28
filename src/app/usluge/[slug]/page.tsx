import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryGrid } from "@/components/CategoryGrid";
import { Lines } from "@/components/Lines";
import { PageHero } from "@/components/PageHero";
import { Prices } from "@/components/Prices";
import { categories } from "@/content/services";
import s from "./page.module.scss";

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => {
  const { slug } = await params;
  return categories.find((c) => c.slug === slug) ?? notFound();
};

export const dynamicParams = false;
export const generateStaticParams = () => categories.map(({ slug }) => ({ slug }));

export async function generateMetadata(props: Props): Promise<Metadata> {
  const c = await find(props);
  return { title: `${c.title.join(" ")}, cene`, description: `${c.intro} L'Avenue, Tadeuša Košćuška 86, Beograd.` };
}

export default async function Page(props: Props) {
  const c = await find(props);
  return (
    <>
      <PageHero title={c.title} text={c.intro} photo={c.photo} />
      <Prices category={c} />
      <div className={s.rest}>
        <Lines lines={["Pogledaj", <em key="e">i ovo</em>]} />
        <CategoryGrid except={c.slug} />
      </div>
    </>
  );
}
