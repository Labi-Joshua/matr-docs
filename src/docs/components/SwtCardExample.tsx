import { useState } from "react";
import { SwtSwitchCard } from "./SwtSwitchCard";

// Switch Card: the whole card is the switch. A toggled card gets an orange border.
export function SwtCardExample() {
  const [autoplay, setAutoplay] = useState(true);

  return (
    <>
      <SwtSwitchCard
        label="Label"
        subLabel="(Sublabel)"
        badge="New"
        description="Insert the cards description here."
        onChange={(on) => console.log("Card:", on)}
      />
      <SwtSwitchCard
        label="Label"
        subLabel="(Sublabel)"
        badge="New"
        description="Insert the cards description here."
        checked={autoplay}
        onChange={setAutoplay}
      />
    </>
  );
}
