import type { Art } from "@/content/academy";

const BROW = "M18 112C44 66 92 44 132 50c24 4 44 20 56 42-22-16-48-24-74-22C78 72 48 90 28 122Z";
const f = (n: number) => n.toFixed(1);

/** Dlačice duž luka obrve: na početku stoje uspravno, ka repu poležu. */
function hairs(to: number) {
  const out: string[] = [];
  for (let i = 0; i < 34; i++) {
    const t = i / 33;
    if (t > to) break;
    const x = 22 + t * 160, y = 116 - Math.sin(t * Math.PI * 0.72) * 58 + t * 12;
    const a = -1.45 + t * 1.75 + (i % 3) * 0.09, len = 27 - t * 9;
    out.push(`M${f(x)} ${f(y)}q${f(Math.cos(a) * len * 0.35)} ${f(Math.sin(a) * len * 0.65)} ${f(Math.cos(a) * len)} ${f(Math.sin(a) * len)}`);
  }
  return out.join("");
}
/** Trepavice duž donjeg luka zatvorenog oka. */
function lashes() {
  let d = "";
  for (let i = 0; i <= 15; i++) {
    const t = i / 15, x = 30 + t * 140, y = 72 + Math.sin(t * Math.PI) * 34, a = 2.25 - t * 1.7, l = 26 + Math.sin(t * Math.PI) * 8 + t * 8;
    d += `M${f(x)} ${f(y)}q${f(Math.cos(a) * l * 0.4)} ${f(Math.sin(a) * l * 0.8)} ${f(Math.cos(a) * l * 1.1)} ${f(Math.sin(a) * l * 0.72)}`;
  }
  return d;
}

export function Technique({ art, className }: { art: Art; className?: string }) {
  const id = `t-${art}`;
  return (
    <svg viewBox="0 0 206 160" fill="none" className={className} aria-hidden strokeLinecap="round" stroke="#4b3122">
      <defs>
        <linearGradient id={`${id}-a`} x1="0" x2="1"><stop offset=".02" stopColor="#5a3a28" stopOpacity=".08" /><stop offset=".45" stopColor="#5a3a28" stopOpacity=".62" /><stop offset="1" stopColor="#3f281b" /></linearGradient>
        <linearGradient id={`${id}-b`} x1="0" x2="1"><stop offset=".38" stopColor="#5a3a28" stopOpacity="0" /><stop offset="1" stopColor="#3f281b" /></linearGradient>
        <radialGradient id={`${id}-c`} cx=".5" cy=".5" r=".62"><stop stopColor="#d98a86" /><stop offset="1" stopColor="#a4454c" /></radialGradient>
      </defs>
      {art === "powder" && <path d={BROW} fill={`url(#${id}-a)`} stroke="none" />}
      {art === "strokes" && <path d={hairs(1)} strokeWidth="2.1" />}
      {art === "combo" && <><path d={BROW} fill={`url(#${id}-b)`} stroke="none" /><path d={hairs(0.62)} strokeWidth="2" /></>}
      {art === "lips" && <g stroke="none" fill={`url(#${id}-c)`}><path d="M16 80C44 60 70 38 84 40c8 1 13 8 19 8s11-7 19-8c14-2 40 20 68 40-26 0-54 4-87 4s-61-4-87-4Z" /><path d="M20 84c28 3 54 6 83 6s55-3 83-6c-20 24-48 42-83 42S40 108 20 84Z" /></g>}
      {art === "liner" && <><path d="M26 84C56 128 122 130 156 88c8-3 20-12 28-24-8 28-26 48-52 58-40 14-84-2-106-38Z" fill={`url(#${id}-a)`} stroke="none" /><path d={lashes()} strokeWidth="1" opacity=".45" transform="translate(-4 8) scale(.94)" /></>}
      {art === "lashes" && <><path d="M30 72c36 46 104 46 140 0" strokeWidth="2.6" /><path d={lashes()} strokeWidth="2" /></>}
    </svg>
  );
}
