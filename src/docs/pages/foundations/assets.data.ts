// Content of the Foundations / Assets docs page (Figma frame 44:3581). Add an asset by adding an item to a section's
// `previews`; add a section by adding an entry to `assetSections` (and its heading to assets.toc.ts).
import brandAdobe from '../../../assets/docs/foundations/assets/brand-adobe.svg'
import brandAirbnb from '../../../assets/docs/foundations/assets/brand-airbnb.svg'
import brandAmazon from '../../../assets/docs/foundations/assets/brand-amazon.svg'
import brandAnthropic from '../../../assets/docs/foundations/assets/brand-anthropic.svg'
import brandApple from '../../../assets/docs/foundations/assets/brand-apple.svg'
import brandAppleMusic from '../../../assets/docs/foundations/assets/brand-apple-music.svg'
import company1password from '../../../assets/docs/foundations/assets/company-1password.svg'
import companyAdobe from '../../../assets/docs/foundations/assets/company-adobe.svg'
import companyAirtable from '../../../assets/docs/foundations/assets/company-airtable.svg'
import companyApple from '../../../assets/docs/foundations/assets/company-apple.svg'
import companyAppleMusic from '../../../assets/docs/foundations/assets/company-apple-music.svg'
import companyAppstore from '../../../assets/docs/foundations/assets/company-appstore.svg'
import flagAbkhazia from '../../../assets/docs/foundations/assets/flag-abkhazia.svg'
import flagAfghanistan from '../../../assets/docs/foundations/assets/flag-afghanistan.svg'
import flagAlandislands from '../../../assets/docs/foundations/assets/flag-alandislands.svg'
import flagAntigua from '../../../assets/docs/foundations/assets/flag-antigua.svg'
import flagAlbania from '../../../assets/docs/foundations/assets/flag-albania.svg'
import flagAlgeria from '../../../assets/docs/foundations/assets/flag-algeria.svg'
import starYellow from '../../../assets/docs/foundations/assets/star-yellow.svg'
import starPrimary from '../../../assets/docs/foundations/assets/star-primary.svg'
import cursorArrow from '../../../assets/docs/foundations/assets/cursor-arrow.svg'
import cursorPointing from '../../../assets/docs/foundations/assets/cursor-pointing.svg'
import cursorGrab from '../../../assets/docs/foundations/assets/cursor-grab.svg'
import cursorText from '../../../assets/docs/foundations/assets/cursor-text.svg'
import cardVisa from '../../../assets/docs/foundations/assets/card-visa.svg'
import cardMastercard from '../../../assets/docs/foundations/assets/card-mastercard.svg'
import cardAmex from '../../../assets/docs/foundations/assets/card-amex.svg'
import cardStripe from '../../../assets/docs/foundations/assets/card-stripe.svg'
import cardUnionpay from '../../../assets/docs/foundations/assets/card-unionpay.svg'
import cardPaypal from '../../../assets/docs/foundations/assets/card-paypal.svg'

/** One thing shown in a preview box. `label` is its accessible name. */
export type AstPreviewItem =
  /** A wordmark centred in a 180×48 cell at its own size. */
  | { kind: 'logo'; label: string; src: string; w: number; h: number; dy?: number }
  /** A 48×48 icon; `inset` places the artwork inside the cell (CSS inset shorthand), full-bleed when omitted. */
  | { kind: 'icon'; label: string; src: string; inset?: string }
  /** A document icon with a coloured format badge. */
  | { kind: 'file'; label: string; text: string; color: string }
  /** A cursor artwork whose SVG overflows its anchor box by `bleed` (CSS inset shorthand, usually negative). */
  | { kind: 'cursor'; label: string; src: string; inset?: string; bleed?: string }
  /** A card mark: `src` already contains the white card (Visa) ... */
  | { kind: 'card-full'; label: string; src: string; inset: string; bleed: string }
  /** ... or is a logo placed on a white card (everything else). */
  | { kind: 'card'; label: string; src: string; inset: string }

export interface AstProp {
  name: string
  values: string
  def: string
}

/** One attribute in the generated React sample; omit `value` for a bare attribute. */
export interface AstAttr {
  name: string
  value?: string
}

export interface AstSection {
  id: string
  title: string
  description: string
  /** 'mockup' renders the credit card mockup instead of a row of icons. */
  previews: AstPreviewItem[] | 'mockup'
  component: string
  attrs: AstAttr[]
  props: AstProp[]
}

