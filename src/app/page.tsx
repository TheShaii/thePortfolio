import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import ZoomHero from "@/components/home/ZoomHero";

export default function Home() {
  return (
    <>
      <div className="relative isolate overflow-hidden">
        <SiteHeader />
        <main>
          <ZoomHero />
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
