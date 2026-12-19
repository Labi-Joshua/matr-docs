import type { ReactNode } from 'react'
import { Ap2FilterChipExample } from '../../components/Ap2FilterChipExample'
import filterChipSource from '../../components/Ap2FilterChipExample.tsx?raw'
import { Ap2IconButtonExample } from '../../components/Ap2IconButtonExample'
import iconButtonSource from '../../components/Ap2IconButtonExample.tsx?raw'
import { Ap2IconTileExample } from '../../components/Ap2IconTileExample'
import iconTileSource from '../../components/Ap2IconTileExample.tsx?raw'
import { Ap2NoPathsCardExample } from '../../components/Ap2NoPathsCardExample'
import noPathsSource from '../../components/Ap2NoPathsCardExample.tsx?raw'
import { Ap2NotificationItemExample } from '../../components/Ap2NotificationItemExample'
import notificationItemSource from '../../components/Ap2NotificationItemExample.tsx?raw'
import { Ap2NotificationsPanelExample } from '../../components/Ap2NotificationsPanelExample'
import notificationsPanelSource from '../../components/Ap2NotificationsPanelExample.tsx?raw'
import { Ap2ProfileDropdownExample } from '../../components/Ap2ProfileDropdownExample'
import profileDropdownSource from '../../components/Ap2ProfileDropdownExample.tsx?raw'
import { DocExample, DocPropsTable, DocSource } from '../../components/DocBlocks'
import type { DocProp } from '../../components/DocBlocks'
import './AppShellPartB.css'

const TONES = 'Primary 🟠, Success 🟢, Warning 🟡, Neutral ⚪'

interface SectionProps {
  id: string
  title: string
  lede: string
  children: ReactNode
  props: DocProp[]
  sourceLabel: string
  files: string[]
}

/** One component section: heading, one-line description, live example + code, Figma properties, Source files. */
function Section({ id, title, lede, children, props, sourceLabel, files }: SectionProps) {
  return (
    <section className="docs-section" aria-labelledby={id}>
      <h2 className="docs-h2" id={id}>{title}</h2>
      <p className="docs-p">{lede}</p>
      {children}
      <DocPropsTable props={props} />
      <div className="apb-source">
        <h3 className="docs-h3">Source</h3>
        <DocSource label={sourceLabel} files={files.map((name) => ({ name, path: `docs/components/${name}` }))} />
      </div>
    </section>
  )
}

