import { TpaDevices, TpaSimpleLayout } from '../../components/TpaLayouts'
import { TpaSignInForm } from '../../components/TpaForms'
import { TpaSignInExample } from '../../components/TpaSignInExample'
import exampleSource from '../../components/TpaSignInExample.tsx?raw'
import { TpaTemplatePage } from '../../components/TpaTemplatePage'
import { DOCS } from '../../paths'

/** Templates > Sign In (Figma frame for Sign In, Templates page 29:2269). Section ids are in signIn.toc.ts. */
export default function SignInPage() {
  return (
    <TpaTemplatePage
      path={DOCS.signIn}
      title="Sign In"
      lede="A secure login form that allows users to authenticate and access their accounts."
      chips={["33 screens","Desktop, tablet & mobile","Light & dark"]}
      layoutsIntro="Dialog, image, magic link, QR code and simple layouts, each for desktop, tablet and mobile."
      layouts={<TpaSignInExample />}
      layoutsCode={exampleSource}
      layoutsFile="TpaSignInExample.tsx"
      responsive={
        <TpaDevices
          name="Sign In"
          render={() => (
            <TpaSimpleLayout>
              <TpaSignInForm />
            </TpaSimpleLayout>
          )}
        />
      }
      properties={[
        { name: 'Variant', values: 'Dialog, Image Full Screen, Image Boxed, Magic Link, QR Code, Simple, Simple Boxed, Simpl…', defaultValue: 'Simple' },
        { name: 'Device', values: 'Desktop 💻, Tablet 📲, Mobile 📱', defaultValue: 'Desktop 💻' },
      ]}
      sourceFiles={[
          { name: 'TpaSignInExample.tsx', path: 'docs/components/TpaSignInExample.tsx' },
          { name: 'TpaScreen.tsx', path: 'docs/components/TpaScreen.tsx' },
          { name: 'TpaScreen.css', path: 'docs/components/TpaScreen.css' },
          { name: 'TpaLayouts.tsx', path: 'docs/components/TpaLayouts.tsx' },
          { name: 'TpaLayouts.css', path: 'docs/components/TpaLayouts.css' },
          { name: 'TpaForms.tsx', path: 'docs/components/TpaForms.tsx' },
        ]}
    />
  )
}
