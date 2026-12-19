import { LpaLessonOutline } from "./LpaLessonOutline";
import type { LpaOutlineLesson } from "./LpaLessonOutline";

const lessons: LpaOutlineLesson[] = [
  { title: "What product designers actually do", meta: "Video · 12 min", type: "video", state: "done" },
  { title: "Framing the problem", meta: "Article · 10 min read", type: "article", state: "done" },
  { title: "Talking to users", meta: "Video · 18 min", type: "video", state: "done" },
  { title: "Turning research into insights", meta: "Article · 8 min read", type: "article", state: "current" },
  { title: "Mapping user flows", meta: "Video · 15 min", type: "video", state: "default" },
  { title: "Sketching ideas fast", meta: "Video · 11 min", type: "video", state: "default" },
  { title: "Wireframes that answer questions", meta: "Article · 9 min read", type: "article", state: "default" },
  { title: "From wireframe to prototype", meta: "Video · 22 min", type: "video", state: "default" },
  { title: "Testing with five users", meta: "Article · 7 min read", type: "article", state: "default" },
  { title: "Shipping and measuring", meta: "Video · 16 min", type: "video", state: "default" },
];

// Lesson Outline: the expanded desktop list and the collapsed mobile bar. Tap the bar to expand it;
// turn on `collapseToggle` to let the expanded outline fold back.
export function LpaLessonOutlineExample() {
  const shared = {
    pathTitle: "Product Design Essentials",
    progress: "3 of 10 lessons done · 30%",
    percent: 30,
    lessons,
    nextLesson: "Next: Mapping user flows",
    position: "4/10",
  };

  return (
    <>
      <LpaLessonOutline {...shared} defaultState="expanded" />
      <LpaLessonOutline {...shared} defaultState="collapsed" />
    </>
  );
}
