import { LpaPathCover } from "./LpaPathCover";
import { lpaTopics } from "./lpaTopics";

// Every topic at a smaller size: the shapes scale with the container.
export function LpaPathCoverTopicsExample() {
  return (
    <>
      {lpaTopics.map((topic) => (
        <LpaPathCover key={topic} topic={topic} width={152} height={86} />
      ))}
    </>
  );
}
