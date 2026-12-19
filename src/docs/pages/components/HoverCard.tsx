import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { HcdOrganizationPreview, HcdUserPreview } from '../../components/HcdPreviews'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import '../DocsPage.css'
import './HoverCard.css'

const hoverCardCode = `import { Avatar, Badge, Button, HoverCard } from "@matrstudio/ui";

export function Example() {
  return (
    <HoverCard
      previewContent
      variant="user-preview"
      side="top"
      openDelay={200}
      closeDelay={150}
      trigger={
        <>
          <Avatar size={24} src="/avatars/tenzn.png" alt="" />
          <span>Tenzn Jonar</span>
        </>
      }
    >
      <HoverCard.Header>
        <Avatar size={48} src="/avatars/tenzn.png" verified alt="" />
        <Button size="sm">Follow</Button>
      </HoverCard.Header>
      <p>Tenzn Jonar</p>
      <Badge>@tenzn_ui</Badge>
      <p>Works at @Matr Studio</p>
      <p>UI/UX Designer - Crafting intuitive website experiences for tech innovators.</p>
    </HoverCard>
  );
}`

/** Components / Overlays / Hover Card (Figma "Hover Card • Desktop" 38:8688). Section ids are listed in hoverCard.toc.ts. */
export default function HoverCardPage() {
  const page = findPage(DOCS.hoverCard)!
  const { prev, next } = neighbours(page)

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Overlays"
        title="Hover Card"
        lede="Displays additional information when users hover over an element."
        chips={['1 component', '16 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="hover-card">
        <h2 className="docs-h2" id="hover-card">Hover Card</h2>
        <p className="docs-p">User, community, group, account and portfolio previews.</p>
        <DocExample code={hoverCardCode} filename="HoverCard.tsx" stack>
          <div className="hcd-demo hcd-demo--user">
            <HcdUserPreview defaultOpen />
          </div>
          <div className="hcd-demo hcd-demo--org">
            <HcdOrganizationPreview defaultOpen />
          </div>
          <p className="hcd-hint">Hover or focus a name to open its card. Esc closes it.</p>
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Preview Content', values: 'True, False', defaultValue: 'true' },
            {
              name: 'Variant',
              values: 'User Preview, Community Details, Profile Badge, Group Preview, Account Brief, Portfolio …',
              defaultValue: 'User Preview',
            },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">The complete source of the hover card and the two preview cards used on this page. Copy the files into your project.</p>
        <DocSource
          label="Hover card source"
          files={[
            { name: 'HcdHoverCard.tsx', path: 'docs/components/HcdHoverCard.tsx' },
            { name: 'HcdHoverCard.css', path: 'docs/components/HcdHoverCard.css' },
            { name: 'HcdPreviews.tsx', path: 'docs/components/HcdPreviews.tsx' },
            { name: 'Icon.tsx', path: 'docs/components/Icon.tsx' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
