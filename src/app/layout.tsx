import type { Metadata, Viewport } from "next";
import "@fontsource-variable/onest";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "@/styles/globals.scss";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { default: `${site.name} | Kozmetički salon, Dorćol`, template: `%s | L'Avenue Beograd` },
  description: site.description,
  robots: site.isDraft ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#7d6343" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr-Latn">
      <body>
        <a className="skip" href="#sadrzaj">Pređi na sadržaj</a>
        <Header />
        <main id="sadrzaj">{children}</main>
        <Contact />
        {site.isDraft && <p className="draft">Radna verzija: slike su primeri</p>}
      </body>
    </html>
  );
}
