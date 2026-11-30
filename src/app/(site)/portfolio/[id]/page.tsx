import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPortfolio } from "@/lib/content";
import { portfolioCategoryLabel } from "@/lib/categories";
export default async function ProjectPage({params}:{params:Promise<{id:string}>}) {
 const {id}=await params;
 const item=(await getPortfolio()).find(p=>p.id===id&&!p.id.startsWith("demo-"));
 if(!item) notFound();
 return <><section className="studio-paper pt-32 pb-16"><div className="container-x"><Link href="/portfolio" className="underline underline-offset-4">Portfolio</Link><p className="mt-10">{portfolioCategoryLabel[item.category]}</p><h1 className="mt-4 text-5xl md:text-8xl">{item.title ?? item.alt ?? "Project"}</h1></div></section><section className="container-x py-12 md:py-20">{item.image_url&&<div className="relative aspect-[3/2]"><Image src={item.image_url} alt={item.alt??item.title??""} fill sizes="100vw" className="object-contain" priority/></div>}{item.description&&<p className="mt-12 max-w-2xl whitespace-pre-line text-xl leading-relaxed">{item.description}</p>}{item.link_url&&/^https?:\/\//i.test(item.link_url)&&<a href={item.link_url} className="mt-8 inline-block underline" rel="noopener noreferrer" target="_blank">Bekijk het project</a>}<div className="mt-16 border-t border-bone/20 pt-8"><Link href="/portfolio">Terug naar portfolio</Link></div></section></>;
}
