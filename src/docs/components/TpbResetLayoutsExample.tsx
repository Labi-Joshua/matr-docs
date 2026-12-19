import { ResetAlertSimple, ResetFullPageImage } from './TpbResetScreens'

// Reset Email Sent: "Full page w/Image" and "Alert Simple". Both are drawn at 1920×1024 and scaled to the container.
export function TpbResetLayoutsExample() {
  return (
    <>
      <ResetFullPageImage maxWidth={640} />
      <ResetAlertSimple maxWidth={640} />
    </>
  )
}
