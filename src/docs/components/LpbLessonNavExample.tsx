import { useState } from 'react'
import { LpbLessonNav } from './LpbLessonNav'

// Lesson Nav: Not done (Mark as done + Next) and Done (tick + Next lesson). Press "Mark as done" to switch the first bar.
export function LpbLessonNavExample() {
  const [done, setDone] = useState(false)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%', maxWidth: 640 }}>
      <LpbLessonNav state={done ? 'done' : 'not-done'} onMarkDone={() => setDone(true)} onPrevious={() => setDone(false)} />
      <LpbLessonNav state="done" />
    </div>
  )
}
