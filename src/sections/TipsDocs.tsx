import { TabbedFeature, type FeatureTab } from '../components/TabbedFeature'
import guides from '../assets/tabs/tips-guides.png'
import guidesLight from '../assets/tabs/tips-guides-light.png'
import naming from '../assets/tabs/tips-naming.png'
import namingLight from '../assets/tabs/tips-naming-light.png'
import changelog from '../assets/tabs/tips-changelog.png'
import changelogLight from '../assets/tabs/tips-changelog-light.png'
import { DOCS } from '../docs/paths'

const tabs: FeatureTab[] = [
  {
    label: 'Guides & documentation',
    title: 'Guides to find your way, without feeling lost in the details.',
    body: 'Every page shows live examples, Figma properties and usage rules, written so a junior designer and a developer read the same thing.',
    bullets: [
      'A docs page for every component and foundation',
      'Naming conventions for pages, components and tokens',
      'A changelog for every release',
    ],
    cta: 'Read the docs',
    href: DOCS.introduction,
    image: guides,
    imageLight: guidesLight,
    imageAlt: 'Documentation page for the Button component',
  },
  {
    label: 'Naming conventions',
    title: 'Clear names. Less time searching.',
    body: 'A shared naming approach makes the system easier to navigate. Readable component names and semantic variables help designers and developers speak the same language.',
    bullets: [
      'Consistent names for components and patterns',
      'Semantic variables that describe their role',
      'A library that stays easier to navigate',
    ],
    cta: 'Explore naming',
    href: DOCS.namingConventions,
    image: naming,
    imageLight: namingLight,
    imageAlt: 'Naming conventions for components and variables',
  },
  {
    label: 'Changelog',
    title: 'Know what’s new. Keep moving forward.',
    body: 'Follow the system as it grows. Release notes bring new pages and additions together, so you can see what has changed and find the latest work.',
    bullets: [
      'A clear record of each release',
      'New additions grouped for easy scanning',
      'Current release: v0.5',
    ],
    cta: 'View changelog',
    href: DOCS.changelog,
    image: changelog,
    imageLight: changelogLight,
    imageAlt: 'Release notes for v0.5',
  },
]

export function TipsDocs() {
  return <TabbedFeature tabs={tabs} visualFirst />
}
