"use client";

import { useActionState, useRef } from "react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { contactForm, footer, person } from "@/content/site";
import { HONEYPOT_FIELD, LIMITS } from "@/lib/contact";

const input =
  "min-h-12 w-full rounded-xl border border-line bg-background px-4 text-foreground placeholder:text-muted/70 focus:border-accent focus:outline-none";

const initialState: ContactState = { status: "idle" };

// The footer heading opens a pop-up form that emails the owner. Without JavaScript it stays a mailto link.
export default function ContactDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [state, formAction, pending] = useActionState(sendContact, initialState);

  const open = (event: React.MouseEvent) => {
    event.preventDefault();
    dialogRef.current?.showModal();
    dialogRef.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus();
  };
  const close = () => dialogRef.current?.close();
  const words = footer.cta.split(" ");
  const ctaEnd = words.pop();
  const ctaStart = words.join(" ");

  return (
    <>
      {/* The cue: a gold hand tapping at the heading, and a "Send me a message" label that appears on hover or focus (always shown on touch screens). */}
      <a href={`mailto:${person.email}`} onClick={open} aria-haspopup="dialog" className="group block focus-visible:outline-none">
        <span className="mb-3 flex items-center gap-2 font-mono text-sm text-accent underline-offset-4 group-hover:underline group-focus-visible:underline transition-[opacity,translate] duration-300 [@media(hover:hover)]:translate-y-1 [@media(hover:hover)]:opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          {footer.ctaHint}
        </span>
        <span className="block font-display text-4xl font-extrabold tracking-[-0.035em] transition-colors group-hover:text-accent group-focus-visible:text-accent sm:text-6xl">
          {ctaStart}{" "}
          {/* The last word keeps the hand with it; the hand is absolutely placed so it never makes the line taller. */}
          <span className="relative whitespace-nowrap pr-[1.05em]">
            {ctaEnd}
            {/* A printer's manicule (pointing hand with a cuff), tilted to tap at the full stop; a ring ripples from the fingertip on each tap. */}
            <svg
              aria-hidden
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="absolute -right-[0.05em] top-[0.42em] size-[1.1em] text-accent"
            >
              <circle className="tap-ring" cx={9} cy={8} r={4.5} strokeWidth={1.3} />
              <g className="tap-hand" strokeWidth={2.2} transform="translate(-1.5 -4.5) rotate(28 9.5 13.5) scale(0.82)">
                <path d="M23 11.5H11.5a2 2 0 0 0 0 4H22" />
                <path d="M23 11.5c0-2 1.3-3.5 3.3-3.5h3.2c2.2 0 4 1.8 4 4v7.5c0 3.3-2.7 6-6 6H25c-1.7 0-3-1.3-3-3v-7.5" />
                <path d="M22 19h3.5M22 22.5h3" />
                <path d="M33.5 9.5h4v14h-4" />
              </g>
            </svg>
          </span>
        </span>
      </a>
      <dialog
        ref={dialogRef}
        aria-labelledby="contact-title"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-auto w-[calc(100%-3rem)] max-w-xl rounded-2xl border border-line bg-panel p-0 text-foreground backdrop:bg-background/70 backdrop:backdrop-blur-sm"
      >
        <div className="p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <h2 id="contact-title" className="font-display text-3xl font-extrabold tracking-[-0.035em]">
              {contactForm.title}
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label={contactForm.close}
              className="press inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-foreground hover:text-foreground"
            >
              <span aria-hidden>✕</span>
            </button>
          </div>
          {/* A new key after a failed send remounts the form, so the returned values become its defaults. */}
          <form key={JSON.stringify(state)} action={formAction} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm text-muted">
                {contactForm.name}
                <input name="name" defaultValue={state.values?.name} required maxLength={LIMITS.name} autoComplete="name" placeholder={contactForm.namePlaceholder} className={input} />
              </label>
              <label className="grid gap-2 text-sm text-muted">
                {contactForm.email}
                <input name="email" type="email" defaultValue={state.values?.email} required maxLength={LIMITS.email} autoComplete="email" placeholder={contactForm.emailPlaceholder} className={input} />
              </label>
            </div>
            <label className="grid gap-2 text-sm text-muted">
              {contactForm.message}
              <textarea
                name="message"
                defaultValue={state.values?.message}
                required
                minLength={LIMITS.messageMin}
                maxLength={LIMITS.message}
                rows={5}
                placeholder={contactForm.messagePlaceholder}
                className={`${input} py-3`}
              />
            </label>
            {/* Honeypot: hidden from people and screen readers. */}
            <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={pending}
                className="press inline-flex min-h-12 items-center rounded-full bg-accent px-6 font-semibold text-on-accent hover:bg-foreground disabled:opacity-60"
              >
                {pending ? contactForm.sending : contactForm.send}
              </button>
              <p aria-live="polite" className="text-sm">
                {state.status === "sent" && <span className="text-accent">{contactForm.sent}</span>}
                {state.status === "invalid" && <span className="text-muted">{contactForm.invalid}</span>}
                {state.status === "tooMany" && <span className="text-muted">{contactForm.tooMany}</span>}
                {state.status === "failed" && (
                  <span className="text-muted">
                    {contactForm.failed}{" "}
                    <a href={`mailto:${person.email}`} className="text-foreground underline underline-offset-4">
                      {person.email}
                    </a>
                  </span>
                )}
              </p>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}
