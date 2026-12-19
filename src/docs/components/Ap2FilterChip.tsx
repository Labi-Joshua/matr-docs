import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./Ap2FilterChip.css";

export interface Ap2FilterChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** The chip label. */
  children: ReactNode;
  /** Active (filled) or Default (outlined). */
  active?: boolean;
  /** Optional count shown after the label, e.g. Unread 2. */
  count?: number;
  /** Smaller chip used inside the notifications panel. */
  compact?: boolean;
}

/** Pill filter for notification tabs (All, Unread, Submissions). Behaves as a toggle button. */
export function Ap2FilterChip({ children, active = false, count, compact = false, className = "", ...rest }: Ap2FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`ap2-chip${active ? " is-active" : ""}${compact ? " ap2-chip--compact" : ""} ${className}`}
      {...rest}
    >
      <span>{children}</span>
      {count !== undefined && <span className="ap2-chip__count">{count}</span>}
    </button>
  );
}
