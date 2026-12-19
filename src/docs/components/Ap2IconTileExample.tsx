import { Ap2IconTile } from "./Ap2IconTile";

// Icon Tile: sizes 36, 40, 48, 56 and 64. The radius and icon scale with the size; `tone` picks the accent colour.
export function Ap2IconTileExample() {
  return (
    <>
      <Ap2IconTile size={36} />
      <Ap2IconTile size={40} />
      <Ap2IconTile size={48} />
      <Ap2IconTile size={56} />
      <Ap2IconTile size={64} />
      <Ap2IconTile size={48} tone="success" />
      <Ap2IconTile size={48} tone="warning" />
      <Ap2IconTile size={48} tone="neutral" />
    </>
  );
}
