import { LpaLessonRow } from "./LpaLessonRow";

// Lesson Row: a default row and the current row (the next lesson to take).
// State: "default" | "current" | "done". Type: "video" | "article".
export function LpaLessonRowExample() {
  return (
    <>
      <LpaLessonRow number={1} title="What makes a layout feel right" meta="Video · 14 min · YouTube" type="video" state="default" />
      <LpaLessonRow number={1} title="What makes a layout feel right" meta="Video · 14 min · YouTube" type="video" state="current" />
    </>
  );
}
