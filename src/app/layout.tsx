import type { Metadata, Viewport } from "next";
import "@fontsource-variable/onest";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "@/styles/globals.scss";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { default: `${site.name} | Edukacije i salon, Beograd`, template: `%s | L'Avenue Beograd` },
  description: site.description,
  robots: site.isDraft ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#7d6343" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr-Latn" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem("av-seen")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("seen")}catch(e){}` }} />
        <noscript><style>{`[data-loader]{display:none!important}html:not([data-ready]) *{animation-play-state:running!important}`}</style></noscript>
        <Motion />
        <a className="skip" href="#sadrzaj">Pređi na sadržaj</a>
        <Header />
        <main id="sadrzaj">{children}</main>
        <Contact />
        {site.isDraft && <p className="draft">Radna verzija: slike i programi su primeri</p>}
      </body>
    </html>
  );
}
