import type { ReactNode } from 'react'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { FupAreaExample } from '../../components/FupAreaExample'
import areaSource from '../../components/FupAreaExample.tsx?raw'
import { FupAvatarExample } from '../../components/FupAvatarExample'
import avatarSource from '../../components/FupAvatarExample.tsx?raw'
import { FupCardExample } from '../../components/FupCardExample'
import cardSource from '../../components/FupCardExample.tsx?raw'
import { FupInputExample } from '../../components/FupInputExample'
import inputSource from '../../components/FupInputExample.tsx?raw'
import { FupMeta } from '../../components/FupMeta'
import { PageFooter } from '../../components/PageFooter'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import { fileUploadIntro, fileUploadSections, fileUploadSourceFiles } from './fileUpload.data'

// Each example is a real file: it renders the preview here and is shown, unchanged, as the code sample.
const examples: Record<string, { node: ReactNode; code: string; filename: string; stack: boolean }> = {
  'file-upload-area': { node: <FupAreaExample />, code: areaSource, filename: 'FupAreaExample.tsx', stack: true },
  'file-upload-input': { node: <FupInputExample />, code: inputSource, filename: 'FupInputExample.tsx', stack: true },
  'file-upload-card': { node: <FupCardExample />, code: cardSource, filename: 'FupCardExample.tsx', stack: true },
  'file-upload-avatar': { node: <FupAvatarExample />, code: avatarSource, filename: 'FupAvatarExample.tsx', stack: false },
}

/** Docs page: Components / Actions & Forms / File Upload (Figma frame 35:12059). */
export default function FileUploadPage() {
  const page = findPage(DOCS.fileUpload)!
  const { prev, next } = neighbours(page)

  return (
    <div className="docs-page">
      <header className="docs-intro">
        <p className="docs-eyebrow">{fileUploadIntro.eyebrow}</p>
        <h1 className="docs-h1">{fileUploadIntro.title}</h1>
        <p className="docs-lede">{fileUploadIntro.lead}</p>
        <FupMeta items={fileUploadIntro.meta} />
      </header>

      {fileUploadSections.map((s) => {
        const ex = examples[s.id]
        return (
          <section key={s.id} className="docs-section" aria-labelledby={s.id}>
            <h2 id={s.id} className="docs-h2">{s.title}</h2>
            <p className="docs-p">{s.description}</p>
            <DocExample code={ex.code} filename={ex.filename} stack={ex.stack}>
              {ex.node}
            </DocExample>
            <DocPropsTable props={s.props} />
          </section>
        )
      })}

      <section className="docs-section" aria-labelledby="source">
        <h2 id="source" className="docs-h2">Source</h2>
        <p className="docs-p">The complete source of the File Upload components used on this page. Copy the files into your project.</p>
        <DocSource label="File Upload source" files={fileUploadSourceFiles} />
      </section>

      <PageFooter prev={prev} next={next} />
    </div>
  )
}
