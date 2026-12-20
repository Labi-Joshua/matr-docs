import { Reveal } from './components/Reveal'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import { Nav } from './landing/Nav'
import { Hero } from './landing/Hero'
import { Showcase } from './landing/Showcase'
import { ToolsStrip } from './landing/ToolsStrip'
import { BuiltToHelp } from './landing/BuiltToHelp'
import { ComponentCarousel } from './landing/ComponentCarousel'
import { MoreOfSystem } from './landing/MoreOfSystem'
import { PatternsTemplatesEmails } from './landing/PatternsTemplatesEmails'
import { Quote } from './landing/Quote'
import { LightDark } from './landing/LightDark'
import { FeatureCarousel } from './landing/FeatureCarousel'
import { Why } from './landing/Why'
import { WhoItsFor } from './landing/WhoItsFor'
import { ReleaseNotes } from './landing/ReleaseNotes'
import { Footer } from './landing/Footer'

// Section order follows Figma frame 193:18279 (dark) / 146:5726 (light), top to bottom.
export default function Landing() {
  useSmoothScroll()
  return (
    <>
      <Nav />
      <main>
        <Reveal><Hero /></Reveal>
        <Reveal><Showcase /></Reveal>
        <Reveal><ToolsStrip /></Reveal>
        <Reveal><BuiltToHelp /></Reveal>
        <Reveal><ComponentCarousel /></Reveal>
        <Reveal><MoreOfSystem /></Reveal>
        <Reveal><PatternsTemplatesEmails /></Reveal>
        <Reveal><Quote /></Reveal>
        <Reveal><LightDark /></Reveal>
        <Reveal><FeatureCarousel /></Reveal>
        <Reveal><Why /></Reveal>
        <Reveal><WhoItsFor /></Reveal>
        <Reveal><ReleaseNotes /></Reveal>
      </main>
      <Reveal><Footer /></Reveal>
    </>
  )
}
