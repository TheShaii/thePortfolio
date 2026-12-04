import Link from "next/link";
import GridBackground from "@/components/GridBackground";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { notFoundPage } from "@/content/site";

// Any address that doesn't exist, including an unknown /apps/<name>.
export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="relative isolate flex flex-1 items-center overflow-hidden">
        <GridBackground />
        <div className="mx-auto w-full max-w-7xl px-6 py-32">
          <p className="font-mono text-sm text-accent">{notFoundPage.code}</p>
          <h1 className="mt-4 font-display text-5xl font-extrabold tracking-[-0.035em] sm:text-7xl">{notFoundPage.heading}</h1>
          <p className="mt-6 max-w-md text-lg text-muted">{notFoundPage.body}</p>
          <Link href="/" className="press mt-10 inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-on-accent hover:bg-foreground">
            {notFoundPage.home}
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
