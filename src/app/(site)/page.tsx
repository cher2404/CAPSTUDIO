import Link from "next/link";
import { site } from "@/lib/site";
import { ventures, stages } from "@/lib/ventures";
import styles from "./venture.module.css";

export default function HomePage() {
 return <div className={styles.studio}>
 <section className={styles.hero}>
 <div className={styles.heroCopy}><p className={styles.label}>Independent creative technology company</p><h1>Ideas into products.<br/><em>Products into possibilities.</em></h1><p className={styles.intro}>CAP Media Studio ontwikkelt digitale producten op het snijvlak van technologie, creativiteit en ondernemerschap.</p><Link className={styles.cta} href="/products">Ontdek onze producten <span aria-hidden="true">↗</span></Link></div>
 <div className={styles.art} aria-hidden="true"><svg viewBox="0 0 600 600" fill="none">{Array.from({length:36},(_,i)=><ellipse key={i} cx="300" cy="300" rx={100+i*4.5} ry={45+i*2.7} transform={`rotate(${i*7} 300 300)`} stroke={i%5===0?"#dceab7":"#77978b"} strokeWidth=".8" opacity={.35+i*.012}/>)}<circle cx="300" cy="300" r="5" fill="#dceab7"/></svg><span>FORM / SYSTEM / POSSIBILITY</span></div>
 <div className={styles.heroFoot}><span>SOFTWARE / INTELLIGENCE / EXPERIENCES</span><a href="#studio">Scroll om te ontdekken ↓</a></div>
 </section>
 <section id="studio" className={styles.section}><p className={styles.label}>01 / The studio</p><h2>Nieuwsgierigheid is het begin.<br/> <em>Een product is het resultaat.</em></h2><p className={styles.lead}>Geen traditioneel bureau, maar een onafhankelijke productstudio. We onderzoeken ideeën, bouwen prototypes en ontwikkelen digitale producten met een eigen identiteit en een duidelijke functie.</p><Link href="/studio" className={styles.cta}>Over de studio ↗</Link></section>
 <section className={styles.section}><div className={styles.sectionHead}><div><p className={styles.label}>02 / Our universe</p><h2>Vier richtingen.<br/> Eén nieuwsgierige geest.</h2></div><Link href="/products" className={styles.cta}>Productportfolio ↗</Link></div><div className={styles.grid}>{ventures.map((v,i)=><Link key={v.slug} href={v.href} className={styles.tile}><span className={styles.label}>0{i+1} / {v.tag}</span><div className={styles.symbol} aria-hidden="true">{v.symbol}</div><h3>{v.name}</h3><p>{v.description}</p><span className={styles.tileLink}>Ontdek meer ↗</span></Link>)}</div></section>
 <section className={styles.section}><p className={styles.label}>03 / From idea to impact</p><h2>Experimenteren.<br/><em>En doorbouwen.</em></h2><div className={styles.process}>{stages.map((s,i)=><div key={s.title}><span className={styles.label}>0{i+1}</span><h3>{s.title}</h3><p>{s.text}</p></div>)}</div></section>
 <section className={styles.section}><p className={styles.label}>04 / CAP Labs</p><h2>Ruimte voor het<br/><em>onverwachte.</em></h2><p className={styles.lead}>Een plek voor experimenten, nieuwe interfaces en ideeën die nog geen vaste vorm hebben.</p><Link href="/lab" className={styles.cta}>Verken het lab ↗</Link></section>
 <section className={styles.section}><p className={styles.label}>05 / Connect</p><h2>Een goed idee<br/>begint met een gesprek.</h2><a className={styles.cta} href={`mailto:${site.email}`}>{site.email} ↗</a></section>
 </div>
}
