import { SldSlider } from "./SldSlider";

// Slider: a single value (10) and a range (25 to 50). `onChange` receives a number, or [low, high] for a range.
// Use the arrow keys, PageUp/PageDown, Home and End once a handle is focused.
export function SldExample() {
  return (
    <>
      <SldSlider label="Label" defaultValue={10} onChange={(value) => console.log("Value:", value)} />
      <SldSlider label="Label" range defaultValue={[25, 50]} onChange={(range) => console.log("Range:", range)} />
    </>
  );
}
