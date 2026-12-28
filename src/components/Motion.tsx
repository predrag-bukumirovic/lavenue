"use client";
import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import s from "./Motion.module.scss";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Naslovi (Lines) čekaju ovaj signal, da se ne pokrenu iza zavese. */
const ready = (on: boolean) => {
  document.documentElement.dataset.ready = on ? "1" : "0";
  if (on) dispatchEvent(new Event("av:ready"));
};

/** Animacije vezane za skrol. Elementi se označavaju atributima: data-parallax, data-fan, data-draw, data-grow, data-rise, data-float. */
function scene() {
  gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
    const n = Number(el.dataset.parallax) || 12;
    gsap.fromTo(el, { yPercent: -n, scale: 1 + (n * 2.4) / 100 }, {
      yPercent: n, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
    });
  });
  gsap.utils.toArray<HTMLElement>("[data-fan]").forEach((el) => {
    gsap.from(el.children, {
      x: 220, y: 70, rotate: (i) => 7 + i * 5, autoAlpha: 0, duration: 1.3, ease: "expo.out", stagger: 0.09, clearProps: "transform,opacity,visibility",
      scrollTrigger: { trigger: el, start: "top 82%", once: true },
    });
  });
  gsap.utils.toArray<SVGPathElement>("[data-draw]").forEach((el) => {
    gsap.fromTo(el, { strokeDashoffset: 1 }, el.dataset.draw === "load"
      ? { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut", delay: 0.3 }
      : { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: el.ownerSVGElement, start: "top 85%", end: "bottom 65%", scrub: 0.6 } });
  });
  gsap.utils.toArray<HTMLElement>("[data-grow]").forEach((el) => {
    gsap.from(el, { clipPath: "inset(48% 48% 48% 48% round 40%)", duration: 1.5, ease: "expo.inOut", clearProps: "clipPath", scrollTrigger: { trigger: el, start: "top 78%", once: true } });
  });
  gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
    gsap.from(el.children, { y: 90, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.1, clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: el, start: "top 84%", once: true } });
  });
  gsap.utils.toArray<HTMLElement>("[data-float]").forEach((el) => {
    const n = Number(el.dataset.float) || 60;
    gsap.fromTo(el, { y: n, rotate: -n / 8 }, { y: -n, rotate: n / 8, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 } });
  });
}

