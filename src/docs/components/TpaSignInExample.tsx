import art from "../../assets/docs/templates/sign-in/art.webp";
import { TpaDialogLayout, TpaImageLayout } from "./TpaLayouts";
import { TpaSignInForm } from "./TpaForms";
import { TpaScreen } from "./TpaScreen";

// Sign In layouts at desktop size (1920×1024, scaled to fit): the dialog layout, then the image layout.
// Each screen is live: validation, show/hide password and the remember-me checkbox all work.
export function TpaSignInExample() {
  return (
    <>
      <TpaScreen label="Sign In, dialog layout, desktop" width={640}>
        <TpaDialogLayout>
          <TpaSignInForm />
        </TpaDialogLayout>
      </TpaScreen>
      <TpaScreen label="Sign In, image layout, desktop" width={640}>
        <TpaImageLayout art={art}>
          <TpaSignInForm />
        </TpaImageLayout>
      </TpaScreen>
    </>
  );
}
