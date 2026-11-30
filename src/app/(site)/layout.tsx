import { StudioTransition } from "@/components/site/studio-transition";
import { Space_Grotesk } from "next/font/google";
import "./studio.css";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ConsentAnalytics } from "@/components/site/analytics";

const studioFont = Space_Grotesk({ subsets: ["latin"], variable: "--font-studio", display: "swap" });

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`studio-shell ${studioFont.variable}`}>
      <SiteHeader />
      <StudioTransition>{children}</StudioTransition>
      <SiteFooter />
      <ConsentAnalytics />
    </div>
  );
}
