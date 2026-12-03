import GridBackground from "@/components/GridBackground";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import About from "@/components/home/About";
import LiveApps from "@/components/home/LiveApps";
import SkillsBand from "@/components/home/SkillsBand";
import Timeline from "@/components/home/Timeline";
import ZoomHero from "@/components/home/ZoomHero";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <ZoomHero />
        <Timeline />
        {/* One graph-paper ground fades in at About and runs behind the sections below it. */}
        <div className="relative isolate">
          <GridBackground fade="in" />
          <About />
          <SkillsBand />
          <LiveApps />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
