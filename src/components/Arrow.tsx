import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

const icons = { right: ArrowRight, out: ArrowUpRight, down: ArrowDown };

/** Krug sa strelicom: na prelaz mišem jedna strelica izleti, a druga ulazi. */
export function Arrow({ dir = "right", size = 20 }: { dir?: keyof typeof icons; size?: number }) {
  const Icon = icons[dir];
  return (
    <i className="arrow" data-dir={dir} aria-hidden>
      <Icon size={size} strokeWidth={1.3} /><Icon size={size} strokeWidth={1.3} />
    </i>
  );
}
