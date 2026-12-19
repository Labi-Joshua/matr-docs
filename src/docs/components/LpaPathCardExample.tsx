import { useState } from "react";
import { LpaPathCard } from "./LpaPathCard";

// Path Card: the default card and an in-progress card (shows the progress badge and bar).
// Status: "default" | "in-progress" | "completed". Level: "Beginner" | "Intermediate" | "Advanced".
export function LpaPathCardExample() {
  const [starred, setStarred] = useState(false);

  return (
    <>
      <LpaPathCard
        topic="UI/UX"
        level="Beginner"
        status="default"
        lessons="12 lessons"
        hours="8 hrs"
        description="Go from layout basics to a tested prototype using free videos and articles."
        starred={starred}
        onStarredChange={setStarred}
      >
        UI/UX Design Foundations
      </LpaPathCard>
      <LpaPathCard
        topic="UI/UX"
        level="Beginner"
        status="in-progress"
        progress={25}
        progressLabel="Lesson 3 of 12 · 25%"
        lessons="12 lessons"
        hours="8 hrs"
        description="Go from layout basics to a tested prototype using free videos and articles."
      >
        UI/UX Design Foundations
      </LpaPathCard>
    </>
  );
}
