import { LpaPathCover } from "./LpaPathCover";

// Path Cover: generated cover art, one per topic. It fills its container, so size it with `width` and `height`.
// Topic: "UI/UX" | "Brand" | "Product" | "SEO" | "Social media" | "Design systems" | "Dev handoff".
export function LpaPathCoverExample() {
  return (
    <>
      <LpaPathCover topic="UI/UX" width={320} height={180} />
      <LpaPathCover topic="Brand" width={320} height={180} />
    </>
  );
}
