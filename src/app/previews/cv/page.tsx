import Link from "next/link";
import { styles } from "./_cv/styles";

const SHEET_PX = 794; // A4 width at 96 dpi
const SCALE = 0.5;

// Side-by-side comparison of the CV designs; each opens full size for printing.
export default function CvPreviews() {
  return (
    <main className="cv-desk">
      <h1 className="mx-auto max-w-[1300px] text-sm text-[#e8e2d4]">Milestone 6 · new CV · pick a design (each is 2 A4 pages; open one to see it full size)</h1>
      <div className="mx-auto mt-6 flex max-w-[1300px] flex-wrap justify-center gap-8">
        {styles.map((s) => (
          <section key={s.id} style={{ width: SHEET_PX * SCALE }}>
            <Link href={`/previews/cv/${s.id}`} className="font-semibold text-[#f2ece0] hover:underline">
              {s.label} →
            </Link>
            <p className="mt-1 min-h-14 text-sm text-[#c9c1b1]">{s.note}</p>
            <div className="mt-3 overflow-hidden rounded bg-white" style={{ height: 1123 * 2 * SCALE + 40 }}>
              <iframe
                src={`/previews/cv/${s.id}`}
                title={`${s.label} CV`}
                tabIndex={-1}
                className="origin-top-left border-0"
                style={{ width: SHEET_PX + 64, height: 1123 * 2 + 80, transform: `scale(${SCALE})` }}
              />
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
