import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AppLinks, TechList, appHref } from "@/components/apps/AppParts";
import GridBackground from "@/components/GridBackground";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { apps } from "@/content/apps";
import { appDetail } from "@/content/site";

export function generateStaticParams() {
  return apps.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({ params }: PageProps<"/apps/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const app = apps.find((a) => a.slug === slug);
  if (!app) return {};
  const title = `${app.name} · ${app.line}`;
  // Shared links show the app's own screenshot.
  const image = { url: app.image.src, width: app.image.width, height: app.image.height, alt: `${app.name} screenshot` };
  return { title, description: app.summary, openGraph: { title, description: app.summary, images: [image] }, twitter: { images: [image] } };
}

export default async function AppPage({ params }: PageProps<"/apps/[slug]">) {
  const { slug } = await params;
  const index = apps.findIndex((a) => a.slug === slug);
  if (index === -1) notFound();
  const app = apps[index];
  const next = apps[(index + 1) % apps.length];

  return (
    <>
      <SiteHeader />
      <main>
        <div className="relative isolate overflow-hidden">
          <GridBackground />
          <div className="mx-auto max-w-7xl px-6 pt-6 pb-16">
            <Link href="/#apps" className="text-sm text-muted hover:text-foreground">
              ← {appDetail.back}
            </Link>
            <p className="mt-12 font-mono text-xs text-muted">
              0{index + 1} / 0{apps.length} · {app.kind}
            </p>
            <h1 className="mt-3 font-display text-[clamp(3.5rem,9vw,8rem)] leading-[0.9] font-extrabold tracking-[-0.035em]">{app.name}</h1>
            <p className="mt-4 text-2xl text-accent">{app.line}</p>
            <div className="mt-8">
              <AppLinks app={app} showDetails={false} />
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6">
          <div className="overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)]">
            <Image src={app.image} alt={`${app.name} screen`} priority quality={90} sizes="(min-width: 1280px) 1232px, 100vw" className="h-auto w-full" />
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.035em]">{appDetail.whatItDoes}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{app.summary}</p>
          </div>
          <div className="md:col-span-5">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.035em]">{appDetail.builtWith}</h2>
            <div className="mt-4">
              <TechList tech={app.tech} />
            </div>
          </div>
        </div>

        <Link href={appHref(next)} className="group block border-t border-line">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-16">
            <span>
              <span className="block font-mono text-xs text-muted">{appDetail.nextApp}</span>
              <span className="mt-2 block font-display text-5xl font-extrabold tracking-[-0.035em] transition-colors group-hover:text-accent sm:text-6xl">{next.name}</span>
            </span>
            <span aria-hidden className="text-4xl transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </div>
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
