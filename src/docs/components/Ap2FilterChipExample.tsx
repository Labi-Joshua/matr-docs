import { useState } from "react";
import { Ap2FilterChip } from "./Ap2FilterChip";

// Filter Chip: a toggle pill. The active chip is filled; the others are outlined. Pass `count` to show a number.
export function Ap2FilterChipExample() {
  const [filter, setFilter] = useState("All");

  return (
    <>
      {["All", "Unread", "Submissions"].map((label) => (
        <Ap2FilterChip key={label} active={filter === label} onClick={() => setFilter(label)}>
          {label}
        </Ap2FilterChip>
      ))}
    </>
  );
}
