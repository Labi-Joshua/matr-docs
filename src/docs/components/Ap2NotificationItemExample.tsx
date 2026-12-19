import { CircleCheckIcon } from "./Ap2Icons";
import { Ap2NotificationItem } from "./Ap2NotificationItem";

// Notification Item: `tone` colours the icon disc (primary, success, warning, neutral); `unread` adds the fill and dot.
export function Ap2NotificationItemExample() {
  return (
    <>
      <Ap2NotificationItem
        title="Your resource was approved"
        body="“Figma auto layout guide” is now in the library. Thanks for sharing."
        time="2h ago"
        tone="primary"
        unread
      />
      <Ap2NotificationItem
        title="Your resource was approved"
        body="“Figma auto layout guide” is now in the library. Thanks for sharing."
        time="2h ago"
        tone="success"
        icon={<CircleCheckIcon size={18} />}
        unread
      />
    </>
  );
}
