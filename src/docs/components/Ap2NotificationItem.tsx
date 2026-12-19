import type { ReactNode } from "react";
import { RouteIcon } from "./Ap2Icons";
import type { Ap2Tone } from "./Ap2IconTile";
import "./Ap2NotificationItem.css";

export interface Ap2NotificationItemProps {
  title: string;
  body: string;
  /** Relative time, e.g. "2h ago". */
  time: string;
  /** The icon inside the disc. Defaults to a route icon. */
  icon?: ReactNode;
  /** Colours the icon disc. */
  tone?: Ap2Tone;
  /** Unread adds a fill and the primary dot. */
  unread?: boolean;
  /** Smaller type, used inside the notifications panel. */
  compact?: boolean;
  /** Makes the whole row a button (e.g. to mark it as read). */
  onClick?: () => void;
}

/** Single notification row. Tone colours the icon disc; Unread adds a fill and dot. */
export function Ap2NotificationItem({
  title,
  body,
  time,
  icon,
  tone = "primary",
  unread = true,
  compact = false,
  onClick,
}: Ap2NotificationItemProps) {
  const className = `ap2-ni${unread ? " is-unread" : ""}${compact ? " ap2-ni--compact" : ""}${onClick ? " is-clickable" : ""}`;
  const content = (
    <>
      <span className={`ap2-ni__disc ap2-ni__disc--${tone}`}>{icon ?? <RouteIcon size={compact ? 14 : 18} />}</span>
      <span className="ap2-ni__text">
        <span className="ap2-ni__title">{title}</span>
        <span className="ap2-ni__body">{body}</span>
        <span className="ap2-ni__time">{time}</span>
      </span>
      {unread && <span className="ap2-ni__dot" role="img" aria-label="Unread" />}
    </>
  );
  return onClick ? (
    <button type="button" className={className} onClick={onClick}>
      {content}
    </button>
  ) : (
    <div className={className}>{content}</div>
  );
}
