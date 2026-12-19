import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import avatar1 from '../../assets/docs/components/table/avatar-1.png'
import avatar2 from '../../assets/docs/components/table/avatar-2.png'
import avatar3 from '../../assets/docs/components/table/avatar-3.png'
import avatar4 from '../../assets/docs/components/table/avatar-4.png'
import chevronLeft from '../../assets/docs/components/table/chevron-left.svg'
import chevronRight from '../../assets/docs/components/table/chevron-right.svg'
import columnsIcon from '../../assets/docs/components/table/columns.svg'
import filterIcon from '../../assets/docs/components/table/filter.svg'
import moreIcon from '../../assets/docs/components/table/more.svg'
import placeholderArt from '../../assets/docs/components/table/placeholder-art.svg'
import placeholderArtLight from '../../assets/docs/components/table/placeholder-art-light.svg'
import searchIcon from '../../assets/docs/components/table/search.svg'
import sortIcon from '../../assets/docs/components/table/sort.svg'
import team1 from '../../assets/docs/components/table/team-1.svg'
import team2 from '../../assets/docs/components/table/team-2.svg'
import team3 from '../../assets/docs/components/table/team-3.svg'
import team4 from '../../assets/docs/components/table/team-4.svg'
import thBuilding from '../../assets/docs/components/table/th-building.svg'
import thCalendar from '../../assets/docs/components/table/th-calendar.svg'
import thMail from '../../assets/docs/components/table/th-mail.svg'
import thShield from '../../assets/docs/components/table/th-shield.svg'
import thUser from '../../assets/docs/components/table/th-user.svg'
import thUsers from '../../assets/docs/components/table/th-users.svg'
import userPlus from '../../assets/docs/components/table/user-plus.svg'
import { ThemedImg } from '../../components/ThemedImg'
import { MaskIcon } from './Icon'
import './TblTable.css'

// ---------------------------------------------------------------------------------------------------------------------
// Table (Figma "Table", "Table Header", "Table Cell"). Everything is drawn at its real size (14px text, 44px rows) and the
// docs preview scales the whole table down to fit (see TblScaleToFit), exactly like Figma's thumbnails.
// ---------------------------------------------------------------------------------------------------------------------

const avatars = [avatar1, avatar2, avatar3, avatar4]

/** Scales its content (drawn at `naturalWidth`) down to the available width. Below `minScale` it scrolls sideways instead. */
export function TblScaleToFit({ children, naturalWidth = 1600, minScale = 0.42 }: { children: ReactNode; naturalWidth?: number; minScale?: number }) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(minScale)
  const [height, setHeight] = useState<number | undefined>(undefined)

  useLayoutEffect(() => {
    const o = outer.current
    const i = inner.current
    if (!o || !i) return
    const measure = () => {
      const s = Math.min(1, Math.max(minScale, o.clientWidth / naturalWidth))
      setScale(s)
      setHeight(i.offsetHeight * s)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(o)
    ro.observe(i)
    return () => ro.disconnect()
  }, [naturalWidth, minScale])

  return (
    <div ref={outer} className="tbl-fit">
      <div className="tbl-fit__box" style={{ width: naturalWidth * scale, height }}>
        <div ref={inner} className="tbl-fit__inner" style={{ width: naturalWidth, transform: `scale(${scale})` }}>
          {children}
        </div>
      </div>
    </div>
  )
}

// ----- small pieces -----

const CheckSvg = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)
const DashSvg = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 8h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
)

interface TblCheckboxProps {
  checked: boolean
  indeterminate?: boolean
  onChange?: (checked: boolean) => void
  label: string
}

/** 20px checkbox (Figma "Checkbox / 20 / Checkbox Only"): a real <input> under a drawn box, so Space and labels work. */
export function TblCheckbox({ checked, indeterminate = false, onChange, label }: TblCheckboxProps) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate
  }, [indeterminate])
  return (
    <label className="tbl-check">
      <input ref={ref} type="checkbox" className="tbl-check__input" checked={checked} aria-label={label} onChange={(e) => onChange?.(e.target.checked)} />
      <span className={`tbl-check__box${checked || indeterminate ? ' is-on' : ''}`} aria-hidden="true">
        {indeterminate ? <DashSvg /> : <CheckSvg />}
      </span>
    </label>
  )
}

