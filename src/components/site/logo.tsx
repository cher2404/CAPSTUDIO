import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function Logo({ className, compact = false, href = "/" }: { className?: string; compact?: boolean; href?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex flex-col leading-none", className)} aria-label={`${site.name}, ${site.tagline}`}>
      <span className="flex items-center gap-2.5">
        <svg viewBox="0 0 40 40" className="size-9 shrink-0 text-ember-soft" fill="none" aria-hidden="true">
          <path d="M15 5H5v10M25 35h10V25" stroke="currentColor" strokeWidth="2"/>
          <path d="M25 12a11 11 0 1 0 0 16M19 27l8-15 8 15M23 22h8" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
        </svg>
        <span className="font-display text-[1.2rem] font-semibold tracking-[-0.05em] text-bone md:text-2xl">CAP<span className="font-normal"> Media</span><span className="ml-1 text-ember-soft">.</span></span>
      </span>
      {!compact && <span className="label mt-1.5 text-[9px] tracking-[0.06em] md:text-[10px]">Studio · {site.tagline}</span>}
    </Link>
  );
}
