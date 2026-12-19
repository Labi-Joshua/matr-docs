import { useState } from "react";
import { LpaStarButton } from "./LpaStarButton";

// Star Button: unstarred and starred. Starring saves the path to Your paths.
export function LpaStarButtonExample() {
  const [saved, setSaved] = useState(true);

  return (
    <>
      <LpaStarButton label="Save UI/UX Design Foundations" />
      <LpaStarButton label="Save Brand Identity Basics" starred={saved} onStarredChange={setSaved} />
    </>
  );
}
