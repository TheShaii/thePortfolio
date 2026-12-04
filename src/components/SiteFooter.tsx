import { person, socials } from "@/content/site";
import ContactDialog from "./ContactDialog";
import SocialIcon from "./SocialIcon";

export default function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <ContactDialog />
          <p className="mt-3">
            <a href={`mailto:${person.email}`} className="text-muted transition-colors hover:text-foreground">
              {person.email}
            </a>
          </p>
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
