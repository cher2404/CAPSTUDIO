"use client";
import { useState } from "react";
import Image from "next/image";

export function StudioLab({ src, alt }: { src: string; alt: string }) {
  const [grade, setGrade] = useState(0);
  const [grid, setGrid] = useState(false);
  return (
    <section className="studio-paper py-20 md:py-28">
      <div className="container-x grid gap-10 md:grid-cols-12 md:items-center">
        <div className="md:col-span-4">
          <h2 className="text-5xl md:text-6xl">Studio lab.</h2>
          <p className="mt-5 max-w-sm leading-relaxed">Beeld verandert door kleine keuzes. Experimenteer zelf met kleur en compositie in deze interactieve studie.</p>
          <label htmlFor="studio-grade" className="mt-8 block text-sm font-medium">Kleurinterpretatie</label>
          <input id="studio-grade" className="mt-3 w-full accent-[#b83b20]" type="range" min="0" max="100" value={grade} onChange={e => setGrade(Number(e.target.value))} />
          <div className="flex justify-between text-xs"><span>Origineel</span><span>Monochroom</span></div>
          <button type="button" aria-pressed={grid} onClick={() => setGrid(v => !v)} className="mt-6 border-b border-current pb-1 text-sm">{grid ? "Compositieraster verbergen" : "Compositieraster tonen"}</button>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#191916] md:col-span-8">
          <Image src={src} alt={alt} fill sizes="(min-width:768px) 65vw,100vw" className="object-cover" style={{filter: "grayscale(" + grade + "%)"}} />
          {grid && <div aria-hidden="true" className="studio-thirds absolute inset-0 pointer-events-none" />}
        </div>
      </div>
    </section>
  );
}
