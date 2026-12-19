import { useState } from 'react'
import inbox from '../assets/icons/inbox.svg'
import inboxLight from '../assets/icons/inbox-light.svg'
import box from '../assets/icons/box.svg'
import boxLight from '../assets/icons/box-light.svg'
import listTodo from '../assets/icons/list-todo.svg'
import listTodoLight from '../assets/icons/list-todo-light.svg'
import chartColumn from '../assets/icons/chart-column-big.svg'
import chartColumnBigLight from '../assets/icons/chart-column-big-light.svg'
import settings from '../assets/icons/settings.svg'
import settingsLight from '../assets/icons/settings-light.svg'
import { ThemedImg } from './ThemedImg'
import { prefersReducedMotion, useInView } from '../hooks/useInView'
import './WorkspaceTabs.css'

const tabs = [
  { label: 'Inbox', icon: inbox, light: inboxLight },
  { label: 'Projects', icon: box, light: boxLight },
  { label: 'Tasks', icon: listTodo, light: listTodoLight },
  { label: 'Analytics', icon: chartColumn, light: chartColumnBigLight },
  { label: 'Settings', icon: settings, light: settingsLight },
]

/** Navigation · Workspace tabs (segmented horizontal tab menu). */
export function WorkspaceTabs() {
  const [active, setActive] = useState('Inbox')
  const [ref, inView] = useInView<HTMLDivElement>()
  const playing = inView && !prefersReducedMotion()
  return (
    <div ref={ref} className={`ws-tabs${playing ? ' is-playing' : ''}`} role="tablist">
      {tabs.map((t) => (
        <button
          key={t.label}
          role="tab"
          aria-selected={active === t.label}
          className={`ws-tabs__tab${active === t.label ? ' is-active' : ''}`}
          onClick={() => setActive(t.label)}
        >
          <ThemedImg dark={t.icon} light={t.light} width={20} height={20} />
          <span>{t.label}</span>
        </button>
      ))}
    </div>
  )
}
