"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
export function StudioTransition({children}:{children:ReactNode}) {
 const path=usePathname();
 return <main id="main"><div key={path} className="studio-route">{children}</div></main>;
}
