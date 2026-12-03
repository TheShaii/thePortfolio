import Link from "next/link";
import { notFound } from "next/navigation";
import { cv } from "../_cv/data";
import { styles } from "../_cv/styles";

// The page title becomes the PDF's document title, which ATS and email previews show.
export const metadata = { title: { absolute: `${cv.name} - CV` } };

export function generateStaticParams() {
  return styles.map((s) => ({ style: s.id }));
}

// One CV design, full size; print or save as PDF from here.
export default async function CvStylePage({ params }: PageProps<"/previews/cv/[style]">) {
  const { style } = await params;
  const entry = styles.find((s) => s.id === style);
  if (!entry) notFound();
  const { Component } = entry;

  return (
    <div className="cv-desk">
      <p className="cv-no-print mx-auto mb-4 flex max-w-[210mm] justify-between text-sm text-[#e8e2d4]">
        <Link href="/previews/cv" className="hover:underline">
          ← All CV designs
        </Link>
        <span>{entry.label}</span>
      </p>
      <div className="cv-sheet">
        <Component />
      </div>
    </div>
  );
}
