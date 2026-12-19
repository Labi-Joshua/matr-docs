import { DtpPicker } from "./DtpPicker";

// Date Picker: pick from the calendar, or type mm / dd / yyyy.
// Range variants ("range", "manual-range") report { start, end } through `onRangeChange`.
export function DtpExample() {
  return (
    <>
      <DtpPicker label="Date Picker" variant="default" onChange={(date) => console.log("Date:", date)} />
      <DtpPicker label="Date Picker" variant="manual" onChange={(date) => console.log("Typed date:", date)} />
    </>
  );
}
