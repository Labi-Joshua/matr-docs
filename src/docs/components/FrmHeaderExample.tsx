import { FrmHeader } from './FrmParts'

export function FrmHeaderExample() {
  return (
    <>
      <FrmHeader
        align="left"
        title="Form title"
        description="A short line that explains what this form is for."
        icon="star"
        showIcon
        showDivider
      />
      <FrmHeader
        align="center"
        title="Form title"
        description="A short line that explains what this form is for."
        icon="star"
        showIcon
        showDivider
      />
    </>
  )
}
