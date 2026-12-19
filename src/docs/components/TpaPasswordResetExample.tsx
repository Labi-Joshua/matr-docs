import art from "../../assets/docs/templates/password-reset/art.webp";
import { TpaImageLayout, TpaSimpleLayout } from "./TpaLayouts";
import { TpaResetForm } from "./TpaForms";
import { TpaScreen } from "./TpaScreen";

// Password Reset layouts at desktop size (1920×1024, scaled to fit): centred with a graphic, then the image layout.
// Both ask for the email address and check it before "sending".
export function TpaPasswordResetExample() {
  return (
    <>
      <TpaScreen label="Password Reset, graphics layout, desktop" width={640}>
        <TpaSimpleLayout>
          <TpaResetForm variant="graphics" />
        </TpaSimpleLayout>
      </TpaScreen>
      <TpaScreen label="Password Reset, image layout, desktop" width={640}>
        <TpaImageLayout art={art}>
          <TpaResetForm variant="link" />
        </TpaImageLayout>
      </TpaScreen>
    </>
  );
}
