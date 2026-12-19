import { TpaDialogLayout } from "./TpaLayouts";
import { TpaVerificationForm } from "./TpaForms";
import { TpaScreen } from "./TpaScreen";

// Verification layouts at desktop size (1920×1024, scaled to fit): a code field on an elevated card, then six boxes
// with auto-advance, backspace and paste. Resend shows a short confirmation.
export function TpaVerificationExample() {
  return (
    <>
      <TpaScreen label="Verification, code field on an elevated card, desktop" width={640}>
        <TpaDialogLayout>
          <TpaVerificationForm variant="code" />
        </TpaDialogLayout>
      </TpaScreen>
      <TpaScreen label="Verification, six code boxes, desktop" width={640}>
        <TpaDialogLayout dim={false}>
          <TpaVerificationForm variant="boxes" />
        </TpaDialogLayout>
      </TpaScreen>
    </>
  );
}
