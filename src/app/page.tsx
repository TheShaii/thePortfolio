import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import LiveApps from "@/components/home/LiveApps";
import ZoomHero from "@/components/home/ZoomHero";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <ZoomHero />
        <LiveApps />
      </main>
      <SiteFooter />
    </>
  );
}
