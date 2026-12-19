import { LpaResumeCard } from "./LpaResumeCard";

// Resume Card: the desktop layout (cover left, copy and buttons right) and the stacked mobile layout.
export function LpaResumeCardExample() {
  return (
    <>
      <LpaResumeCard
        layout="desktop"
        title="Product Design Essentials"
        next="Next: Lesson 5 · Mapping user flows · Video · 15 min"
        progress="4 of 10 lessons done · 40% · Last active 3 days ago"
        percent={40}
        continueLabel="Continue lesson 5"
        onContinue={() => console.log("Continue lesson 5")}
        onViewPath={() => console.log("View path")}
      />
      <LpaResumeCard
        layout="mobile"
        title="Product Design Essentials"
        next="Next: Lesson 5 · Mapping user flows · Video · 15 min"
        progress="4 of 10 lessons done · 40% · Last active 3 days ago"
        percent={40}
        continueLabel="Continue lesson 5"
      />
    </>
  );
}
