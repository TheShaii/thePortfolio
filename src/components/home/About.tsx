import { about } from "@/content/site";

export default function About() {
  const { heading, paragraphs } = about;
  return (
    <section id="about" className="mx-auto grid max-w-7xl scroll-mt-6 gap-12 px-6 py-32 lg:grid-cols-[1.1fr_1fr]">
      <h2 className="font-display text-5xl leading-[1.02] font-extrabold tracking-[-0.035em] sm:text-6xl">
        {heading.before}
        <em className="text-accent">{heading.accent}</em>
        {heading.after}
      </h2>
      <div className="grid gap-6 text-lg leading-relaxed text-muted">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </section>
  );
}
