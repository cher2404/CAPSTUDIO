"use client";
import {useState} from "react";
export function TypeLab(){
 const [word,setWord]=useState("CAP.");
 const [spacing,setSpacing]=useState(-5);
 const [weight,setWeight]=useState(700);
 return <section className="studio-experiment container-x py-20"><h2 className="text-5xl">Type lab.</h2><p className="mt-4">Onderzoek hoe letterafstand en gewicht een woord veranderen.</p><div className="mt-8 grid gap-8 md:grid-cols-3"><div className="space-y-5"><label className="block">Tekst<input className="mt-2 block w-full border border-bone/30 bg-transparent p-3" value={word} maxLength={18} onChange={e=>setWord(e.target.value)}/></label><label className="block">Letterafstand<input type="range" min={-10} max={20} value={spacing} onChange={e=>setSpacing(+e.target.value)}/></label><label className="block">Gewicht<input type="range" min={300} max={700} step={100} value={weight} onChange={e=>setWeight(+e.target.value)}/></label></div><div className="studio-paper flex min-h-64 items-center justify-center overflow-hidden p-6 md:col-span-2"><span className="break-all text-center text-[clamp(2rem,7vw,7rem)]" style={{letterSpacing:spacing/100+"em",fontWeight:weight}}>{word}</span></div></div></section>;
}
