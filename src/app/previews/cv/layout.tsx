import "./cv.css";

export const metadata = { title: "CV · previews", robots: { index: false, follow: false } };

// Milestone 6 CV design previews; delete the unchosen ones once the choice is recorded in docs/DESIGN.md.
export default function CvLayout({ children }: LayoutProps<"/previews/cv">) {
  return children;
}
