import { OtpBoxes } from "./OtpBoxes";

// OTP Code Boxed: an empty field, and one with two digits typed and the next box in its focused style.
// `onComplete` fires once every box is filled (typing, pasting or an SMS autofill).
export function OtpBoxedExample() {
  return (
    <>
      <OtpBoxes
        labelText="Verification Code"
        onComplete={(code) => console.log("Verification code:", code)}
      />
      <OtpBoxes
        labelText="Verification Code"
        defaultValue="42"
        showActive
        onComplete={(code) => console.log("Verification code:", code)}
      />
    </>
  );
}