const BoxSvg = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
    <path d="m3.3 7 8.7 5 8.7-5" />
    <path d="M12 22V12" />
  </svg>
)
const SortSvg = ({ dir }: { dir: 'none' | 'asc' | 'desc' }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m7 15 5 5 5-5" opacity={dir === 'asc' ? 0.3 : 1} />
    <path d="m7 9 5-5 5 5" opacity={dir === 'desc' ? 0.3 : 1} />
  </svg>
)
const GripSvg = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    {[5, 12, 19].map((y) => (
      <g key={y}>
        <circle cx="9" cy={y} r="1.2" />
        <circle cx="15" cy={y} r="1.2" />
      </g>
    ))}
  </svg>
)

export type TblSort = 'none' | 'asc' | 'desc'

// ----- Table Header -----

export interface TableHeaderProps {
  /** Show the drag handle (Figma "Drag Button"). */
  dragButton?: boolean
  checkbox?: boolean
  leadIcon?: boolean
  /** Replace the default lead icon (Figma "Lead Icon Swap"). */
  leadIconSwap?: ReactNode
  label?: boolean
  labelText?: string
  sortButton?: boolean
  backgroundColor?: 'white' | 'grey'
  /** "header" = icon + label; "checkbox-only" = just the select-all box; "empty" = a blank header cell. */
  type?: 'header' | 'checkbox-only' | 'empty'
  checked?: boolean
  indeterminate?: boolean
  onCheckedChange?: (checked: boolean) => void
  sort?: TblSort
  onSort?: () => void
  className?: string
}

/** Header cell with checkbox, icon, label and sort (Figma "Table Header"). */
export function TableHeader({
  dragButton = true,
  checkbox = true,
  leadIcon = true,
  leadIconSwap,
  label = true,
  labelText = 'Header',
  sortButton = true,
  backgroundColor = 'white',
  type = 'header',
  checked = false,
  indeterminate = false,
  onCheckedChange,
  sort = 'none',
  onSort,
  className = '',
}: TableHeaderProps) {
  const classes = `tbl-th tbl-th--${backgroundColor} ${className}`
  if (type === 'empty') return <div className={classes} aria-hidden="true" />
  if (type === 'checkbox-only') {
    return (
      <div className={`${classes} tbl-th--narrow`}>
        <TblCheckbox checked={checked} indeterminate={indeterminate} onChange={onCheckedChange} label="Select all rows" />
      </div>
    )
  }
  return (
    <div className={classes}>
      {checkbox && <TblCheckbox checked={checked} indeterminate={indeterminate} onChange={onCheckedChange} label="Select all rows" />}
      {leadIcon && <span className="tbl-th__icon">{leadIconSwap ?? <BoxSvg />}</span>}
      {label && <span className="tbl-th__label">{labelText}</span>}
      {sortButton && (
        <button type="button" className="tbl-iconbtn" aria-label={`Sort by ${labelText}`} onClick={onSort}>
          <SortSvg dir={sort} />
        </button>
      )}
      {dragButton && (
        <button type="button" className="tbl-iconbtn" aria-label={`Reorder ${labelText} column`}>
          <GripSvg />
        </button>
      )}
    </div>
  )
}

// ----- Table Cell -----

export type TableCellVariant =
  | 'text-primary'
  | 'text-secondary'
  | 'text-double-line'
  | 'avatar-text-primary'
  | 'avatar-text-secondary'
  | 'avatar-large-text-double-line'
  | 'avatar-group'
  | 'badge'
  | 'button'

export interface TableCellProps {
  variant?: TableCellVariant
  userName?: string
  descriptionText?: string
  text?: string
  /** Replace the default icon (Figma "Icon Swap"). */
  iconSwap?: ReactNode
  state?: 'default' | 'hover' | 'selected'
  /** Which of the 4 sample portraits to use. */
  avatarIndex?: number
  className?: string
}

