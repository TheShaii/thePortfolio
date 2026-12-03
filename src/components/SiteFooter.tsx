import { footer, person } from "@/content/site";

export default function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-20 sm:flex-row sm:items-center sm:justify-between">
        <a href={`mailto:${person.email}`} className="font-display text-5xl font-extrabold tracking-[-0.035em] transition-colors hover:text-accent sm:text-6xl">
          {footer.cta}
        </a>
        <span className="text-muted">{person.email}</span>
      </div>
    </footer>
  );
}
