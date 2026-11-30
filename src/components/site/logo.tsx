import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function Logo({ className, compact = false, href = "/" }: { className?: string; compact?: boolean; href?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex flex-col leading-none", className)} aria-label={`${site.name}, ${site.tagline}`}>
      <span className="flex items-center gap-2">
        <span className="studio-wordmark text-3xl font-bold leading-none tracking-[-0.12em]">CAP<span className="text-[#ff633d]">.</span></span>
        <span className="text-[9px] font-bold uppercase leading-tight tracking-[0.12em]">Media<br/>Studio</span>
      </span>
      {!compact && <span className="label mt-1.5 text-[9px] tracking-[0.06em] md:text-[10px]">{site.tagline}</span>}
    </Link>
  );
}
