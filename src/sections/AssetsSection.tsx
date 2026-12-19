import { TabbedFeature, type FeatureTab } from '../components/TabbedFeature'
import illustrations from '../assets/tabs/assets-illustrations.png'
import illustrationsLight from '../assets/tabs/assets-illustrations-light.png'
import logos from '../assets/tabs/assets-logos.png'
import logosLight from '../assets/tabs/assets-logos-light.png'
import flags from '../assets/tabs/assets-flags.png'
import flagsLight from '../assets/tabs/assets-flags-light.png'
import mockups from '../assets/tabs/assets-mockups.png'
import mockupsLight from '../assets/tabs/assets-mockups-light.png'
import { DOCS } from '../docs/paths'

const tabs: FeatureTab[] = [
  {
    label: 'Illustrations',
    title: 'A robust library of visual assets, logos and illustrations.',
    body: 'Skip the hunt for assets. Empty-state art, brand logos, flags, file icons, ratings and cursors are organised and ready to drop into a flow.',
    bullets: [
      '30 illustrated empty states in light and dark',
      'Brand logos and company icons for sign-in and integrations',
      'Country flags, file format icons, star ratings and cursors',
    ],
    cta: 'See all assets',
    href: DOCS.assets,
    image: illustrations,
    imageLight: illustrationsLight,
    imageAlt: 'No internet connection empty-state illustration',
  },
  {
    label: 'Logos',
    title: 'Familiar brands, ready for your interface.',
    body: 'Bring recognised brands into sign-in screens, integrations and product flows. A shared logo library keeps these everyday details consistent and easy to find.',
    bullets: [
      'Company logos for sign-in and integrations',
      'Coloured and monochrome variants',
      'Reusable components, ready to place',
    ],
    cta: 'Explore logos',
    href: DOCS.logo,
    image: logos,
    imageLight: logosLight,
    imageAlt: 'Collection of company logos',
  },
  {
    label: 'Flags & file icons',
    title: 'Small details that make interfaces clear.',
    body: 'Help people recognise a country or file at a glance. Country flags and file-format icons bring useful visual cues to selectors, attachments and resource lists.',
    bullets: [
      'Country flags in circular and standard formats',
      'File-format icons for common attachments',
      'Consistent assets for lists and controls',
    ],
    cta: 'Explore flags & files',
    href: DOCS.assets,
    image: flags,
    imageLight: flagsLight,
    imageAlt: 'Country flags and file format icons',
  },
  {
    label: 'Mockups',
    title: 'Give your screens a little context.',
    body: 'Show how an interface feels across desktop and mobile. Simple device framing puts the focus on your work, with linked screens that remain easy to update.',
    bullets: [
      'Desktop and mobile presentation frames',
      'Linked screen content, not flattened images',
      'A consistent setting for product previews',
    ],
    cta: 'Explore mockups',
    href: DOCS.assets,
    image: mockups,
    imageLight: mockupsLight,
    imageAlt: 'Desktop and mobile screen mockups',
  },
]

export function AssetsSection() {
  return <TabbedFeature tabs={tabs} />
}
