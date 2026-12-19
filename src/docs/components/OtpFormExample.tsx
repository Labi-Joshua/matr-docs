import { OtpFormField } from "./OtpFormField";

// OTP Form: one field that groups the code as "000 - 000".
// `onComplete` receives the six digits without separators.
export function OtpFormExample() {
  return (
    <OtpFormField
      label="Verification Code"
      onComplete={(code) => console.log("Verification code:", code)}
    />
  );
}
