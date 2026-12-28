import type { Metadata, Viewport } from "next";
import "@fontsource-variable/onest";
import "@fontsource-variable/bodoni-moda/wght-italic.css";
import "@/styles/globals.scss";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
  robots: site.isDraft ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#7d6343" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr-Latn">
      <body>{children}</body>
    </html>
  );
}
