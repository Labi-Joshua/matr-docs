// Shared building blocks for component docs pages (Actions & Forms, Navigation, ...). They were first built for the
// Foundations > Brand page: a themed preview panel with a collapsible, copyable React code block underneath, and the
// "Figma properties" table. Import these instead of making new copies.
export { BrandExample as DocExample } from './BrandExample'
export { BrandPropsTable as DocPropsTable } from './BrandPropsTable'
export type { BrandProp as DocProp } from './BrandPropsTable'
// Tabbed viewer for the real .tsx/.css source of a component (loaded lazily from the repo via ../sources.ts):
//   <DocSource files={[{ name: 'DocButton.tsx', path: 'docs/components/DocButton.tsx' }, { name: 'DocButton.css', path: 'docs/components/DocButton.css' }]} />
export { DocSource } from './DocSource'
export type { DocSourceFile } from './DocSource'