/** App Shell, part B (Figma frame 40:2265): Icon Button, Profile Dropdown, Notifications Panel, Notification Item, Filter Chip, Icon Tile, No Paths Card. */
export default function AppShellPartB() {
  return (
    <>
      <Section
        id="icon-button"
        title="Icon Button"
        lede="Square top-bar icon button. Unread shows the primary unread dot."
        props={[
          { name: 'Icon', values: 'Instance swap', defaultValue: '—' },
          { name: 'Size', values: '36, 40', defaultValue: '36' },
          { name: 'Unread', values: 'False, True', defaultValue: 'False' },
        ]}
        sourceLabel="Icon Button source"
        files={['Ap2IconButtonExample.tsx', 'Ap2IconButton.tsx', 'Ap2IconButton.css', 'Ap2Icons.tsx']}
      >
        <DocExample code={iconButtonSource} filename="Ap2IconButtonExample.tsx">
          <Ap2IconButtonExample />
        </DocExample>
      </Section>

      <Section
        id="profile-dropdown"
        title="Profile Dropdown"
        lede="Desktop popover under the top-bar avatar, and the panel for the phone drawer."
        props={[
          { name: 'Name', values: 'Text', defaultValue: 'Ada Lovelace' },
          { name: 'Email', values: 'Text', defaultValue: 'ada@example.com' },
          { name: 'Platform', values: 'Desktop, Mobile, Panel', defaultValue: 'Desktop' },
        ]}
        sourceLabel="Profile Dropdown source"
        files={['Ap2ProfileDropdownExample.tsx', 'Ap2ProfileDropdown.tsx', 'Ap2ProfileDropdown.css', 'Ap2Icons.tsx']}
      >
        <DocExample code={profileDropdownSource} filename="Ap2ProfileDropdownExample.tsx">
          <Ap2ProfileDropdownExample />
        </DocExample>
      </Section>

      <Section
        id="notifications-panel"
        title="Notifications Panel"
        lede="Popover on desktop, full screen on mobile web."
        props={[{ name: 'Platform', values: 'Desktop, Mobile', defaultValue: 'Desktop' }]}
        sourceLabel="Notifications Panel source"
        files={[
          'Ap2NotificationsPanelExample.tsx',
          'Ap2NotificationsPanel.tsx',
          'Ap2NotificationsPanel.css',
          'Ap2NotificationItem.tsx',
          'Ap2NotificationItem.css',
          'Ap2FilterChip.tsx',
          'Ap2FilterChip.css',
          'Ap2IconButton.tsx',
          'Ap2IconButton.css',
          'Ap2IconTile.tsx',
          'Ap2Icons.tsx',
        ]}
      >
        <DocExample code={notificationsPanelSource} filename="Ap2NotificationsPanelExample.tsx">
          <Ap2NotificationsPanelExample />
        </DocExample>
      </Section>

      <Section
        id="notification-item"
        title="Notification Item"
        lede="Single notification row. Tone colours the icon disc; Unread adds a fill and dot."
        props={[
          { name: 'Title', values: 'Text', defaultValue: 'Your resource was ap…' },
          { name: 'Body', values: 'Text', defaultValue: '“Figma auto layout g…' },
          { name: 'Time', values: 'Text', defaultValue: '2h ago' },
          { name: 'Icon', values: 'Instance swap', defaultValue: '—' },
          { name: 'Tone', values: TONES, defaultValue: 'Primary 🟠' },
          { name: 'Unread', values: 'True, False', defaultValue: 'True' },
        ]}
        sourceLabel="Notification Item source"
        files={['Ap2NotificationItemExample.tsx', 'Ap2NotificationItem.tsx', 'Ap2NotificationItem.css', 'Ap2IconTile.tsx', 'Ap2Icons.tsx']}
      >
        <DocExample code={notificationItemSource} filename="Ap2NotificationItemExample.tsx" stack>
          <Ap2NotificationItemExample />
        </DocExample>
      </Section>

      <Section
        id="filter-chip"
        title="Filter Chip"
        lede="Pill filter for notification tabs (All, Unread, Submissions)."
        props={[
          { name: 'Label', values: 'Text', defaultValue: 'All' },
          { name: 'State', values: 'Active, Default', defaultValue: 'Active' },
        ]}
        sourceLabel="Filter Chip source"
        files={['Ap2FilterChipExample.tsx', 'Ap2FilterChip.tsx', 'Ap2FilterChip.css']}
      >
        <DocExample code={filterChipSource} filename="Ap2FilterChipExample.tsx">
          <Ap2FilterChipExample />
        </DocExample>
      </Section>

      <Section
        id="icon-tile"
        title="Icon Tile"
        lede="Rounded icon container used for path icons, auth screens and onboarding."
        props={[
          { name: 'Icon', values: 'Instance swap', defaultValue: '—' },
          { name: 'Size', values: '36, 40, 48, 56, 64', defaultValue: '36' },
          { name: 'Tone', values: TONES, defaultValue: 'Primary 🟠' },
        ]}
        sourceLabel="Icon Tile source"
        files={['Ap2IconTileExample.tsx', 'Ap2IconTile.tsx', 'Ap2IconTile.css', 'Ap2Icons.tsx']}
      >
        <DocExample code={iconTileSource} filename="Ap2IconTileExample.tsx">
          <Ap2IconTileExample />
        </DocExample>
      </Section>

      <Section
        id="no-paths-card"
        title="No Paths Card"
        lede="Empty state in Your paths before a learner starts or stars any path."
        props={[
          { name: 'Title', values: 'Text', defaultValue: 'No paths yet' },
          { name: 'Body', values: 'Text', defaultValue: 'Start a path, or sta…' },
          { name: 'Link', values: 'Text', defaultValue: 'Browse paths →' },
          { name: 'Icon', values: 'Instance swap', defaultValue: '—' },
        ]}
        sourceLabel="No Paths Card source"
        files={['Ap2NoPathsCardExample.tsx', 'Ap2NoPathsCard.tsx', 'Ap2NoPathsCard.css', 'Ap2IconTile.tsx', 'Ap2IconTile.css', 'Ap2Icons.tsx']}
      >
        <DocExample code={noPathsSource} filename="Ap2NoPathsCardExample.tsx">
          <Ap2NoPathsCardExample />
        </DocExample>
      </Section>
    </>
  )
}
