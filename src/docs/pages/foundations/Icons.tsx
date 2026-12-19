import { IcoBullets } from '../../components/IcoBullets'
import { IcoTile } from '../../components/IcoTile'
import { MaskIcon } from '../../components/Icon'
import { PageFooter } from '../../components/PageFooter'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import bookOpen from '../../../assets/docs/foundations/icons/book-open.svg'
import { icons } from './icons.data'
import '../DocsPage.css'
import './Icons.css'

const sizes = [16, 20, 24, 32]

const usage = [
  'Swap icons with the 🔀 Icon property on the component. Detaching to change an icon breaks updates.',
  'Icons pick up text colours: text for primary actions, text-secondary for supporting UI, primary/text for links.',
  'Pair icon-only buttons with a tooltip so the action is named.',
]

/** Docs page: Foundations / Icons (Figma frame 47:4460). */
export default function Icons() {
  const page = findPage(DOCS.icons)!
  const { prev, next } = neighbours(page)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">Foundations</p>
        <h1 className="docs-h1">Icons</h1>
        <p className="docs-lede">
          1,565 line icons, each its own component. Swap them through any component’s icon property instead of detaching.
        </p>
      </header>

      <section className="docs-section" aria-labelledby="library">
        <h2 id="library" className="docs-h2">Library</h2>
        <p className="docs-p">
          A sample of the icons Matr Studio uses most. Search the Assets panel by name to find the rest.
        </p>
        <div className="icons-grid" role="group" aria-label="Icon library. Select an icon to copy its name.">
          {icons.map((icon) => (
            <IcoTile key={icon.name} name={icon.name} src={icon.src} />
          ))}
        </div>
      </section>

      <section className="docs-section" aria-labelledby="sizes">
        <h2 id="sizes" className="docs-h2">Sizes</h2>
        <p className="docs-p">
          Icons are drawn on a 24px grid and scale cleanly to 16 and 20. Use 16 in dense UI, 20 in buttons and inputs, 24 on
          their own.
        </p>
        <div className="icons-sizes">
          {sizes.map((s) => (
            <div key={s} className="icons-size">
              <MaskIcon src={bookOpen} size={s} className="icons-size__glyph" />
              <span className="icons-size__label">{s}px</span>
            </div>
          ))}
        </div>
      </section>

      <section className="docs-section" aria-labelledby="using-icons">
        <h2 id="using-icons" className="docs-h2">Using icons</h2>
        <IcoBullets items={usage} />
      </section>

      <PageFooter prev={prev} next={next} />
    </div>
  )
}
