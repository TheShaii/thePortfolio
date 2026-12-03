import Link from "next/link";
import { navLinks, person } from "@/content/site";

export default function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
      <Link href="/" className="font-display text-xl font-extrabold tracking-[-0.035em]">
        {person.name}
      </Link>
      <nav aria-label="Main" className="hidden gap-8 text-sm text-muted md:flex">
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} className="transition-colors hover:text-foreground">
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
