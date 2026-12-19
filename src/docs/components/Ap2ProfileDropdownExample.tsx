import { Ap2ProfileDropdown } from "./Ap2ProfileDropdown";

// Profile Dropdown: the desktop popover next to the compact mobile version. The Theme control is a radio group;
// pass `onThemeChange` to react to a choice. `platform="panel"` renders the flat panel used in the phone drawer.
export function Ap2ProfileDropdownExample() {
  return (
    <>
      <Ap2ProfileDropdown name="Ada Lovelace" email="ada@example.com" platform="desktop" />
      <Ap2ProfileDropdown name="Ada Lovelace" email="ada@example.com" platform="mobile" onThemeChange={(theme) => console.log("Theme:", theme)} />
    </>
  );
}
