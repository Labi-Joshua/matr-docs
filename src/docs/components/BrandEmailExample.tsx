import { BrandEmailPreview } from './BrandEmailPreview'
import { confirmEmail, resetEmail } from './brandPreviewData'

/** Two transactional emails: confirm email and reset password. Both follow the active light or dark theme. */
export function BrandEmailExample() {
  return (
    <>
      <BrandEmailPreview email={confirmEmail} />
      <BrandEmailPreview email={resetEmail} />
    </>
  )
}
