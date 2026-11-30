import Image from "next/image";
import Link from "next/link";
import { getHero, getPortfolio, getTexts } from "@/lib/content";
import { portfolioCategoryLabel } from "@/lib/categories";
import { site } from "@/lib/site";

export const revalidate = 300;

export default async function HomePage() {
  const [hero, portfolio, t] = await Promise.all([getHero(), getPortfolio(), getTexts()]);
  const work = portfolio.filter(p => p.image_url && !p.id.startsWith("demo-")).slice(0, 6);
  const disciplines = ([1,2,3,4] as const).map(n => ({title:t[`home.block_${n}_title`],text:t[`home.block_${n}_text`]})).filter(d => d.title.trim());
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: site.description,
    url: site.url,
    email: site.email,
    founder: { "@type": "Person", name: site.owner },
    areaServed: { "@type": "Country", name: "Nederland" },
    sameAs: [`https://instagram.com/${site.instagram}`],
  };
  return (
    <div className="overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="studio-paper pt-32 pb-12 md:pt-40"><div className="container-x">
        <div className="flex items-center justify-between border-b border-bone/20 pb-4 font-mono text-[10px] uppercase tracking-widest text-mist"><span>Independent creative studio</span><span>NL / Digital & Visual</span></div>
        <h1 className="mt-8 text-[clamp(2.6rem,7.8vw,7.5rem)] leading-[0.86] tracking-[-0.075em]">Creative by nature.<br/><span className="studio-accent">Technical by design.</span></h1>
        <div className="my-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-lg text-lg leading-relaxed text-bone-dim">{t["home.hero_subtitle"]}</p>
          <Link href="/portfolio" className="self-start border-b border-ember-soft pb-2 text-sm text-bone">Ontdek het werk ↗</Link>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden bg-ink-850 md:aspect-[2.35/1]">
          {hero.src && <Image src={hero.src} alt={hero.alt ?? ""} fill priority sizes="100vw" className="object-cover"/>}
          <div className="absolute bottom-4 left-4 bg-ink-950/85 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-bone">CAP / Studio in motion</div>
        </div>
        </div>
      </section>
      <section className="container-x py-24 md:py-36">
        <div className="mb-12 flex items-end justify-between gap-4"><div><p className="label mb-4">01 / Portfolio</p><h2 className="text-6xl md:text-8xl">Selected <em className="text-ember-soft">work.</em></h2></div><Link href="/portfolio" className="shrink-0 text-sm text-bone underline underline-offset-8">Alles ↗</Link></div>
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-12">
          {work.map((item,i)=><Link key={item.id} href="/portfolio" className={`group block ${i%3===0?"md:col-span-8":i%3===1?"md:col-span-4 md:mt-28":"md:col-span-7 md:col-start-4"}`}>
            <div className={`relative overflow-hidden bg-ink-850 ${i%3===1?"aspect-[4/5]":"aspect-[3/2]"}`}><Image src={item.image_url} alt={item.alt ?? item.title ?? ""} fill sizes="(min-width:768px) 65vw,100vw" className="object-cover transition-transform duration-700 group-hover:scale-105"/></div>
            <div className="mt-4 flex justify-between gap-4 border-b border-bone/20 pb-4"><div><p className="label">{portfolioCategoryLabel[item.category]}</p><h3 className="mt-2 text-2xl">{item.title ?? item.alt ?? "Project"}</h3></div><span className="text-ember-soft">↗</span></div>
          </Link>)}
        </div>
      </section>
      <section className="studio-paper py-24 text-[#171615] md:py-36">
        <div className="container-x"><p className="mb-8 font-mono text-xs uppercase tracking-widest">02 / The studio</p><h2 className="max-w-5xl text-[clamp(3rem,8vw,7rem)] leading-[0.95] text-[#171615]">Van idee naar<br/><em>iets eigens.</em></h2>
          <div className="mt-16 grid gap-8 md:grid-cols-2">{disciplines.map((d,i)=><Link href="/diensten" key={i} className="group border-t border-black/25 py-6"><span className="font-mono text-xs">0{i+1} /</span><h3 className="mt-4 text-4xl text-[#171615]">{d.title} <span className="text-[#805b39]">↗</span></h3><p className="mt-4 max-w-md leading-relaxed">{d.text}</p></Link>)}</div>
          <Link href="/over-mij" className="mt-12 inline-block border-b border-black pb-2">Meer over de studio ↗</Link>
        </div>
      </section>
      <section className="container-x py-24 md:py-36"><p className="label mb-6">03 / Contact</p><Link href="/contact?type=offerte" className="group block"><h2 className="text-[clamp(3.5rem,10vw,9rem)] leading-[0.85]">Vertel me<br/><em className="text-ember-soft">over je idee.</em> <span className="inline-block transition-transform group-hover:translate-x-2">↗</span></h2></Link><p className="mt-8 text-bone-dim">{t["home.cta_button"]}</p><a className="mt-4 inline-block underline underline-offset-4" href={`mailto:${site.email}`}>{site.email}</a></section>
    </div>
  );
}
