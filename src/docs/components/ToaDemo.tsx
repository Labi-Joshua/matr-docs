import { useState } from 'react'
import type { AltTone } from './AltAlert'
import { ToaProvider } from './ToaProvider'
import { useToast } from './toaContext'
import './ToaDemo.css'

const TONES: AltTone[] = ['primary', 'neutral', 'success', 'error', 'warning', 'info']

const MESSAGES: Record<AltTone, { title: string; description: string }> = {
  primary: { title: 'Path saved', description: 'UI/UX Design Foundations is in Your paths.' },
  neutral: { title: 'Copied to clipboard', description: 'The link is ready to paste.' },
  success: { title: 'Lesson completed', description: 'Nice work, on to lesson 5.' },
  error: { title: 'Upload failed', description: 'The file is larger than 10 MB.' },
  warning: { title: 'Session expiring', description: 'You will be signed out in 5 minutes.' },
  info: { title: 'New resource added', description: 'A new article joined this path.' },
}

function Controls() {
  const toast = useToast()
  const [tone, setTone] = useState<AltTone>('primary')
  const [withAction, setWithAction] = useState(false)

  return (
    <div className="toa-demo__controls">
      <div className="toa-demo__tones" role="radiogroup" aria-label="Toast colour">
        {TONES.map((t) => (
          <button
            key={t}
            type="button"
            role="radio"
            aria-checked={tone === t}
            className={`toa-demo__tone${tone === t ? ' is-active' : ''}`}
            onClick={() => setTone(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <label className="toa-demo__check">
        <input type="checkbox" checked={withAction} onChange={(e) => setWithAction(e.target.checked)} />
        With an action
      </label>
      <button
        type="button"
        className="toa-demo__show"
        onClick={() =>
          toast.show({
            tone,
            ...MESSAGES[tone],
            actionLabel: withAction ? 'Undo' : undefined,
          })
        }
      >
        Show toast
      </button>
    </div>
  )
}

/** Live demo: pick a colour, press "Show toast", and toasts stack in the corner of the panel. */
export function ToaDemo() {
  return (
    <div className="toa-demo">
      <ToaProvider>
        <Controls />
      </ToaProvider>
    </div>
  )
}
