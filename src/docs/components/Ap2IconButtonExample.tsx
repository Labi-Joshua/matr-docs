import { Ap2IconButton } from "./Ap2IconButton";

// Icon Button: 36 (default) and 40 px squares. `unread` shows the primary dot; `label` is the accessible name.
export function Ap2IconButtonExample() {
  return (
    <>
      <Ap2IconButton size={36} label="Notifications" />
      <Ap2IconButton size={40} label="Notifications" />
      <Ap2IconButton size={40} unread label="Notifications" />
    </>
  );
}
