import type { ButtonHTMLAttributes, ReactNode } from "react";
import { BellIcon } from "./Ap2Icons";
import "./Ap2IconButton.css";

export interface Ap2IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** The icon to show. Defaults to a bell. */
  icon?: ReactNode;
  /** Square size in px. */
  size?: 36 | 40;
  /** Shows the primary unread dot in the corner. */
  unread?: boolean;
  /** Accessible name (an icon-only button needs one). */
  label: string;
}

/** Square top-bar icon button (notifications, menu). Unread shows the primary unread dot. */
export function Ap2IconButton({ icon, size = 36, unread = false, label, className = "", ...rest }: Ap2IconButtonProps) {
  return (
    <button
      type="button"
      className={`ap2-icon-button ap2-icon-button--${size} ${className}`}
      aria-label={unread ? `${label} (unread)` : label}
      {...rest}
    >
      {icon ?? <BellIcon size={20} />}
      {unread && <span className="ap2-icon-button__dot" aria-hidden="true" />}
    </button>
  );
}
