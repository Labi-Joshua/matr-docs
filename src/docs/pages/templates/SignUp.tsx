import { TpaDevices, TpaSimpleLayout } from '../../components/TpaLayouts'
import { TpaSignUpForm } from '../../components/TpaForms'
import { TpaSignUpExample } from '../../components/TpaSignUpExample'
import exampleSource from '../../components/TpaSignUpExample.tsx?raw'
import { TpaTemplatePage } from '../../components/TpaTemplatePage'
import { DOCS } from '../../paths'

/** Templates > Sign Up (Figma frame for Sign Up, Templates page 29:2269). Section ids are in signUp.toc.ts. */
export default function SignUpPage() {
  return (
    <TpaTemplatePage
      path={DOCS.signUp}
      title="Sign Up"
      lede="A registration form that allows users to create a new account and get started."
      chips={["30 screens","Desktop, tablet & mobile","Light & dark"]}
      layoutsIntro="Dialog, illustration, image, magic link and simple layouts, each for desktop, tablet and mobile."
      layouts={<TpaSignUpExample />}
      layoutsCode={exampleSource}
      layoutsFile="TpaSignUpExample.tsx"
      responsive={
        <TpaDevices
          name="Sign Up"
          render={() => (
            <TpaSimpleLayout>
              <TpaSignUpForm />
            </TpaSimpleLayout>
          )}
        />
      }
      properties={[
        { name: 'Variant', values: 'Dialog, Illustration, Image Full Screen, Image Boxed, Magic link, Simple, Simple Boxed, …', defaultValue: 'Simple' },
        { name: 'Device', values: 'Desktop 💻, Tablet 📲, Mobile 📱', defaultValue: 'Desktop 💻' },
      ]}
      sourceFiles={[
          { name: 'TpaSignUpExample.tsx', path: 'docs/components/TpaSignUpExample.tsx' },
          { name: 'TpaScreen.tsx', path: 'docs/components/TpaScreen.tsx' },
          { name: 'TpaScreen.css', path: 'docs/components/TpaScreen.css' },
          { name: 'TpaLayouts.tsx', path: 'docs/components/TpaLayouts.tsx' },
          { name: 'TpaLayouts.css', path: 'docs/components/TpaLayouts.css' },
          { name: 'TpaForms.tsx', path: 'docs/components/TpaForms.tsx' },
        ]}
    />
  )
}
