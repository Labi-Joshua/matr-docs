import { TabbedFeature, type FeatureTab } from '../components/TabbedFeature'
import colour from '../assets/tabs/styles-colour.png'
import colourLight from '../assets/tabs/styles-colour-light.png'
import typography from '../assets/tabs/styles-typography.png'
import typographyLight from '../assets/tabs/styles-typography-light.png'
import tokens from '../assets/tabs/styles-tokens.png'
import tokensLight from '../assets/tabs/styles-tokens-light.png'
import icons from '../assets/tabs/styles-icons.png'
import iconsLight from '../assets/tabs/styles-icons-light.png'
import { DOCS } from '../docs/paths'

const tabs: FeatureTab[] = [
  {
    label: 'Colour',
    title: 'Everything you need, pre-built with styles, tokens and icons.',
    body: 'From type styles to shadow presets, colour tokens and a full icon library, it’s all set up to work out of the box.',
    bullets: [
      '🎨 169 theme colour variables, light and dark',
      '✍🏽 42 Manrope text styles',
      '🌫 Shadows, focus rings and background blurs',
      '🧱 1,565 line icons',
      '🧩 34 spacing and 13 radius tokens, 4 radius modes',
    ],
    cta: 'Explore foundations',
    href: DOCS.colors,
    image: colour,
    imageLight: colourLight,
    imageAlt: 'Theme colours, typography and icons overview',
  },
  {
    label: 'Typography',
    title: 'Type that brings clarity to every screen.',
    body: 'A shared Manrope type scale gives every screen a familiar rhythm. Reusable styles keep headings, labels and supporting copy consistent as your product grows.',
    bullets: ['42 Manrope text styles', 'A consistent scale for headings and body', 'Reusable styles for labels and supporting copy'],
    cta: 'Explore typography',
    href: DOCS.typography,
    image: typography,
    imageLight: typographyLight,
    imageAlt: 'Manrope type specimen',
  },
  {
    label: 'Tokens & variables',
    title: 'One source of truth. Every detail, connected.',
    body: 'Build with named variables instead of one-off values. Colour, spacing and radius tokens keep decisions connected across components, screens and themes.',
    bullets: ['169 theme colour variables, light and dark', '34 spacing and 13 radius tokens', '4 radius modes for a flexible visual system'],
    cta: 'Explore tokens',
    href: DOCS.theme,
    image: tokens,
    imageLight: tokensLight,
    imageAlt: 'Spacing and radius token scale',
  },
  {
    label: 'Icons',
    title: 'The right icon. A consistent visual language.',
    body: 'Find the symbols your interface needs in one shared library. Consistent line icons bring clarity to actions, navigation and everyday product moments.',
    bullets: ['1,565 line icons in one library', 'Logos, flags and file icons alongside them', 'Reusable components for consistent interfaces'],
    cta: 'Explore icons',
    href: DOCS.icons,
    image: icons,
    imageLight: iconsLight,
    imageAlt: 'Grid of line icons',
  },
]

export function StylesVariables() {
  return <TabbedFeature tabs={tabs} visualFirst plainBullets />
}
