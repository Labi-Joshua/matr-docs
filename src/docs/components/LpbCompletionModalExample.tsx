import { useState } from 'react'
import { LpbButton } from './LpbButton'
import { LpbCompletionModal } from './LpbCompletionModal'
import { LpbModalDialog } from './LpbModalDialog'

// Completion Modal: the Celebrate and Share views side by side, plus a live trigger that opens it as a real dialog
// (focus trap, Escape, overlay click). "Share achievement" switches the dialog to the Share view.
export function LpbCompletionModalExample() {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState<'celebrate' | 'share'>('celebrate')
  const close = () => {
    setOpen(false)
    setView('celebrate')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, width: '100%' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start', gap: 24, width: '100%' }}>
        <LpbCompletionModal view="celebrate" />
        <LpbCompletionModal view="share" />
      </div>
      <LpbButton variant="primary" onClick={() => setOpen(true)}>
        Open as a dialog
      </LpbButton>
      <LpbModalDialog open={open} onClose={close} label="Path completed">
        <LpbCompletionModal view={view} onClose={close} onBackToPath={close} onShare={() => setView('share')} onBack={() => setView('celebrate')} />
      </LpbModalDialog>
    </div>
  )
}
