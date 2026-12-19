import { FrmForm, FrmScaled } from './FrmForms'
import { formDefs } from './frmForms.data'

// The Figma previews show the desktop modal at ~54% and the mobile screen at ~67%.
export function FrmContactSupportExample() {
  return (
    <>
      <FrmScaled scale={0.536}>
        <FrmForm def={formDefs.contactSupport} device="desktop" />
      </FrmScaled>
      <FrmScaled scale={0.672}>
        <FrmForm def={formDefs.contactSupport} device="mobile" />
      </FrmScaled>
    </>
  )
}
