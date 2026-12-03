import type { Metadata } from "next";
import "./mockup.css";

export const metadata: Metadata = {
  title: "Design mock-up",
  robots: { index: false },
};

export default function MockupLayout({ children }: LayoutProps<"/previews/q">) {
  return children;
}
