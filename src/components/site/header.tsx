"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState} from "react";
import {Logo} from "./logo";
const nav=[{href:"/products",label:"Producten"},{href:"/studio",label:"Studio"},{href:"/lab",label:"Labs"},{href:"/journal",label:"Journal"},{href:"/contact",label:"Contact"}];
export function SiteHeader({availability:_availability}:{availability?:string}){
 const path=usePathname(),[open,setOpen]=useState(false);
 return <header className="cap-header"><div className="cap-header-inner"><Logo/><nav className="cap-desktop" aria-label="Hoofdmenu">{nav.map(n=><Link key={n.href} href={n.href} aria-current={path===n.href?"page":undefined}>{n.label}</Link>)}</nav><Link className="cap-portal cap-desktop" href="/login">Portaal ↗</Link><button className="cap-menu" aria-expanded={open} aria-controls="cap-mobile-nav" onClick={()=>setOpen(!open)}>{open?"Sluiten":"Menu"} <span aria-hidden="true">{open?"×":"+"}</span></button></div>{open&&<nav id="cap-mobile-nav" className="cap-mobile" aria-label="Mobiel menu">{nav.map(n=><Link key={n.href} href={n.href} onClick={()=>setOpen(false)} aria-current={path===n.href?"page":undefined}>{n.label}</Link>)}<Link href="/login" onClick={()=>setOpen(false)}>Portaal ↗</Link></nav>}</header>
}
