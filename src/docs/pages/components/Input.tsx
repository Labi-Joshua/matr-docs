import { CardNumberInput, ColorPickerInput, EmailInput, NumberInput, TextInput, UrlInput } from '../../components/DocInput'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { InpMeta } from '../../components/InpMeta'
import { PageFooter } from '../../components/PageFooter'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'

/** Code shown in each example: a complete, runnable file (imports + component + JSX) that renders exactly the previews above. */
const example = (imports: string[], jsx: string[]) =>
  [
    `import { ${imports.join(', ')} } from './DocInput'`,
    '',
    'export function Example() {',
    ...(jsx.length === 1 ? [`  return ${jsx[0]}`] : ['  return (', '    <>', ...jsx.map((line) => `      ${line}`), '    </>', '  )']),
    '}',
  ].join('\n')

/** Components / Actions & Forms / Input (Figma "Input • Desktop" 30:3163). Section ids are listed in input.toc.ts. */
export default function Input() {
  const page = findPage(DOCS.input)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <header className="docs-intro">
        <span className="docs-eyebrow">Actions &amp; Forms</span>
        <h1 className="docs-h1">Input</h1>
        <p className="docs-lede">Interactive fields where users can enter text, numbers, or other data for forms and searches.</p>
        <InpMeta items={['5 components', '31 variants', 'Light & dark']} />
      </header>

      <section className="docs-section" aria-labelledby="inp-text">
        <h2 className="docs-h2" id="inp-text">Text</h2>
        <p className="docs-p">A single-line field for short text.</p>
        <DocExample code={example(['TextInput'], ['<TextInput label="Label" placeholder="Placeholder" />'])} filename="Example.tsx" stack>
          <TextInput />
        </DocExample>
      </section>

      <section className="docs-section" aria-labelledby="inp-email">
        <h2 className="docs-h2" id="inp-email">Email</h2>
        <p className="docs-p">Email field, with an optional icon or a send button.</p>
        <DocExample code={example(['EmailInput'], ['<EmailInput />', '<EmailInput variant="icon" />'])} filename="Example.tsx" stack>
          <EmailInput />
          <EmailInput variant="icon" />
        </DocExample>
        <DocPropsTable props={[{ name: 'Variant', values: 'Default, With Icon, Send Button', defaultValue: 'Default' }]} />
      </section>

      <section className="docs-section" aria-labelledby="inp-url">
        <h2 className="docs-h2" id="inp-url">Url</h2>
        <p className="docs-p">Web address field with protocol or domain selection.</p>
        <DocExample code={example(['UrlInput'], ['<UrlInput variant="domain" />', '<UrlInput />'])} filename="Example.tsx" stack>
          <UrlInput variant="domain" />
          <UrlInput />
        </DocExample>
        <DocPropsTable props={[{ name: 'Variant', values: 'Domain Selection, Default, With Protocol', defaultValue: 'Default' }]} />
      </section>

      <section className="docs-section" aria-labelledby="inp-number">
        <h2 className="docs-h2" id="inp-number">Number</h2>
        <p className="docs-p">Number field with steppers, counters or inline buttons.</p>
        <DocExample code={example(['NumberInput'], ['<NumberInput />', '<NumberInput variant="stepper" min={0} max={999} />'])} filename="Example.tsx" stack>
          <NumberInput />
          <NumberInput variant="stepper" />
        </DocExample>
        <DocPropsTable
          props={[
            {
              name: 'Variant',
              values: 'Default, Button Stepper, Arrow Counter, Inline Button, Inline Button Stepper',
              defaultValue: 'Default',
            },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="inp-input">
        <h2 className="docs-h2" id="inp-input">Input</h2>
        <p className="docs-p">Every input type in one set, for quick swapping.</p>
        <DocExample code={example(['ColorPickerInput', 'CardNumberInput'], ['<ColorPickerInput />', '<CardNumberInput />'])} filename="Example.tsx" stack>
          <ColorPickerInput />
          <CardNumberInput />
        </DocExample>
        <DocPropsTable
          props={[
            {
              name: 'Variant',
              values: 'Color Picker, Credit Card, Currency, Date Picker, Email, File Upload Container, File Upl…',
              defaultValue: 'Text',
            },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Input fields used on this page. Copy the files into your project.</p>
        <DocSource
          label="Input source"
          files={[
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
