import Combined from "./_parts/Combined";
import GridBackground from "./_parts/GridBackground";
import { goldSans } from "./_parts/goldSans";
import { graphPaper } from "./_parts/graphPaper";
import ZoomHero from "./_parts/ZoomHero";

export const metadata = { title: "Mock-up · Zoom into the terminal" };

// The chosen design (milestone 2), kept as a working reference for the real build. See docs/DESIGN.md.
export default function Mockup() {
  return (
    <Combined
      theme={goldSans}
      hero={<ZoomHero display={goldSans.display} backdrop={<GridBackground pattern={graphPaper} />} />}
      lowerBackdrop={<GridBackground pattern={graphPaper} fade="in" />}
    />
  );
}
