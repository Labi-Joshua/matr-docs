import { AshProgressRing } from './AshProgressRing'

// Progress Ring: 0%, 10%, 25% and 50% (75% and 100% are also available).
export function AshProgressRingExample() {
  return (
    <div style={{ display: 'flex', gap: 24 }}>
      <AshProgressRing progress={0} />
      <AshProgressRing progress={10} />
      <AshProgressRing progress={25} />
      <AshProgressRing progress={50} />
    </div>
  )
}