export function Motion() {
  const router = useRouter();
  const path = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const lenis = useRef<Lenis | null>(null);
  const state = useRef({ first: true, covered: false, hash: "" });

  const open = (delay = 0) => {
    const el = root.current!;
    const [l, r] = gsap.utils.toArray<HTMLElement>("[data-half]", el);
    gsap.timeline({ delay, onStart: () => void gsap.delayedCall(0.35, ready, [true]), onComplete: () => { gsap.set(el, { autoAlpha: 0 }); lenis.current?.start(); } })
      .to("[data-mark]", { autoAlpha: 0, duration: 0.25 })
      .to("[data-line]", { autoAlpha: 0, duration: 0.2 }, "<")
      .to(l, { xPercent: -100, duration: 0.95, ease: "expo.inOut" }, "<")
      .to(r, { xPercent: 100, duration: 0.95, ease: "expo.inOut" }, "<");
    state.current.covered = false;
  };

  // Jednom: skrol, brojač i presretanje linkova.
  useIso(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    el.classList.add(s.live);
    if (calm()) {
      gsap.set(el, { autoAlpha: 0 });
      ready(true);
      return;
    }
    const smooth = new Lenis({ lerp: 0.09, anchors: false });
    lenis.current = smooth;
    smooth.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => smooth.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    smooth.stop();

    const seen = document.documentElement.classList.contains("seen");
    gsap.set("[data-mark], [data-line]", { autoAlpha: 0 });
    if (seen) {
      gsap.set(el, { autoAlpha: 0 });
      smooth.start();
      ready(true);
    } else {
      try { sessionStorage.setItem("av-seen", "1"); } catch {}
      const tl = gsap.timeline({ onComplete: () => open(0.1) });
      gsap.utils.toArray<HTMLElement>("[data-reel]", el).forEach((reel, i) => {
        const n = reel.children.length;
        for (let k = 1; k < n; k++) tl.to(reel, { yPercent: (-100 * k) / n, duration: 0.42, ease: "expo.inOut" }, 0.18 + (k - 1) * 0.42 + i * 0.07);
      });
      tl.to("[data-count]", { yPercent: -40, autoAlpha: 0, duration: 0.35, ease: "power2.in" })
        .set("[data-mark], [data-line]", { autoAlpha: 1 })
        .from("[data-mark] span", { yPercent: 120, duration: 0.6, ease: "expo.out" })
        .fromTo("[data-line]", { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: "expo.inOut" }, "<");
    }

    const click = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.("a");
      if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === "_blank" || a.origin !== location.origin) return;
      const same = a.pathname === location.pathname;
      if (same && a.hash) {
        const target = document.querySelector<HTMLElement>(a.hash);
        if (!target) return;
        e.preventDefault(); e.stopPropagation();
        dispatchEvent(new Event("av:leave"));
        smooth.scrollTo(target, { offset: -20, duration: 1.4 });
        return;
      }
      e.preventDefault(); e.stopPropagation();
      dispatchEvent(new Event("av:leave"));
      if (same) return void smooth.scrollTo(0, { duration: 1.4 });
      if (state.current.covered) return;
      state.current.covered = true;
      state.current.hash = a.hash;
      smooth.stop();
      const [l, r] = gsap.utils.toArray<HTMLElement>("[data-half]", el);
      gsap.killTweensOf([l, r, el]);
      gsap.set(el, { autoAlpha: 1 });
      gsap.set("[data-count]", { autoAlpha: 0 });
      gsap.timeline({ onComplete: () => { ready(false); router.push(a.pathname.slice(BASE.length) || "/", { scroll: false }); } })
        .fromTo(l, { xPercent: -100 }, { xPercent: 0, duration: 0.6, ease: "expo.inOut" })
        .fromTo(r, { xPercent: 100 }, { xPercent: 0, duration: 0.6, ease: "expo.inOut" }, "<")
        .set("[data-mark], [data-line]", { autoAlpha: 1 })
        .fromTo("[data-mark] span", { yPercent: 120 }, { yPercent: 0, duration: 0.35, ease: "expo.out" });
    };
    window.addEventListener("click", click, true);
    return () => {
      window.removeEventListener("click", click, true);
      gsap.ticker.remove(tick);
      smooth.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Na svakoj strani: animacije vezane za skrol.
  useIso(() => {
    if (calm()) return;
    const st = state.current;
    if (!st.first && !location.hash && !st.hash) lenis.current?.scrollTo(0, { immediate: true, force: true });
    const ctx = gsap.context(scene);
    const hash = st.hash || (st.first ? location.hash : "");
    st.hash = "";
    const jump = () => {
      ScrollTrigger.refresh();
      const target = hash && document.querySelector<HTMLElement>(hash);
      if (target) lenis.current?.scrollTo(target, { offset: -20, immediate: true, force: true });
    };
    const timer = setTimeout(jump, 60);
    addEventListener("load", jump);
    if (!st.first) {
      if (st.covered) open(0.15);
      else ready(true);
    }
    st.first = false;
    return () => { clearTimeout(timer); removeEventListener("load", jump); ctx.revert(); };
  }, [path]);

  return (
    <div ref={root} className={s.root} data-loader aria-hidden>
      <div className={s.half} data-half /><div className={s.half} data-half />
      <div className={s.line} data-line />
      <div className={s.count} data-count>
        {["0279", "0589"].map((d) => (
          <div key={d}><div data-reel>{[...d].map((x, i) => <b key={i}>{x}</b>)}</div></div>
        ))}
      </div>
      <div className={s.mark} data-mark><span>L&rsquo;Avenue</span></div>
    </div>
  );
}
