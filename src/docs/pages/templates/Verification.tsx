import { TpaDevices, TpaSimpleLayout } from '../../components/TpaLayouts'
import { TpaVerificationForm } from '../../components/TpaForms'
import { TpaVerificationExample } from '../../components/TpaVerificationExample'
import exampleSource from '../../components/TpaVerificationExample.tsx?raw'
import { TpaTemplatePage } from '../../components/TpaTemplatePage'
import { DOCS } from '../../paths'

/** Templates > Verification (Figma frame for Verification, Templates page 29:2269). Section ids are in verification.toc.ts. */
export default function VerificationPage() {
  return (
    <TpaTemplatePage
      path={DOCS.verification}
      title="Verification"
      lede="A confirmation step that ensures the user’s email address is valid and active."
      chips={["15 screens","Desktop, tablet & mobile","Light & dark"]}
      layoutsIntro="Code and link verification screens. Matr Studio confirmation emails use links, not codes."
      layouts={<TpaVerificationExample />}
      layoutsCode={exampleSource}
      layoutsFile="TpaVerificationExample.tsx"
      responsive={
        <TpaDevices
          name="Verification"
          render={() => (
            <TpaSimpleLayout>
              <TpaVerificationForm variant="boxes" />
            </TpaSimpleLayout>
          )}
        />
      }
      properties={[
        { name: 'Variant', values: 'Code Elevated, Code Simple, Code w/Image Full Screen, Link Simple, Link w/Graphics', defaultValue: 'Code Simple' },
        { name: 'Device', values: 'Desktop 💻, Tablet 📲, Mobile 📱', defaultValue: 'Desktop 💻' },
      ]}
      sourceFiles={[
          { name: 'TpaVerificationExample.tsx', path: 'docs/components/TpaVerificationExample.tsx' },
          { name: 'TpaScreen.tsx', path: 'docs/components/TpaScreen.tsx' },
          { name: 'TpaScreen.css', path: 'docs/components/TpaScreen.css' },
          { name: 'TpaLayouts.tsx', path: 'docs/components/TpaLayouts.tsx' },
          { name: 'TpaLayouts.css', path: 'docs/components/TpaLayouts.css' },
          { name: 'TpaForms.tsx', path: 'docs/components/TpaForms.tsx' },
        ]}
    />
  )
}
