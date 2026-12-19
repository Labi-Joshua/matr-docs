import { Ap2NotificationsPanel } from "./Ap2NotificationsPanel";

// Notifications Panel: popover on desktop, full-screen sheet (with a back button) on mobile web.
// The chips filter the list, clicking an item marks it read, and "Mark all as read" clears every dot.
export function Ap2NotificationsPanelExample() {
  return (
    <>
      <Ap2NotificationsPanel platform="desktop" />
      <Ap2NotificationsPanel platform="mobile" />
    </>
  );
}
