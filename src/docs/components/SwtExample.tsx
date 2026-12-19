import { useState } from "react";
import { SwtSwitch } from "./SwtSwitch";

// Switch: an off and an on switch. `onChange` receives the new checked state.
// Use `checked` + `onChange` to control it, or `defaultChecked` to leave it uncontrolled.
export function SwtExample() {
  const [notifications, setNotifications] = useState(false);

  return (
    <>
      <SwtSwitch label="Label" checked={notifications} onChange={setNotifications} />
      <SwtSwitch label="Label" defaultChecked onChange={(on) => console.log("Switch:", on)} />
    </>
  );
}
