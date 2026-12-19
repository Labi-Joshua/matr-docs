import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { DocPassword } from '../../components/DocPassword'
import { InpMeta } from '../../components/InpMeta'
import { PageFooter } from '../../components/PageFooter'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

const code = [
  "import { DocPassword } from './DocPassword'",
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <DocPassword />',
  '      <DocPassword variant="reset-link" />',
  '    </>',
  '  )',
  '}',
].join('\n')

/** Components / Actions & Forms / Password (Figma "Password • Desktop" 30:4983). Section id is listed in password.toc.ts. */
export default function Password() {
  const page = findPage(DOCS.password)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <header className="docs-intro">
        <span className="docs-eyebrow">Actions &amp; Forms</span>
        <h1 className="docs-h1">Password</h1>
        <p className="docs-lede">Interactive fields where users can enter text, numbers, or other data for forms and searches.</p>
        <InpMeta items={['1 component', '3 variants', 'Light & dark']} />
      </header>

      <section className="docs-section" aria-labelledby="pwd-password">
        <h2 className="docs-h2" id="pwd-password">Password</h2>
        <p className="docs-p">Password field, with a reset link or live requirements when setting a new password.</p>
        <DocExample code={code} filename="Example.tsx" stack>
          <DocPassword />
          <DocPassword variant="reset-link" />
        </DocExample>
        <DocPropsTable
          props={[
            {
              name: 'Variant',
              values: 'Default, Password w/ Reset Link, Set Password w/ Requirements',
              defaultValue: 'Default',
            },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Password field used on this page. Copy the files into your project.</p>
        <DocSource
          label="Password source"
          files={[
            { name: 'DocPassword.tsx', path: 'docs/components/DocPassword.tsx' },
            { name: 'DocPassword.css', path: 'docs/components/DocPassword.css' },
            { name: 'DocInput.tsx', path: 'docs/components/DocInput.tsx' },
            { name: 'DocInput.css', path: 'docs/components/DocInput.css' },
            { name: 'Icon.tsx', path: 'docs/components/Icon.tsx' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
