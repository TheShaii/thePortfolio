import { footer, person, socials } from "@/content/site";
import SocialIcon from "./SocialIcon";

export default function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-20 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <a href={`mailto:${person.email}`} className="font-display text-5xl font-extrabold tracking-[-0.035em] transition-colors hover:text-accent sm:text-6xl">
            {footer.cta}
          </a>
          <p className="mt-3 text-muted">{person.email}</p>
        </div>
        <ul className="flex gap-3">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="press inline-flex size-14 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <SocialIcon name={s.label} className="size-6" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
