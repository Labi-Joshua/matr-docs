import layoutTemplate from '../../assets/dark-mode/app/layout-template.svg'
import { AshPathNavItem } from './AshPathNavItem'

// Path Nav Item: In progress (ring), Not started (empty ring) and Completed (check).
export function AshPathNavItemExample() {
  return (
    <>
      <div style={{ width: 240 }}>
        <AshPathNavItem label="UI/UX Foundations" meta="Lesson 3 of 12 · 25%" icon={layoutTemplate} starred status="in-progress" progress={25} />
      </div>
      <div style={{ width: 240 }}>
        <AshPathNavItem label="UI/UX Foundations" meta="Lesson 3 of 12 · 25%" icon={layoutTemplate} starred status="not-started" />
      </div>
      <div style={{ width: 240 }}>
        <AshPathNavItem label="UI/UX Foundations" meta="Lesson 3 of 12 · 25%" icon={layoutTemplate} starred status="completed" />
      </div>
    </>
  )
}
