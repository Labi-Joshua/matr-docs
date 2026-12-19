import { NewPasswordImage, NewPasswordSimple } from './TpbNewPasswordScreens'

// New Password: "Simple" and "Image full screen". The image layout's form is live: type a password and the requirements tick.
export function TpbNewPasswordLayoutsExample() {
  return (
    <>
      <NewPasswordSimple maxWidth={640} />
      <NewPasswordImage maxWidth={640} />
    </>
  )
}
