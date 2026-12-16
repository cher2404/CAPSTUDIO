import Link from "next/link";
import {site,instagramUrl} from "@/lib/site";
import {Logo} from "./logo";
export function SiteFooter({availability:_availability}:{availability?:string}){
 return <footer className="cap-footer"><div className="cap-footer-grid"><div><Logo/><p className="cap-footer-tag">Independent creative technology company.</p><a className="cap-footer-email" href={`mailto:${site.email}`}>{site.email} ↗</a></div><nav aria-label="Studio"><h2>Explore</h2><Link href="/products">Producten</Link><Link href="/studio">Studio</Link><Link href="/lab">Labs</Link><Link href="/journal">Journal</Link><Link href="/contact">Contact</Link></nav><nav aria-label="Informatie"><h2>Information</h2><Link href="/login">Klantportaal</Link><Link href="/privacy">Privacy</Link><Link href="/voorwaarden">Voorwaarden</Link><a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram ↗</a></nav></div><div className="cap-footer-bottom"><span>© {new Date().getFullYear()} {site.name}</span><span>Designed to explore. Built to evolve.</span>{site.kvk!=="00000000"&&<span>KvK {site.kvk}</span>}</div></footer>
}
