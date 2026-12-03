import Image from "next/image";
import { AppLinks, TechList } from "@/components/apps/AppParts";
import GridBackground from "@/components/GridBackground";
import { apps } from "@/content/apps";
import { liveApps } from "@/content/site";

// "Live now": one wide row per app, the screen and the story swapping sides.
export default function LiveApps() {
  return (
    <section id="apps" className="relative isolate scroll-mt-6">
      <GridBackground fade="in" />
      <div className="mx-auto max-w-7xl px-6 py-28">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
          <h2 className="font-display text-5xl font-extrabold tracking-[-0.035em] sm:text-6xl">{liveApps.heading}</h2>
          <p className="font-mono text-sm text-muted">{liveApps.note}</p>
        </div>
        <ul className="mt-16 grid gap-24">
          {apps.map((app, i) => (
            <li key={app.slug} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
              <div className={`group overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)] md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
                <Image
                  src={app.image}
                  alt={`${app.name} screen`}
                  sizes="(min-width: 1280px) 700px, (min-width: 768px) 56vw, 100vw"
                  quality={90}
                  className="h-auto w-full transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col gap-5 md:col-span-5">
                <p className="font-mono text-xs text-muted">
                  0{i + 1} / 0{apps.length} · {app.kind}
                </p>
                <h3 className="font-display text-5xl font-extrabold tracking-[-0.035em] sm:text-6xl">{app.name}</h3>
                <p className="text-xl text-accent">{app.line}</p>
                <p className="leading-relaxed text-muted">{app.summary}</p>
                <TechList tech={app.tech} />
                <div className="pt-2">
                  <AppLinks app={app} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
