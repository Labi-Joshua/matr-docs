import { FrmFooter } from './FrmParts'

export function FrmFooterExample() {
  return (
    <>
      <FrmFooter layout="right" secondaryButton />
      <FrmFooter layout="split" secondaryButton helperText="Fields marked * are required" />
    </>
  )
}
