import { AvtAvatar, AvtAvatarGroup } from '../../components/AvtAvatar'
import type { AvtSize } from '../../components/AvtAvatar'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import { PageFooter } from '../../components/PageFooter'
import { SwtPageIntro } from '../../components/SwtPageIntro'
import { findPage, neighbours } from '../../nav'
import { DOCS } from '../../paths'
import persona1 from '../../../assets/docs/components/avatar/persona-1.webp'
import persona2 from '../../../assets/docs/components/avatar/persona-2.webp'
import persona3 from '../../../assets/docs/components/avatar/persona-3.webp'
import persona4 from '../../../assets/docs/components/avatar/persona-4.webp'
import '../DocsPage.css'

const personas = [persona1, persona2, persona3, persona4]
const avatarSizes: AvtSize[] = [16, 20, 24, 28]
const groupSizes: AvtSize[] = [16, 20, 24, 28]

const avatarCode = [
  'import { AvtAvatar } from "./AvtAvatar";',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      <AvtAvatar size={16} initials="A" />',
  '      <AvtAvatar size={20} initials="A" />',
  '      <AvtAvatar size={24} initials="A" />',
  '      <AvtAvatar size={28} initials="A" />',
  '    </>',
  '  );',
  '}',
].join('\n')

const groupCode = [
  'import { AvtAvatar, AvtAvatarGroup } from "./AvtAvatar";',
  '',
  'const people = [',
  '  { src: "/avatars/ada.webp", name: "Ada" },',
  '  { src: "/avatars/tobi.webp", name: "Tobi" },',
  '  { src: "/avatars/kemi.webp", name: "Kemi" },',
  '  { src: "/avatars/leo.webp", name: "Leo" },',
  '];',
  '',
  'export function Example() {',
  '  return (',
  '    <>',
  '      {([16, 20, 24, 28] as const).map((size) => (',
  '        <AvtAvatarGroup key={size} size={size}>',
  '          {people.map((p) => (',
  '            <AvtAvatar key={p.name} grouped size={size} variant="image" src={p.src} alt={p.name} />',
  '          ))}',
  '          <AvtAvatar grouped size={size} initials="+9" />',
  '        </AvtAvatarGroup>',
  '      ))}',
  '    </>',
  '  );',
  '}',
].join('\n')

/** Components / Data Display / Avatar (Figma "Avatar • Desktop" 38:11903). Section ids are listed in avatar.toc.ts. */
export default function AvatarPage() {
  const page = findPage(DOCS.avatar)!
  const { prev, next } = neighbours(page)
  const names = ['Ada', 'Tobi', 'Kemi', 'Leo']

  return (
    <article className="docs-page">
      <SwtPageIntro
        eyebrow="Data Display"
        title="Avatar"
        lede="Represents a user or entity using an image, initials, or an icon in various layouts."
        chips={['2 components', '70 variants', 'Light & dark']}
      />

      <section className="docs-section" aria-labelledby="avatar">
        <h2 className="docs-h2" id="avatar">Avatar</h2>
        <p className="docs-p">Avatars are used to represent an entity organization or a user.</p>
        <DocExample code={avatarCode} filename="Avatar.tsx">
          {avatarSizes.map((s) => (
            <AvtAvatar key={s} size={s} initials="A" />
          ))}
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Indicator', values: 'True, False', defaultValue: 'false' },
            { name: 'Outer Ring', values: 'True, False', defaultValue: 'false' },
            { name: 'Size', values: '16, 20, 24, 28, 32, 36, 40, 48, 64, 80', defaultValue: '36' },
            { name: 'Variant', values: 'Fallback 🆎, Image 🖼️, Empty 👤', defaultValue: 'Fallback 🆎' },
            { name: 'Radius', values: 'Circle, Square', defaultValue: 'Circle' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="avatar-group">
        <h2 className="docs-h2" id="avatar-group">Avatar Group</h2>
        <p className="docs-p">Show multiple avatars with correlated information.</p>
        <DocExample code={groupCode} filename="AvatarGroup.tsx">
          {groupSizes.map((s) => (
            <AvtAvatarGroup key={s} size={s}>
              {personas.map((src, i) => (
                <AvtAvatar key={names[i]} grouped size={s} variant="image" src={src} alt={names[i]} />
              ))}
              <AvtAvatar grouped size={s} initials="+9" />
            </AvtAvatarGroup>
          ))}
        </DocExample>
        <DocPropsTable
          props={[
            { name: 'Slots', values: 'Slot', defaultValue: '—' },
            { name: 'Size', values: '16, 20, 24, 28, 32, 36, 40, 48, 64, 80', defaultValue: '16' },
          ]}
        />
      </section>

      <section className="docs-section" aria-labelledby="source">
        <h2 className="docs-h2" id="source">Source</h2>
        <p className="docs-p">
          The complete source of the Avatar and Avatar Group used on this page. Copy the files into your project.
        </p>
        <DocSource
          label="Avatar source"
          files={[
            { name: 'AvtAvatar.tsx', path: 'docs/components/AvtAvatar.tsx' },
            { name: 'AvtAvatar.css', path: 'docs/components/AvtAvatar.css' },
          ]}
        />
      </section>

      <PageFooter prev={prev} next={next} />
    </article>
  )
}
