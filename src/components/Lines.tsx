"use client";
import { useEffect, useRef, type ReactNode } from "react";
import s from "./Lines.module.scss";

/** Naslov čiji redovi izranjaju iza maske kada stignu na ekran. Bez JavaScripta su vidljivi odmah. */
export function Lines({ as: Tag = "h2", lines, className = "" }: { as?: "h1" | "h2" | "h3" | "p"; lines: ReactNode[]; className?: string }) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.dataset.state = "wait";
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.dataset.state = "in";
      io.disconnect();
    }, { threshold: 0.2 });
    const start = () => io.observe(el);
    if (document.documentElement.dataset.ready === "1") start();
    else addEventListener("av:ready", start, { once: true });
    return () => { removeEventListener("av:ready", start); io.disconnect(); };
  }, []);
  return (
    <Tag ref={ref} className={`${s.lines} ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className={s.line}><span style={{ transitionDelay: `${i * 90}ms` }}>{l}</span>{" "}</span>
      ))}
    </Tag>
  );
}
