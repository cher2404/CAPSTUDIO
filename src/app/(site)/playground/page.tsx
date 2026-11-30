import { TypeLab } from "@/components/site/type-lab";
import type { Metadata } from "next";
import { StudioLab } from "@/components/site/studio-lab";
import { getPortfolio } from "@/lib/content";

export const metadata: Metadata = { title: "Playground", description: "Vrij werk en experimenten met beeld, interactie en code." };

export default async function PlaygroundPage() {
  const work = (await getPortfolio()).find(p => !p.id.startsWith("demo-") && p.image_url);
  return (
    <>
      <section className="studio-paper pt-32 pb-20 md:pt-40">
        <div className="container-x">
          <h1 className="text-[clamp(3rem,10vw,9rem)] leading-none">Playground.</h1>
          <p className="mt-8 max-w-xl text-xl leading-relaxed">Een plek voor mijn nieuwsgierigheid. Hier probeer ik nieuwe technieken uit, maak ik kleine games en onderzoek ik hoe beeld en interactie elkaar versterken.</p>
        </div>
      </section>
      <section className="container-x py-20">
        <h2 className="text-4xl md:text-6xl">Interactieve experimenten</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <a href="/werk/rally/" className="border-t border-bone/30 py-8"><h3 className="text-3xl">Rally</h3><p className="mt-4 text-bone-dim">Een kleine browsergame. Speel het experiment.</p></a>
          <a href="/werk/tennisapp/" className="border-t border-bone/30 py-8"><h3 className="text-3xl">Tennisapp</h3><p className="mt-4 text-bone-dim">Een digitaal productexperiment rondom tennis.</p></a>
        </div>
      </section>
      <TypeLab />
      {work && <StudioLab src={work.image_url} alt={work.alt ?? work.title ?? "Portfoliofoto"} />}
    </>
  );
}
