// Colour tokens documented on the Colors page. Values were read from the Figma variable collection
// (light mode, dark mode) bound to the swatches in frame 45:3760, so they are the real documented values.

export interface ColorToken {
  /** Label under the swatch, as written in Figma. */
  label: string
  /** Variable name in Figma, e.g. primary/key. */
  variable: string
  light: string
  dark: string
}

const t = (label: string, variable: string, light: string, dark: string): ColorToken => ({ label, variable, light, dark })

export const primary: ColorToken[] = [
  t('primary/key', 'primary/key', '#d65c1f', '#d65c1f'),
  t('primary/hover', 'primary/hover', '#f36a25', '#f36a25'),
  t('primary/accent', 'primary/accent', '#ffeee5', '#361e12'),
  t('primary/text', 'primary/text', '#d65c1f', '#f68851'),
  t('primary/focus', 'primary/focus', '#ffe4d6', '#522914'),
  t('primary/border', 'primary/border', '#f68851', '#d65c1f'),
]

export const background: ColorToken[] = [
  t('background/bg-base', 'background/bg-base', '#ffffff', '#090a0b'),
  t('background/bg-fill1', 'background/bg-fill1', '#f7f7f8', '#131416'),
  t('background/bg-fill2', 'background/bg-fill2', '#eeeff1', '#1c1e21'),
  t('background/bg-fill3', 'background/bg-fill3', '#e9eaec', '#26282c'),
  t('background/bg-fill4', 'background/bg-fill4', '#dee0e3', '#2f3237'),
]

export const text: ColorToken[] = [
  t('text/text', 'text/text', '#26282c', '#f7f7f8'),
  t('text/text-secondary', 'text/text-secondary', '#5e636e', '#9ca1ab'),
  t('text/text-tertiary', 'text/text-tertiary', '#9196a1', '#717784'),
  t('text/text-disabled', 'text/text-disabled', '#9ca1ab', '#5e636e'),
  t('text/text-inverse', 'text/text-inverse', '#ffffff', '#1c1e21'),
]

export const border: ColorToken[] = [
  t('border/border', 'border/border', '#dee0e3', '#26282c'),
  t('border/border soft', 'border/border soft', '#e9eaec', '#1c1e21'),
  t('border/border alpha', 'border/border alpha', '#242e421f', '#c8d2e529'),
  t('border/border soft alpha', 'border/border soft alpha', '#242e4214', '#c8d2e51f'),
]

export const states: ColorToken[] = [
  t('success/key', 'state/success/key', '#1da54a', '#1da54a'),
  t('success/accent', 'state/success/accent', '#edfdf2', '#0f2e19'),
  t('success/text', 'state/success/text', '#218341', '#26d962'),
  t('info/key', 'state/info/key', '#067ff9', '#067ff9'),
  t('info/accent', 'state/info/accent', '#edf5fd', '#122436'),
  t('info/text', 'state/info/text', '#1966b2', '#6eb2f7'),
  t('error/key', 'state/error/key', '#f53d3d', '#f53d3d'),
  t('error/accent', 'state/error/accent', '#feebeb', '#3d1414'),
  t('error/text', 'state/error/text', '#d92626', '#ff7070'),
  t('warning/key', 'state/warning/key', '#ffaa00', '#ffaa00'),
  t('warning/accent', 'state/warning/accent', '#fff6e5', '#2e240f'),
  t('warning/text', 'state/warning/text', '#6e4d0c', '#6e4d0c'),
]

export const utility: ColorToken[] = [
  t('Orange', 'utility/Orange/key', '#f36a25', '#f36a25'),
  t('Amber', 'utility/Amber/key', '#ffaa00', '#ffaa00'),
  t('Yellow', 'utility/Yellow/key', '#ffdd33', '#ffdd33'),
  t('Neon', 'utility/Neon/key', '#b8ff29', '#b8ff29'),
  t('Green', 'utility/Green/key', '#13ae13', '#13ae13'),
  t('Emerald', 'utility/Emerald/key', '#1da54a', '#1da54a'),
  t('Teal', 'utility/Teal/key', '#12a580', '#12a580'),
  t('Cyan', 'utility/Cyan/key', '#12a5a5', '#12a5a5'),
  t('Light Blue', 'utility/Light Blue/key', '#067ff9', '#067ff9'),
  t('Blue', 'utility/Blue/key', '#4755eb', '#4755eb'),
  t('Violet Blue', 'utility/Violet Blue/key', '#623df5', '#623df5'),
  t('Purple', 'utility/Purple/key', '#803df5', '#803df5'),
  t('Dark Orchid', 'utility/Dark Orchid/key', '#bb33ff', '#bb33ff'),
  t('Fuchsia', 'utility/Fuchsia/key', '#eb47eb', '#eb47eb'),
  t('Magenta', 'utility/Magenta/key', '#e519a1', '#e519a1'),
  t('Rose', 'utility/Rose/key', '#f53d7a', '#f53d7a'),
  t('Red', 'utility/Red/key', '#f53d3d', '#f53d3d'),
  t('Black', 'utility/Black/key', '#090a0b', '#ffffff'),
]

/** "Light and dark" section: the same six tokens in each mode, side by side (fixed, not theme-aware). */
export const modePairs = {
  light: { surface: '#ffffff', border: '#e9eaec', label: '#5e636e', swatches: ['#d65c1f', '#eeeff1', '#26282c', '#dee0e3', '#1da54a', '#f53d3d'] },
  dark: { surface: '#090a0b', border: '#1c1e21', label: '#9ca1ab', swatches: ['#d65c1f', '#1c1e21', '#f7f7f8', '#26282c', '#1da54a', '#f53d3d'] },
} as const

export const modeSwatchNames = ['primary/key', 'background/bg-fill2', 'text/text', 'border/border', 'success/key', 'error/key']

export const primitiveFamilies = [
  'Cool Gray', 'Neutral Gray', 'Orange', 'Amber', 'Yellow', 'Neon', 'Green', 'Emerald', 'Teal', 'Cyan', 'Light Blue',
  'Blue', 'Violet Blue', 'Purple', 'Dark Orchid', 'Fuchsia', 'Magenta', 'Rose', 'Red', 'White Alpha', 'Black Alpha',
]
