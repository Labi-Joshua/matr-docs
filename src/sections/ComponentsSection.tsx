import { TabbedFeature, type FeatureTab } from '../components/TabbedFeature'
import foundational from '../assets/tabs/components-foundational.png'
import foundationalLight from '../assets/tabs/components-foundational-light.png'
import composed from '../assets/tabs/components-composed.png'
import composedLight from '../assets/tabs/components-composed-light.png'
import charts from '../assets/tabs/components-charts.png'
import chartsLight from '../assets/tabs/components-charts-light.png'
import forms from '../assets/tabs/components-forms.png'
import formsLight from '../assets/tabs/components-forms-light.png'
import { DOCS } from '../docs/paths'

const tabs: FeatureTab[] = [
  {
    label: 'Foundational components',
    title: 'A component library that thinks ahead for you.',
    body: 'Every component has variants, states and properties named the same way in Figma and in the docs, so a screen is assembled rather than drawn.',
    bullets: [
      'Carefully built, scalable UI components',
      'Variants and nested parts for real product work',
      'Properties organised for speed and clarity',
    ],
    cta: 'Browse components',
    href: DOCS.button,
    image: foundational,
    imageLight: foundationalLight,
    imageAlt: 'Button, input, switch, badge and metric card components',
  },
  {
    label: 'Components',
    title: 'Ready-made parts.\nReal product\npossibilities.',
    body: 'Bring complex interfaces together with connected components. Cards, menus and accordions share the same logic, so every detail feels like part of one system.',
    bullets: [
      'Composable patterns for real product screens',
      'Consistent behaviour across every state',
      'Flexible properties without breaking the system',
    ],
    cta: 'Explore components',
    href: DOCS.components,
    image: composed,
    imageLight: composedLight,
    imageAlt: 'Accordion, disclosure and content panel components',
  },
  {
    label: 'Charts',
    title: 'Make your data\ntell a clearer\nstory.',
    body: 'Turn numbers into useful insights with charts that fit your product. Shared styles, clear labels and flexible series make every dashboard easier to understand.',
    bullets: [
      'Line, area and bar charts built to work together',
      'Readable axes, legends and data points',
      'Theme-ready visuals for every dashboard',
    ],
    cta: 'Explore charts',
    href: DOCS.charts,
    image: charts,
    imageLight: chartsLight,
    imageAlt: 'Line chart with series, axes and legend',
  },
  {
    label: 'Forms',
    title: 'Better forms.\nLess friction.\nMore progress.',
    body: 'Build flows that guide people from the first field to the final action. Thoughtful labels, helpful feedback and consistent controls keep every step clear.',
    bullets: [
      'Inputs and selections with consistent states',
      'Clear labels, validation and helpful feedback',
      'Complete patterns for faster form building',
    ],
    cta: 'Explore forms',
    href: DOCS.form,
    image: forms,
    imageLight: formsLight,
    imageAlt: 'Form with inputs, selections, preferences and actions',
  },
]

export function ComponentsSection() {
  return <TabbedFeature tabs={tabs} />
}