export const assetSections: AstSection[] = [
  {
    id: 'brand-logos',
    title: 'Brand Logos',
    description: 'Well-known brand logos for trusted integrations and sign-in options.',
    previews: [
      { kind: 'logo', label: 'Adobe', src: brandAdobe, w: 92, h: 24 },
      { kind: 'logo', label: 'Airbnb', src: brandAirbnb, w: 86.609, h: 27.03 },
      { kind: 'logo', label: 'Amazon', src: brandAmazon, w: 86, h: 28, dy: 2 },
      { kind: 'logo', label: 'Anthropic', src: brandAnthropic, w: 128.444, h: 17 },
      { kind: 'logo', label: 'Apple', src: brandApple, w: 70, h: 24 },
      { kind: 'logo', label: 'Apple Music', src: brandAppleMusic, w: 81, h: 19.89 },
    ],
    component: 'BrandLogos',
    attrs: [
      { name: 'brand', value: 'adobe' },
      { name: 'color', value: 'true' },
    ],
    props: [
      { name: 'Brand', values: '90 options: Adobe, Airbnb, Amazon, Anthropic, Apple, Apple music…', def: 'Adobe' },
      { name: 'Color', values: 'True, False', def: 'True' },
    ],
  },
  {
    id: 'logo-icons-companies',
    title: 'Logo Icons Companies',
    description: 'Well-known brand logos from top companies to signal integrations and trusted social login options.',
    previews: [
      { kind: 'icon', label: '1Password', src: company1password, inset: '8.33%' },
      { kind: 'icon', label: 'Adobe', src: companyAdobe },
      { kind: 'icon', label: 'Airtable', src: companyAirtable, inset: '15.14% 8.33%' },
      { kind: 'icon', label: 'Apple', src: companyApple },
      { kind: 'icon', label: 'Apple Music', src: companyAppleMusic },
      { kind: 'icon', label: 'App Store', src: companyAppstore, inset: '9.38%' },
    ],
    component: 'LogoIconsCompanies',
    attrs: [
      { name: 'company', value: '1password' },
      { name: 'coloured', value: 'true' },
    ],
    props: [
      { name: 'Company', values: '90 options: 1password, Adobe, Airtable, Apple, Apple Music, Appstore…', def: 'Google' },
      { name: 'Coloured', values: 'True, False', def: 'True' },
    ],
  },
  {
    id: 'country-flags',
    title: 'Country Flags',
    description:
      'Miniature rectangular or circular icons used for language selection, region picking, or identifying international locations.',
    previews: [
      { kind: 'icon', label: 'Abkhazia flag', src: flagAbkhazia },
      { kind: 'icon', label: 'Afghanistan flag', src: flagAfghanistan },
      { kind: 'icon', label: 'Åland Islands flag', src: flagAlandislands },
      { kind: 'icon', label: 'Antigua and Barbuda flag', src: flagAntigua },
      { kind: 'icon', label: 'Albania flag', src: flagAlbania },
      { kind: 'icon', label: 'Algeria flag', src: flagAlgeria },
    ],
    component: 'CountryFlags',
    attrs: [
      { name: 'country', value: 'abkhazia' },
      { name: 'circular', value: 'false' },
    ],
    props: [
      {
        name: 'Country',
        values: '258 options: Abkhazia, Afghanistan, Alandislands, Antiguaandbarbuda, Albania, Algeria…',
        def: 'Abkhazia',
      },
      { name: 'Circular', values: 'False, True', def: 'False' },
    ],
  },
  {
    id: 'file-format-icon',
    title: 'File Format Icon',
    description: 'Visual indicators that help users distinguish between document types like .pdf, .docx, and .zip.',
    previews: [
      { kind: 'file', label: 'AI file', text: 'AI', color: '#f36a25' },
      { kind: 'file', label: 'CSS file', text: 'CSS', color: '#067ff9' },
      { kind: 'file', label: 'CSV file', text: 'CSV', color: 'var(--success-key)' },
      { kind: 'file', label: 'DOC file', text: 'DOC', color: '#067ff9' },
      { kind: 'file', label: 'EPS file', text: 'EPS', color: '#13ae13' },
      { kind: 'file', label: 'Generic file', text: 'FILE', color: 'var(--text-secondary)' },
    ],
    component: 'FileFormatIcon',
    attrs: [
      { name: 'format', value: 'ai' },
      { name: 'variant', value: 'neutral' },
    ],
    props: [
      { name: 'Format', values: '23 options: ai, css, csv, doc, eps, file…', def: 'pdf' },
      { name: 'Variant', values: 'Strong, Neutral, Outline', def: 'Neutral' },
    ],
  },
  {
    id: 'star-rating',
    title: 'Star Rating',
    description: 'An interactive or static 5-point scale used to display user feedback and quality at a glance.',
    previews: [
      { kind: 'icon', label: 'Yellow star', src: starYellow },
      { kind: 'icon', label: 'Primary star', src: starPrimary },
    ],
    component: 'StarRating',
    attrs: [
      { name: 'color', value: 'yellow' },
      { name: 'rating', value: '0' },
    ],
    props: [
      { name: 'Color', values: 'Yellow, Primary', def: 'Yellow' },
      { name: 'Rating', values: '0%, 10%, 20%, 30%, 40%, 50%, 60%, 70%, 80%, 90%, 100%', def: '0%' },
    ],
  },
  {
    id: 'cursor',
    title: 'Cursor',
    description: 'Visual pointer component for user interactions.',
    previews: [
      { kind: 'cursor', label: 'Arrow cursor', src: cursorArrow, inset: '12.5% 23.27% 14.26% 29.17%', bleed: '-4.55% -15.77% -15.93% -15.77%' },
      { kind: 'cursor', label: 'Pointer cursor', src: cursorPointing, inset: '16.72% 16.1% 16.37% 20.8%', bleed: '0 -5.28% -11.21% -5.28%' },
      { kind: 'cursor', label: 'Grab cursor', src: cursorGrab, inset: '24.98% 22.39% 23.67% 21.06%', bleed: '0 -5.89% -14.6% -5.89%' },
      { kind: 'cursor', label: 'Text cursor', src: cursorText },
    ],
    component: 'Cursor',
    attrs: [
      { name: 'type', value: 'arrow' },
      { name: 'operatingSystem', value: 'mac-os' },
    ],
    props: [
      { name: 'Type', values: 'Arrow, Pointer, Grab, Text', def: 'Arrow' },
      { name: 'Operating System', values: 'Mac Os, Windows 11', def: 'Mac Os' },
    ],
  },
  {
    id: 'credit-card',
    title: 'Credit Card',
    description: 'Standardized brand marks (Visa, Mastercard, Amex) used to signify accepted payment methods.',
    previews: [
      { kind: 'card-full', label: 'Visa', src: cardVisa, inset: '20.83% 0 16.67% 0', bleed: '-3.33% -2.08%' },
      { kind: 'card', label: 'Mastercard', src: cardMastercard, inset: '23.88% 22.95% 23.88% 22.6%' },
      { kind: 'card', label: 'American Express', src: cardAmex, inset: '14.18% -0.04% 11.36% 45.67%' },
      { kind: 'card', label: 'Stripe', src: cardStripe, inset: '26.87% 13.68% 26.2% 13.46%' },
      { kind: 'card', label: 'UnionPay', src: cardUnionpay, inset: '20.15% 19.81% 20.64% 19.21%' },
      { kind: 'card', label: 'PayPal', src: cardPaypal, inset: '35.45% 12.89% 33.89% 12.98%' },
    ],
    component: 'CreditCard',
    attrs: [
      { name: 'creditCard', value: 'visa' },
      { name: 'darkBg', value: 'false' },
    ],
    props: [
      {
        name: 'Credit Card',
        values: 'Visa, Master Card, American Express, Stripe, Union Pay, PayPal, Apple Pay, Google Pay',
        def: 'Visa',
      },
      { name: 'Dark Bg', values: 'True, False', def: 'False' },
    ],
  },
  {
    id: 'credit-card-mockup',
    title: 'Credit Card / Mockup',
    description: 'Realistic credit card to use in payment, wallet and checkout screens.',
    previews: 'mockup',
    component: 'CreditCardMockup',
    attrs: [
      { name: 'rFIDChip' },
      { name: 'cardBrand' },
      { name: 'eMVChip' },
      { name: 'cardNo', value: '2534 2874 0375 1885' },
      { name: 'cVV', value: '09/36' },
      { name: 'cardHolder', value: 'Anna Mave' },
    ],
    props: [
      { name: 'Company', values: 'Text', def: 'Matr Studio.' },
      { name: 'Card No.', values: 'Text', def: '2534 2874 0375 1885' },
      { name: 'Card Holder', values: 'Text', def: 'Anna Mave' },
      { name: 'CVV', values: 'Text', def: '09/36' },
      { name: 'RFID Chip', values: 'True, False', def: 'true' },
      { name: 'EMV Chip', values: 'True, False', def: 'true' },
      { name: 'Card Brand', values: 'True, False', def: 'true' },
      {
        name: 'Variant',
        values: 'Graphic - Circles, Graphic - Wavy, Graphic - Vertical Split - Circles, Graphic - Horizon…',
        def: 'IMG - Shimmer',
      },
    ],
  },
]

/** The preview items of an icon-row section (throws for the mockup section, which has none). */
export function assetItems(id: string): AstPreviewItem[] {
  const section = assetSections.find((s) => s.id === id)
  if (!section || section.previews === 'mockup') throw new Error(`No icon row for asset section "${id}"`)
  return section.previews
}
