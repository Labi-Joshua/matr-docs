import { PhoField } from "./PhoField";

// Phone Number: two fields, one that shows the flag and one that keeps the country code in the typed value.
// `onChange` receives the full international number, e.g. "+15551234567".
export function PhoExample() {
  return (
    <>
      <div style={{ width: "min(360px, 100%)" }}>
        <PhoField
          variant="default"
          label="Phone Number"
          onChange={(phone) => console.log("Phone number:", phone)}
        />
      </div>
      <div style={{ width: "min(360px, 100%)" }}>
        <PhoField
          variant="with-country-code"
          label="Phone Number"
          onChange={(phone) => console.log("Phone number:", phone)}
        />
      </div>
    </>
  );
}
