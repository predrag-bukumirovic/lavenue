"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { asset } from "@/content/asset";
import s from "./Hero.module.scss";

const slides = [
  { src: "/images/lice-osmeh.jpg", card: true },
  { src: "/images/kap-2.jpg" },
  { src: "/images/obrve.jpg", card: true },
  { src: "/images/svila.jpg" },
  { src: "/images/sminka.jpg", card: true },
  { src: "/images/kap-4.jpg" },
];

/** Slike rastu iz sredine ekrana, jedna preko druge. */
export function HeroSlides() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = [...el.children] as HTMLElement[];
    let i = 0, z = 1, visible = true, call: gsap.core.Tween | undefined;
    const step = () => {
      if (visible && !document.hidden) {
        const it = items[i % items.length];
        const card = it.dataset.card === "1";
        const prev = items[(i + items.length - 1) % items.length];
        gsap.set(it, { zIndex: ++z, autoAlpha: 1 });
        gsap.fromTo(it, { clipPath: "inset(50% 50% 50% 50%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", onComplete: () => { if (!card) items.forEach((x) => x !== it && gsap.set(x, { autoAlpha: 0 })); else if (prev.dataset.card === "1") gsap.set(prev, { autoAlpha: 0 }); } });
        gsap.fromTo(it.firstElementChild, { scale: 1.5 }, { scale: 1, duration: 2.6, ease: "expo.out" });
        i++;
      }
      call = gsap.delayedCall(2.7, step);
    };
    const start = () => { call = gsap.delayedCall(1.1, step); };
    if (document.documentElement.dataset.ready === "1") start();
    else addEventListener("av:ready", start, { once: true });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    return () => { removeEventListener("av:ready", start); call?.kill(); gsap.killTweensOf(items); io.disconnect(); };
  }, []);
  return (
    <div ref={ref} className={s.slides} aria-hidden>
      {slides.map((x) => <div key={x.src} data-card={x.card ? 1 : 0}><img src={asset(x.src)} alt="" /></div>)}
    </div>
  );
}
