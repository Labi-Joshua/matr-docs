import { Nav } from './sections/Nav'
import { Reveal } from './components/Reveal'
import { HeroRipple } from './components/HeroRipple'
import { Hero } from './sections/Hero'
import { Showcase } from './sections/Showcase'
import { BuiltToHelp } from './sections/BuiltToHelp'
import { Patterns } from './sections/Patterns'
import { Templates } from './sections/Templates'
import { BrandEmails } from './sections/BrandEmails'
import { DarkMode } from './sections/DarkMode'
import { Quote } from './sections/Quote'
import { ComponentsSection } from './sections/ComponentsSection'
import { StylesVariables } from './sections/StylesVariables'
import { Why } from './sections/Why'
import { AssetsSection } from './sections/AssetsSection'
import { TipsDocs } from './sections/TipsDocs'
import { WhoItsFor } from './sections/WhoItsFor'
import { MoreOfSystem } from './sections/MoreOfSystem'
import { SeenAcross } from './sections/SeenAcross'
import { Faq } from './sections/Faq'
import { ReleaseNotes } from './sections/ReleaseNotes'
import { FinalCta } from './sections/FinalCta'
import { Footer } from './sections/Footer'

export default function Landing() {
  return (
    <>
      <Nav />
      <main>
        {/* One ripple layer behind both the hero and the illustration under it. */}
        <div className="ripple-zone">
          <HeroRipple />
          <Reveal><Hero /></Reveal>
          <Reveal><Showcase /></Reveal>
        </div>
        <Reveal><BuiltToHelp /></Reveal>
        <Reveal><Patterns /></Reveal>
        <Reveal><Templates /></Reveal>
        <Reveal><BrandEmails /></Reveal>
        <Reveal><DarkMode /></Reveal>
        <Reveal><Quote /></Reveal>
        <Reveal><ComponentsSection /></Reveal>
        <Reveal><StylesVariables /></Reveal>
        <Reveal><Why /></Reveal>
        <Reveal><AssetsSection /></Reveal>
        <Reveal><TipsDocs /></Reveal>
        <Reveal><WhoItsFor /></Reveal>
        <Reveal><MoreOfSystem /></Reveal>
        <Reveal><SeenAcross /></Reveal>
        <Reveal><Faq /></Reveal>
        <Reveal><ReleaseNotes /></Reveal>
        <Reveal><FinalCta /></Reveal>
      </main>
      <Reveal><Footer /></Reveal>
    </>
  )
}