/** Body cell for text, avatars, badges and buttons, in Default, Hover and Selected states (Figma "Table Cell"). */
export function TableCell({
  variant = 'text-double-line',
  userName = 'User Name',
  descriptionText = 'Description',
  text = 'Text',
  iconSwap,
  state = 'default',
  avatarIndex = 0,
  className = '',
}: TableCellProps) {
  const classes = `tbl-td tbl-td--${state} ${className}`
  const portrait = avatars[avatarIndex % avatars.length]
  switch (variant) {
    case 'text-primary':
      return <div className={classes}><span className="tbl-td__text tbl-td__text--strong">{text}</span></div>
    case 'text-secondary':
      return <div className={classes}><span className="tbl-td__text tbl-td__text--soft">{text}</span></div>
    case 'avatar-text-primary':
      return (
        <div className={classes}>
          <img className="tbl-avatar" src={portrait} alt="" width={24} height={24} />
          <span className="tbl-td__text tbl-td__text--strong">{userName}</span>
        </div>
      )
    case 'avatar-text-secondary':
      return (
        <div className={classes}>
          <img className="tbl-avatar" src={portrait} alt="" width={24} height={24} />
          <span className="tbl-td__text">{userName}</span>
        </div>
      )
    case 'avatar-large-text-double-line':
      return (
        <div className={`${classes} tbl-td--tall`}>
          <img className="tbl-avatar tbl-avatar--lg" src={portrait} alt="" width={32} height={32} />
          <span className="tbl-td__stack">
            <span className="tbl-td__text tbl-td__text--strong">{userName}</span>
            <span className="tbl-td__sub">{descriptionText}</span>
          </span>
        </div>
      )
    case 'avatar-group':
      return (
        <div className={classes}>
          <span className="tbl-group" role="img" aria-label="Four people and 9 more">
            {avatars.map((a, i) => (
              <img key={i} className="tbl-avatar tbl-avatar--ring" src={a} alt="" width={20} height={20} />
            ))}
            <span className="tbl-avatar tbl-avatar--ring tbl-avatar--more">+9</span>
          </span>
        </div>
      )
    case 'badge':
      return <div className={classes}><TblBadge tone="lightBlue">{text}</TblBadge></div>
    case 'button':
      return (
        <div className={classes}>
          <button type="button" className="tbl-btn">{iconSwap}{text}</button>
        </div>
      )
    default:
      return (
        <div className={classes}>
          <span className="tbl-td__stack">
            <span className="tbl-td__text tbl-td__text--strong">{userName}</span>
            <span className="tbl-td__sub">{descriptionText}</span>
          </span>
        </div>
      )
  }
}

export type TblTone = 'lightBlue' | 'blue' | 'orchid' | 'rose' | 'green' | 'amber'

/** Status pill with a dot (Figma "Badge"). */
export function TblBadge({ tone, children }: { tone: TblTone; children: ReactNode }) {
  return (
    <span className={`tbl-badge tbl-badge--${tone}`}>
      <span className="tbl-badge__dot" aria-hidden="true" />
      {children}
    </span>
  )
}

// ----- Data -----

interface Person {
  id: string
  name: string
  email: string
  team: 'Growth Guild' | 'Core Infra' | 'People Ops' | 'UI Systems'
  role: string
  department: 'Marketing' | 'Engineering' | 'Human Resource' | 'Design'
  joined: string
  joinedAt: string
}

const teamLogo: Record<Person['team'], string> = { 'Growth Guild': team1, 'Core Infra': team2, 'People Ops': team3, 'UI Systems': team4 }
const deptTone: Record<Person['department'], TblTone> = { Marketing: 'lightBlue', Engineering: 'blue', 'Human Resource': 'orchid', Design: 'rose' }

