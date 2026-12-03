import type { ComponentType } from "react";
import CvClassic from "./CvClassic";

export const styles: { id: string; label: string; note: string; Component: ComponentType }[] = [
  { id: "a", label: "A · Classic", note: "One column, plain type, dark-gold section labels. Safest for applicant-tracking systems.", Component: CvClassic },
];
