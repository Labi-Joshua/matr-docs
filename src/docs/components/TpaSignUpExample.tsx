import art from "../../assets/docs/templates/sign-up/art.webp";
import { TpaDialogLayout, TpaImageLayout } from "./TpaLayouts";
import { TpaSignUpForm } from "./TpaForms";
import { TpaScreen } from "./TpaScreen";

// Sign Up layouts at desktop size (1920×1024, scaled to fit): the dialog layout, then the image layout with a framed
// illustration. Each screen is live: required fields, email and password checks, show/hide password.
export function TpaSignUpExample() {
  return (
    <>
      <TpaScreen label="Sign Up, dialog layout, desktop" width={640}>
        <TpaDialogLayout>
          <TpaSignUpForm />
        </TpaDialogLayout>
      </TpaScreen>
      <TpaScreen label="Sign Up, image layout, desktop" width={640}>
        <TpaImageLayout art={art} inset>
          <TpaSignUpForm title="Sign up" submitLabel="Create account" terms />
        </TpaImageLayout>
      </TpaScreen>
    </>
  );
}
