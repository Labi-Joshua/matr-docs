import { CalCalendar } from "./CalCalendar";

// Calendar: single, double (shown at half size here), quick month + year select, and single again.
// February 2026 with the 8th selected, as in the design. Needs the .calpage__* layout styles (Calendar.css).
const FEB_2026 = new Date(2026, 1, 1);
const FEB_8 = new Date(2026, 1, 8);

export function CalExample() {
  return (
    <div className="calpage__grid">
      <div className="calpage__cell">
        <CalCalendar variant="single" defaultMonth={FEB_2026} defaultValue={FEB_8} aria-label="Single calendar" />
      </div>
      <div className="calpage__cell">
        <div className="calpage__scaled">
          <CalCalendar variant="double" defaultMonth={FEB_2026} defaultValue={FEB_8} aria-label="Double calendar" />
        </div>
      </div>
      <div className="calpage__cell">
        <CalCalendar variant="quick" defaultMonth={FEB_2026} defaultValue={FEB_8} aria-label="Quick select year and month" />
      </div>
      <div className="calpage__cell">
        <CalCalendar variant="single" defaultMonth={FEB_2026} defaultValue={FEB_8} aria-label="Calendar" />
      </div>
    </div>
  );
}
