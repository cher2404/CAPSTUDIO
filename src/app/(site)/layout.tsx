import { Space_Grotesk } from "next/font/google";
import "./studio.css";
import { getTexts } from "@/lib/content";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ConsentAnalytics } from "@/components/site/analytics";

const studioFont = Space_Grotesk({ subsets: ["latin"], variable: "--font-studio", display: "swap" });

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const t = await getTexts();
  return (
    <div className={`studio-shell ${studioFont.variable}`}>
      <SiteHeader availability={t["site.availability"]} />
      <main id="main">{children}</main>
      <SiteFooter availability={t["site.availability"]} />
      <ConsentAnalytics />
    </div>
  );
}
