import { Ap2NoPathsCard } from "./Ap2NoPathsCard";

// No Paths Card: the empty state in "Your paths". Override `title`, `body`, `link` or `href` to customise it.
export function Ap2NoPathsCardExample() {
  return (
    <Ap2NoPathsCard
      title="No paths yet"
      body="Start a path, or star one to save it for later. It’ll show up here."
      link="Browse paths →"
      href="/docs/patterns/learning-paths"
    />
  );
}
