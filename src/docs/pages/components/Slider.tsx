import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SldExample } from '../../components/SldExample'
import exampleSource from '../../components/SldExample.tsx?raw'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './Slider.css'

/** Components / Actions & Forms / Slider (Figma "Slider • Desktop" 34:12838). Section ids are listed in slider.toc.ts. */
export default function SliderDocsPage() {
  const page = findPage(DOCS.slider)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Actions & Forms"
        title="Slider"
        lede="Allows users to pick values from a range by dragging a handle along a track for adjustments."
        chips={['1 component', '8 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="slider">
        <h2 className="docs-h2" id="slider">Slider</h2>
        <p className="docs-p">Single value or range, horizontal or vertical.</p>
        <DocExample code={exampleSource} filename="SldExample.tsx">
          <SldExample />
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Buttons', values: 'True, False', defaultValue: 'false' },
            { name: 'Label Text', values: 'Text', defaultValue: 'Label' },
            { name: 'Label', values: 'True, False', defaultValue: 'true' },
            { name: 'Icons', values: 'True, False', defaultValue: 'false' },
            { name: 'Leading Icon', values: 'Instance swap', defaultValue: '—' },
            { name: 'Trailing Icon', values: 'Instance swap', defaultValue: '—' },
            { name: 'Sub Label', values: 'True, False', defaultValue: 'false' },
            { name: 'Sub Label Text', values: 'Text', defaultValue: 'Sub Label' },
            { name: 'Slider Range', values: 'False, True', defaultValue: 'False' },
            { name: 'State', values: 'Default, Disabled', defaultValue: 'Default' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the Slider used on this page, with the example above. Copy the files into your project.</p>
        <DocSource
          label="Slider source"
          files={[
            { name: 'SldExample.tsx', path: 'docs/components/SldExample.tsx' },
            { name: 'SldSlider.tsx', path: 'docs/components/SldSlider.tsx' },
            { name: 'SldSlider.css', path: 'docs/components/SldSlider.css' },
            { name: 'tokens.css', path: 'styles/tokens.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
