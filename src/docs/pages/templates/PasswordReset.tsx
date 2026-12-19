import { TpaDevices, TpaSimpleLayout } from '../../components/TpaLayouts'
import { TpaResetForm } from '../../components/TpaForms'
import { TpaPasswordResetExample } from '../../components/TpaPasswordResetExample'
import exampleSource from '../../components/TpaPasswordResetExample.tsx?raw'
import { TpaTemplatePage } from '../../components/TpaTemplatePage'
import { DOCS } from '../../paths'

/** Templates > Password Reset (Figma frame for Password Reset, Templates page 29:2269). Section ids are in passwordReset.toc.ts. */
export default function PasswordResetPage() {
  return (
    <TpaTemplatePage
      path={DOCS.passwordReset}
      title="Password Reset"
      lede="A secure form that allows users to set a new password and regain access to their account."
      chips={["15 screens","Desktop, tablet & mobile","Light & dark"]}
      layoutsIntro="Graphics, image and simple layouts for requesting a reset."
      layouts={<TpaPasswordResetExample />}
      layoutsCode={exampleSource}
      layoutsFile="TpaPasswordResetExample.tsx"
      responsive={
        <TpaDevices
          name="Password Reset"
          render={() => (
            <TpaSimpleLayout>
              <TpaResetForm variant="link" />
            </TpaSimpleLayout>
          )}
        />
      }
      properties={[
        { name: 'Variant', values: 'Graphics Center Aligned, Image Full Screen, Simple, Simple Boxed, Simple Elevated', defaultValue: 'Simple' },
        { name: 'Device', values: 'Desktop 💻, Tablet 📲, Mobile 📱', defaultValue: 'Desktop 💻' },
      ]}
      sourceFiles={[
          { name: 'TpaPasswordResetExample.tsx', path: 'docs/components/TpaPasswordResetExample.tsx' },
          { name: 'TpaScreen.tsx', path: 'docs/components/TpaScreen.tsx' },
          { name: 'TpaScreen.css', path: 'docs/components/TpaScreen.css' },
          { name: 'TpaLayouts.tsx', path: 'docs/components/TpaLayouts.tsx' },
          { name: 'TpaLayouts.css', path: 'docs/components/TpaLayouts.css' },
          { name: 'TpaForms.tsx', path: 'docs/components/TpaForms.tsx' },
        ]}
    />
  )
}