const people: Person[] = [
  { id: 'liam', name: 'Liam Smith', email: 'liam.smith@bluewave.com', team: 'Growth Guild', role: 'Marketing Specialist', department: 'Marketing', joined: 'Jan 12, 2024', joinedAt: '2024-01-12' },
  { id: 'olivia', name: 'Olivia Brown', email: 'olivia.brown@greenfield.org', team: 'Core Infra', role: 'Back-End Developer', department: 'Engineering', joined: 'Feb 03, 2024', joinedAt: '2024-02-03' },
  { id: 'noah', name: 'Noah Jones', email: 'noah.jones@redcloud.net', team: 'People Ops', role: 'Social Media Manager', department: 'Human Resource', joined: 'Mar 18, 2024', joinedAt: '2024-03-18' },
  { id: 'emma', name: 'Emma Davis', email: 'emma.davis@yellowsky.com', team: 'UI Systems', role: 'Product Designer', department: 'Design', joined: 'Jul 22, 2024', joinedAt: '2024-07-22' },
  { id: 'ava', name: 'Ava miller', email: 'ava.miller@whiteshore.co', team: 'Growth Guild', role: 'Data Analyst', department: 'Engineering', joined: 'Apr 22, 2025', joinedAt: '2025-04-22' },
  { id: 'isabella', name: 'Isabella Moore', email: 'isabella.moore@purpleleaf.com', team: 'Core Infra', role: 'Project Manager', department: 'Design', joined: 'May 22, 2025', joinedAt: '2025-05-22' },
  { id: 'jack', name: 'Jack Taylor', email: 'jack.taylor@blackriver.io', team: 'UI Systems', role: 'Data Analyst', department: 'Marketing', joined: 'May 30, 2025', joinedAt: '2025-05-30' },
  { id: 'mason', name: 'Mason Anderson', email: 'mason.anderson@greyhill.org', team: 'People Ops', role: 'Quality Assurance Tester', department: 'Engineering', joined: 'Jun 16, 2025', joinedAt: '2025-06-16' },
  { id: 'charlotte', name: 'Charlotte Thomas', email: 'charlotte.thomas@orangevale.com', team: 'Core Infra', role: 'UX Researcher', department: 'Design', joined: 'Sep 14, 2025', joinedAt: '2025-09-14' },
  { id: 'lucas', name: 'Lucas Jackson', email: 'lucas.jackson@pinkstar.net', team: 'Growth Guild', role: 'Sales Executive', department: 'Human Resource', joined: 'Jan 14, 2026', joinedAt: '2026-01-14' },
  { id: 'mia', name: 'Mia White', email: 'mia.white@bluespring.com', team: 'UI Systems', role: 'Content Strategist', department: 'Marketing', joined: 'Jan 22, 2026', joinedAt: '2026-01-22' },
  { id: 'elijah', name: 'Elijah Harris', email: 'elijah.harris@goldenfield.org', team: 'People Ops', role: 'Customer Support Rep', department: 'Human Resource', joined: 'Feb 14, 2026', joinedAt: '2026-02-14' },
]

interface UploadedFile {
  id: string
  name: string
  size: string
  sizeBytes: number
  type: string
  by: string
  uploaded: string
  uploadedAt: string
  status: 'Ready' | 'Processing' | 'Failed'
}

const files: UploadedFile[] = [
  { id: 'f1', name: 'brand-guidelines.pdf', size: '4.2 MB', sizeBytes: 4200, type: 'PDF', by: 'Olivia Brown', uploaded: 'Feb 03, 2026', uploadedAt: '2026-02-03', status: 'Ready' },
  { id: 'f2', name: 'onboarding-flow.fig', size: '18.6 MB', sizeBytes: 18600, type: 'Figma', by: 'Emma Davis', uploaded: 'Feb 05, 2026', uploadedAt: '2026-02-05', status: 'Ready' },
  { id: 'f3', name: 'q1-report.xlsx', size: '1.1 MB', sizeBytes: 1100, type: 'Spreadsheet', by: 'Ava miller', uploaded: 'Feb 07, 2026', uploadedAt: '2026-02-07', status: 'Processing' },
  { id: 'f4', name: 'hero-illustration.png', size: '860 KB', sizeBytes: 860, type: 'Image', by: 'Isabella Moore', uploaded: 'Feb 09, 2026', uploadedAt: '2026-02-09', status: 'Ready' },
  { id: 'f5', name: 'interviews-notes.docx', size: '240 KB', sizeBytes: 240, type: 'Document', by: 'Charlotte Thomas', uploaded: 'Feb 11, 2026', uploadedAt: '2026-02-11', status: 'Failed' },
  { id: 'f6', name: 'release-demo.mp4', size: '64.8 MB', sizeBytes: 64800, type: 'Video', by: 'Jack Taylor', uploaded: 'Feb 12, 2026', uploadedAt: '2026-02-12', status: 'Ready' },
]
const statusTone: Record<UploadedFile['status'], TblTone> = { Ready: 'green', Processing: 'amber', Failed: 'rose' }
const portraitFor = (name: string) => avatars[(name.charCodeAt(0) + name.length) % avatars.length]

// ----- Table -----

export type TableVariant = 'empty' | 'team-directory' | 'files-uploaded'

