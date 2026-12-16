import {SiteMotion} from "@/components/site/motion";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { ConsentAnalytics } from "@/components/site/analytics";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <SiteMotion />
      <main id="main">{children}</main>
      <SiteFooter />
      <ConsentAnalytics />
    </>
  );
}
