import { ArrowUpRight } from "lucide-react";
import { asset } from "@/content/asset";
import { gallery, site } from "@/content/site";
import s from "./Gallery.module.scss";

export function Gallery() {
  return (
    <section id="galerija" className={s.gallery}>
      <div className={s.head}>
        <h2>Iz <em>salona</em></h2>
        <a href={site.instagramUrl} target="_blank" rel="noreferrer">
          {site.instagramHandle} <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden />
        </a>
      </div>
      <div className={s.strip} tabIndex={0} role="region" aria-label="Galerija, pomeraj levo i desno">
        {gallery.map((src, i) => (
          <img key={src} src={asset(src)} alt={`Fotografija iz salona ${i + 1}`} loading="lazy" />
        ))}
      </div>
    </section>
  );
}