export interface TableProps {
  variant?: TableVariant
  /** Show the title row ("true" shows the variant's default title; pass text to override). */
  title?: boolean | string
  /** Show the Previous / range / Next row. */
  pagination?: boolean
  /** Replace the table body (Figma "Slot"). */
  slot?: ReactNode
  className?: string
}

type PersonKey = 'name' | 'email' | 'team' | 'role' | 'department' | 'joinedAt'
type FileKey = 'name' | 'size' | 'type' | 'by' | 'uploadedAt' | 'status'

function Toolbar({ variant, query, onQuery }: { variant: TableVariant; query: string; onQuery: (q: string) => void }) {
  const cta = variant === 'team-directory' ? 'Invite Users' : variant === 'files-uploaded' ? 'Upload' : 'Create'
  const ctaIcon = variant === 'team-directory' ? userPlus : null
  const ghost = (icon: string, text: string) => (
    <button type="button" className="tbl-btn tbl-btn--outline">
      <MaskIcon src={icon} size={20} />
      {text}
    </button>
  )
  return (
    <div className="tbl__controls">
      <div className="tbl__controls-group">
        {ghost(filterIcon, 'Filter')}
        {variant === 'empty' ? ghost(sortIcon, 'Sort') : ghost(columnsIcon, 'Columns')}
        {variant === 'empty' ? ghost(columnsIcon, 'Columns') : ghost(sortIcon, 'Sort')}
      </div>
      <div className="tbl__controls-group">
        <label className="tbl-search">
          <MaskIcon src={searchIcon} size={20} />
          <input type="search" placeholder="Search" aria-label="Search table" value={query} onChange={(e) => onQuery(e.target.value)} />
        </label>
        <button type="button" className="tbl-btn tbl-btn--primary">
          {ctaIcon ? <MaskIcon src={ctaIcon} size={20} /> : <span className="tbl-plus" aria-hidden="true">+</span>}
          {cta}
        </button>
        <button type="button" className="tbl-btn tbl-btn--outline tbl-btn--icon" aria-label="More actions">
          <MaskIcon src={moreIcon} size={20} />
        </button>
      </div>
    </div>
  )
}

function Pagination({ total }: { total: number }) {
  return (
    <nav className="tbl__pager" aria-label="Table pagination">
      <button type="button" className="tbl-btn tbl-btn--outline">
        <MaskIcon src={chevronLeft} size={20} />
        Previous
      </button>
      <span className="tbl__range">1-{Math.min(50, total)} of {total}</span>
      <button type="button" className="tbl-btn tbl-btn--outline">
        Next
        <MaskIcon src={chevronRight} size={20} />
      </button>
    </nav>
  )
}

/** Empty, team directory and uploaded-files tables, built from header and cell parts (Figma "Table"). */
export function Table({ variant = 'empty', title = true, pagination = true, slot, className = '' }: TableProps) {
  const uid = useId()
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<string[]>(variant === 'team-directory' ? ['olivia'] : [])
  const [personSort, setPersonSort] = useState<{ key: PersonKey; dir: TblSort }>({ key: 'name', dir: 'none' })
  const [fileSort, setFileSort] = useState<{ key: FileKey; dir: TblSort }>({ key: 'name', dir: 'none' })

  const titleText = typeof title === 'string' ? title : variant === 'team-directory' ? 'Team Directory' : variant === 'files-uploaded' ? 'Uploaded Files' : 'Table Title'

  const q = query.trim().toLowerCase()
  const peopleRows = useMemo(() => {
    const rows = people.filter((p) => !q || [p.name, p.email, p.team, p.role, p.department, p.joined].some((v) => v.toLowerCase().includes(q)))
    if (personSort.dir === 'none') return rows
    const k = personSort.key
    return [...rows].sort((a, b) => (a[k] < b[k] ? -1 : a[k] > b[k] ? 1 : 0) * (personSort.dir === 'asc' ? 1 : -1))
  }, [q, personSort])
  const fileRows = useMemo(() => {
    const rows = files.filter((f) => !q || [f.name, f.type, f.by, f.status, f.uploaded].some((v) => v.toLowerCase().includes(q)))
    if (fileSort.dir === 'none') return rows
    const k = fileSort.key === 'size' ? 'sizeBytes' : fileSort.key
    return [...rows].sort((a, b) => (a[k] < b[k] ? -1 : a[k] > b[k] ? 1 : 0) * (fileSort.dir === 'asc' ? 1 : -1))
  }, [q, fileSort])

  const rowIds = variant === 'team-directory' ? peopleRows.map((p) => p.id) : fileRows.map((f) => f.id)
  const allSelected = rowIds.length > 0 && rowIds.every((id) => selected.includes(id))
  const someSelected = rowIds.some((id) => selected.includes(id))
  const toggleAll = (on: boolean) => setSelected((s) => (on ? [...new Set([...s, ...rowIds])] : s.filter((id) => !rowIds.includes(id))))
  const toggleOne = (id: string, on: boolean) => setSelected((s) => (on ? [...s, id] : s.filter((x) => x !== id)))
  const next = (d: TblSort): TblSort => (d === 'none' ? 'asc' : d === 'asc' ? 'desc' : 'none')

  const ariaSort = (cur: TblSort): 'ascending' | 'descending' | 'none' => (cur === 'asc' ? 'ascending' : cur === 'desc' ? 'descending' : 'none')

  const personCols: { key: PersonKey; label: string; icon: string; cls: string }[] = [
    { key: 'name', label: 'User', icon: thUser, cls: 'c-user' },
    { key: 'email', label: 'Email', icon: thMail, cls: 'c-email' },
    { key: 'team', label: 'Team Name', icon: thUsers, cls: 'c-team' },
    { key: 'role', label: 'Role', icon: thShield, cls: 'c-role' },
    { key: 'department', label: 'Department', icon: thBuilding, cls: 'c-dept' },
    { key: 'joinedAt', label: 'Join Date', icon: thCalendar, cls: 'c-date' },
  ]
  const fileCols: { key: FileKey; label: string; icon: string; cls: string }[] = [
    { key: 'name', label: 'File name', icon: thUser, cls: 'c-user' },
    { key: 'size', label: 'Size', icon: thBuilding, cls: 'c-email' },
    { key: 'type', label: 'Type', icon: thShield, cls: 'c-team' },
    { key: 'by', label: 'Uploaded by', icon: thUsers, cls: 'c-role' },
    { key: 'uploadedAt', label: 'Uploaded', icon: thCalendar, cls: 'c-dept' },
    { key: 'status', label: 'Status', icon: thMail, cls: 'c-date' },
  ]

  const headCell = (col: { key: string; label: string; icon: string; cls: string }, cur: TblSort, onSort: () => void) => (
    <th key={col.key} scope="col" className={`tbl-table__th ${col.cls}`} aria-sort={ariaSort(cur)}>
      <button type="button" className="tbl-th-btn" onClick={onSort}>
        <MaskIcon src={col.icon} size={20} />
        <span>{col.label}</span>
        <span className={`tbl-th-btn__sort${cur !== 'none' ? ' is-active' : ''}`}><SortSvg dir={cur} /></span>
      </button>
    </th>
  )

  const showTable = variant !== 'empty' && !slot

  return (
    <section className={`tbl ${className}`} aria-labelledby={titleText && title ? `${uid}-title` : undefined}>
      {title && <h3 id={`${uid}-title`} className="tbl__title">{titleText}</h3>}
      <Toolbar variant={variant} query={query} onQuery={setQuery} />
      <div className="tbl__slot">
        {slot ? (
          slot
        ) : variant === 'empty' ? (
          <div className="tbl-empty">
            <ThemedImg dark={placeholderArt} light={placeholderArtLight} alt="" width={128} height={56} className="tbl-empty__art" />
            <div className="tbl-empty__copy">
              <p className="tbl-empty__title">No Data Yet</p>
              <p className="tbl-empty__text">You don’t have any projects yet. Create your first one to get started</p>
            </div>
            <button type="button" className="tbl-btn tbl-btn--primary">Create Project</button>
          </div>
        ) : null}
        {showTable && variant === 'team-directory' && (
          <table className="tbl-table">
            <caption className="tbl-sr">{titleText}</caption>
            <thead>
              <tr>
                <th scope="col" className="tbl-table__th c-check">
                  <TblCheckbox checked={allSelected} indeterminate={someSelected && !allSelected} onChange={toggleAll} label="Select all rows" />
                </th>
                {personCols.map((c) => headCell(c, personSort.key === c.key ? personSort.dir : 'none', () => setPersonSort({ key: c.key, dir: personSort.key === c.key ? next(personSort.dir) : 'asc' })))}
              </tr>
            </thead>
            <tbody>
              {peopleRows.map((p, i) => {
                const on = selected.includes(p.id)
                return (
                  <tr key={p.id} className={on ? 'is-selected' : undefined} aria-selected={on}>
                    <td className="tbl-table__td c-check">
                      <TblCheckbox checked={on} onChange={(v) => toggleOne(p.id, v)} label={`Select ${p.name}`} />
                    </td>
                    <td className="tbl-table__td c-user">
                      <span className="tbl-cell"><img className="tbl-avatar" src={avatars[i % avatars.length]} alt="" width={24} height={24} /><span className="tbl-td__text tbl-td__text--strong">{p.name}</span></span>
                    </td>
                    <td className="tbl-table__td c-email"><span className="tbl-td__text tbl-td__text--soft">{p.email}</span></td>
                    <td className="tbl-table__td c-team">
                      <span className="tbl-cell"><img className="tbl-teamlogo" src={teamLogo[p.team]} alt="" width={24} height={24} /><span className="tbl-td__text tbl-td__text--strong">{p.team}</span></span>
                    </td>
                    <td className="tbl-table__td c-role"><span className="tbl-td__text tbl-td__text--soft">{p.role}</span></td>
                    <td className="tbl-table__td c-dept"><TblBadge tone={deptTone[p.department]}>{p.department}</TblBadge></td>
                    <td className="tbl-table__td c-date"><span className="tbl-td__text tbl-td__text--soft">{p.joined}</span></td>
                  </tr>
                )
              })}
              {peopleRows.length === 0 && (
                <tr><td className="tbl-table__td tbl-table__none" colSpan={7}>No people match “{query}”.</td></tr>
              )}
            </tbody>
          </table>
        )}
        {showTable && variant === 'files-uploaded' && (
          <table className="tbl-table">
            <caption className="tbl-sr">{titleText}</caption>
            <thead>
              <tr>
                <th scope="col" className="tbl-table__th c-check">
                  <TblCheckbox checked={allSelected} indeterminate={someSelected && !allSelected} onChange={toggleAll} label="Select all rows" />
                </th>
                {fileCols.map((c) => headCell(c, fileSort.key === c.key ? fileSort.dir : 'none', () => setFileSort({ key: c.key, dir: fileSort.key === c.key ? next(fileSort.dir) : 'asc' })))}
              </tr>
            </thead>
            <tbody>
              {fileRows.map((f) => {
                const on = selected.includes(f.id)
                return (
                  <tr key={f.id} className={on ? 'is-selected' : undefined} aria-selected={on}>
                    <td className="tbl-table__td c-check">
                      <TblCheckbox checked={on} onChange={(v) => toggleOne(f.id, v)} label={`Select ${f.name}`} />
                    </td>
                    <td className="tbl-table__td c-user">
                      <span className="tbl-cell"><span className="tbl-file" aria-hidden="true">{f.type.slice(0, 3).toUpperCase()}</span><span className="tbl-td__text tbl-td__text--strong">{f.name}</span></span>
                    </td>
                    <td className="tbl-table__td c-email"><span className="tbl-td__text tbl-td__text--soft">{f.size}</span></td>
                    <td className="tbl-table__td c-team"><span className="tbl-td__text tbl-td__text--soft">{f.type}</span></td>
                    <td className="tbl-table__td c-role">
                      <span className="tbl-cell"><img className="tbl-avatar" src={portraitFor(f.by)} alt="" width={24} height={24} /><span className="tbl-td__text tbl-td__text--strong">{f.by}</span></span>
                    </td>
                    <td className="tbl-table__td c-dept"><span className="tbl-td__text tbl-td__text--soft">{f.uploaded}</span></td>
                    <td className="tbl-table__td c-date"><TblBadge tone={statusTone[f.status]}>{f.status}</TblBadge></td>
                  </tr>
                )
              })}
              {fileRows.length === 0 && (
                <tr><td className="tbl-table__td tbl-table__none" colSpan={7}>No files match “{query}”.</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
      {pagination && <Pagination total={200} />}
    </section>
  )
}
