import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { DragEvent } from 'react'
import avatarUser from '../../assets/docs/components/file-upload/avatar-user.svg'
import './FupParts.css'

// Live File Upload demos for the docs: Area (drag-and-drop zone), Input (compact field), Card (a file being uploaded,
// uploaded or failed) and Avatar. Uploads are simulated in the browser: files are read, validated and shown with progress.

const FUP_MAX_BYTES = 10 * 1024 * 1024
const ALLOWED = ['pdf', 'png', 'docx']

const ICONS = {
  upload: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </>
  ),
  x: (
    <>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </>
  ),
  file: (
    <>
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
    </>
  ),
  cloud: (
    <>
      <path d="M12 13v8" />
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <path d="m8 17 4-4 4 4" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4" />
      <path d="M12 8h.01" />
    </>
  ),
  alert: (
    <>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" x2="12" y1="8" y2="12" />
      <line x1="12" x2="12.01" y1="16" y2="16" />
    </>
  ),
} as const

export type FupIconName = keyof typeof ICONS

export function FupIcon({ name, size = 20 }: { name: FupIconName; size?: number }) {
  return (
    <svg
      className="fup-icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  )
}

const extOf = (name: string) => (name.split('.').pop() ?? '').toLowerCase()
const BADGE: Record<string, { label: string; color: string }> = {
  pdf: { label: 'PDF', color: '#f53d3d' },
  docx: { label: 'DOC', color: '#4755eb' },
  doc: { label: 'DOC', color: '#4755eb' },
  png: { label: 'PNG', color: '#803df5' },
  jpg: { label: 'JPG', color: '#803df5' },
  jpeg: { label: 'JPG', color: '#803df5' },
}

/** Figma "File Format Icon": a 28px document with a folded corner and a coloured type badge. */
export function FupFileIcon({ name }: { name: string }) {
  const badge = BADGE[extOf(name)] ?? { label: extOf(name).slice(0, 3).toUpperCase() || 'FILE', color: '#717784' }
  return (
    <span className="fup-fileicon" aria-hidden="true">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path
          d="M10.03 0h8.2L26.83 8.595V23.8A4.2 4.2 0 0 1 22.63 28h-12.6a4.2 4.2 0 0 1-4.2-4.2V4.2A4.2 4.2 0 0 1 10.03 0Z"
          style={{ fill: 'var(--bg-fill2)' }}
        />
        <path d="M18.23 0 26.83 8.595H20.56A2.333 2.333 0 0 1 18.23 6.262V0Z" style={{ fill: 'var(--bg-fill3)' }} />
      </svg>
      <span className="fup-fileicon__badge" style={{ background: badge.color }}>
        {badge.label}
      </span>
    </span>
  )
}

const formatBytes = (n: number) => (n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1).replace(/\.0$/, '')} MB` : `${Math.max(1, Math.round(n / 1024))} KB`)

// ---------------------------------------------------------------- Card

export type FupCardState = 'uploading' | 'uploaded' | 'error'

interface FupCardProps {
  fileName?: string
  /** Text next to the name in the simplified layout, e.g. "5 / 10 MB". */
  simpleSize?: string
  /** Text in the full layout, e.g. "5 MB / 10 MB". */
  size?: string
  simplified?: boolean
  state?: FupCardState
  /** 0–100, used while uploading. */
  progress?: number
  /** Short error line for the error state. */
  message?: string
  onRemove?: () => void
}

const STATUS: Record<FupCardState, { text: string; icon: FupIconName }> = {
  uploading: { text: 'Uploading...', icon: 'cloud' },
  uploaded: { text: 'Uploaded', icon: 'check' },
  error: { text: 'Upload failed', icon: 'alert' },
}

/** Figma "File Upload / Card": a file being uploaded, uploaded or failed. */
export function FupCard({
  fileName = 'File Attachment.pdf',
  size = '5 MB / 10 MB',
  simpleSize = '5 / 10 MB',
  simplified = false,
  state = 'uploading',
  progress = 50,
  message,
  onRemove,
}: FupCardProps) {
  const pct = state === 'uploaded' ? 100 : state === 'error' ? 100 : progress
  const status = STATUS[state]
  const remove = (
    <button type="button" className="fup-card__x" aria-label={`Remove ${fileName}`} onClick={onRemove}>
      <FupIcon name="x" size={16} />
    </button>
  )
  const bar = (
    <div className="fup-bar" role="progressbar" aria-label={`${fileName} upload`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}>
      <div className="fup-bar__fill" style={{ width: `${pct}%` }} />
    </div>
  )

  if (simplified) {
    return (
      <div className={`fup-card fup-card--simple fup-card--${state}`}>
        <FupFileIcon name={fileName} />
        <div className="fup-card__col">
          <div className="fup-card__row">
            <p className="fup-card__name">{fileName}</p>
            <p className="fup-card__size">{state === 'error' ? 'Failed' : simpleSize}</p>
            {remove}
          </div>
          {state !== 'uploaded' && bar}
          {state === 'error' && message && <p className="fup-card__error" role="alert">{message}</p>}
        </div>
      </div>
    )
  }

  return (
    <div className={`fup-card fup-card--${state}`}>
      <div className="fup-card__infos">
        <FupFileIcon name={fileName} />
        <div className="fup-card__title">
          <p className="fup-card__name">{fileName}</p>
          <div className="fup-card__meta">
            <span className="fup-card__size">{size}</span>
            <span className="fup-card__rule" aria-hidden="true" />
            <span className="fup-card__status">
              <FupIcon name={status.icon} size={14} />
              {state === 'error' && message ? message : status.text}
            </span>
          </div>
        </div>
        {remove}
      </div>
      {state !== 'uploaded' && bar}
    </div>
  )
}

// ---------------------------------------------------------------- Area

interface UploadItem {
  id: number
  name: string
  bytes: number
  state: FupCardState
  progress: number
  message?: string
}

interface FupAreaProps {
  label?: boolean
  labelText?: string
  description?: boolean
  requiredIndicator?: boolean
  subLabel?: boolean
  infoIconLabel?: boolean
  infoIconHint?: boolean
  hint?: string
  /** Render the drag-over look (the second Figma example); real dragging also toggles it. */
  highlighted?: boolean
  /** Show the uploaded file cards under the zone once files are added. */
  showUploadedCards?: boolean
}

let nextId = 1

/** Drag-and-drop zone + file queue with simulated progress; validates type (PDF, PNG, DOCX) and size (10 MB). */
export function FupArea({
  label = true,
  labelText = 'Upload File',
  description = true,
  requiredIndicator = false,
  subLabel = false,
  infoIconLabel = false,
  infoIconHint = true,
  hint,
  highlighted = false,
  showUploadedCards = true,
}: FupAreaProps) {
  const uid = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)
  const [items, setItems] = useState<UploadItem[]>([])
  const [announce, setAnnounce] = useState('')
  const timers = useRef(new Map<number, number>())

  useEffect(() => {
    const t = timers.current
    return () => {
      t.forEach((id) => window.clearInterval(id))
      t.clear()
    }
  }, [])

  const run = useCallback((id: number) => {
    const tick = window.setInterval(() => {
      setItems((cur) =>
        cur.map((it) => {
          if (it.id !== id || it.state !== 'uploading') return it
          const progress = Math.min(100, it.progress + 6 + Math.random() * 12)
          return progress >= 100 ? { ...it, progress: 100, state: 'uploaded' } : { ...it, progress }
        }),
      )
    }, 140)
    timers.current.set(id, tick)
  }, [])

  // Stop a timer once its item finishes or is removed.
  useEffect(() => {
    timers.current.forEach((tick, id) => {
      const it = items.find((x) => x.id === id)
      if (!it || it.state !== 'uploading') {
        window.clearInterval(tick)
        timers.current.delete(id)
      }
    })
  }, [items])

  const add = (list: FileList | null) => {
    if (!list || !list.length) return
    const next: UploadItem[] = []
    let rejected = 0
    Array.from(list).forEach((f) => {
      const id = nextId++
      if (!ALLOWED.includes(extOf(f.name))) {
        rejected++
        next.push({ id, name: f.name, bytes: f.size, state: 'error', progress: 100, message: 'Use PDF, PNG or DOCX' })
      } else if (f.size > FUP_MAX_BYTES) {
        rejected++
        next.push({ id, name: f.name, bytes: f.size, state: 'error', progress: 100, message: 'Larger than 10 MB' })
      } else {
        next.push({ id, name: f.name, bytes: f.size, state: 'uploading', progress: 4 })
      }
    })
    setItems((cur) => [...cur, ...next])
    next.filter((n) => n.state === 'uploading').forEach((n) => run(n.id))
    const ok = next.length - rejected
    setAnnounce(`${ok} file${ok === 1 ? '' : 's'} added${rejected ? `, ${rejected} rejected` : ''}`)
    if (inputRef.current) inputRef.current.value = ''
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setOver(false)
    add(e.dataTransfer.files)
  }
  const onDragOver = (e: DragEvent) => {
    e.preventDefault()
    setOver(true)
  }

  const remove = (id: number) => {
    const t = timers.current.get(id)
    if (t) window.clearInterval(t)
    timers.current.delete(id)
    setItems((cur) => cur.filter((x) => x.id !== id))
  }

  return (
    <div className="fup-area">
      <div className="fup-area__card">
        {label && (
          <div className="fup-area__label">
            <label htmlFor={`${uid}-file`} className="fup-area__labeltext">
              {labelText}
            </label>
            {requiredIndicator && <span className="fup-area__req" aria-hidden="true">*</span>}
            {subLabel && <span className="fup-area__sub">(optional)</span>}
            {infoIconLabel && (
              <span className="fup-area__info" title="More information">
                <FupIcon name="info" size={14} />
              </span>
            )}
          </div>
        )}
        <div
          className={`fup-area__frame${over || highlighted ? ' is-over' : ''}`}
          onDragOver={onDragOver}
          onDragLeave={() => setOver(false)}
          onDrop={onDrop}
          onClick={() => inputRef.current?.click()}
        >
          <span className="fup-area__iconbox">
            <FupIcon name="upload" />
          </span>
          {description && (
            <div className="fup-area__text">
              <p className="fup-area__title">Drag and drop files here</p>
              <p className="fup-area__desc">PDF, PNG or DOCX (max. 10 MB)</p>
            </div>
          )}
          <button
            type="button"
            className="fup-btn"
            onClick={(e) => {
              e.stopPropagation()
              inputRef.current?.click()
            }}
          >
            Browse Files
          </button>
          <input
            ref={inputRef}
            id={`${uid}-file`}
            className="fup-sr"
            type="file"
            multiple
            accept=".pdf,.png,.docx"
            onChange={(e) => add(e.target.files)}
            onClick={(e) => e.stopPropagation()}
            aria-describedby={hint ? `${uid}-hint` : undefined}
          />
        </div>
        {hint && (
          <p id={`${uid}-hint`} className="fup-area__hint">
            {infoIconHint && <FupIcon name="info" size={14} />}
            {hint}
          </p>
        )}
      </div>
      {showUploadedCards && items.length > 0 && (
        <ul className="fup-area__list">
          {items.map((it) => (
            <li key={it.id}>
              <FupCard
                fileName={it.name}
                size={`${formatBytes(Math.round((it.bytes * it.progress) / 100))} / ${formatBytes(it.bytes)}`}
                simpleSize={formatBytes(it.bytes)}
                state={it.state}
                progress={it.progress}
                message={it.message}
                simplified
                onRemove={() => remove(it.id)}
              />
            </li>
          ))}
        </ul>
      )}
      <p className="fup-sr" role="status" aria-live="polite">
        {announce}
      </p>
    </div>
  )
}

// ---------------------------------------------------------------- Input

export type FupInputVariant = 'default' | 'drag-drop' | 'with-browse-button'

/** Compact field: native-style "Choose File" button, or a drop field with a trailing Browse button. */
export function FupInput({ variant = 'default', labelText = 'Upload File' }: { variant?: FupInputVariant; labelText?: string }) {
  const uid = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [name, setName] = useState('')
  const [over, setOver] = useState(false)
  const open = () => inputRef.current?.click()
  const take = (list: FileList | null) => setName(list && list[0] ? list[0].name : '')

  const placeholder = variant === 'drag-drop' ? 'Drop file here...' : 'No file chosen'
  const text = <span className={`fup-field__text${name ? ' has-file' : ''}`}>{name || placeholder}</span>

  return (
    <div className="fup-field">
      <label htmlFor={`${uid}-file`} className="fup-field__label">
        {labelText}
      </label>
      <div
        className={`fup-field__base${over ? ' is-over' : ''}`}
        onDragOver={(e) => {
          if (variant !== 'default') {
            e.preventDefault()
            setOver(true)
          }
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          if (variant === 'default') return
          e.preventDefault()
          setOver(false)
          take(e.dataTransfer.files)
        }}
      >
        {variant === 'default' && (
          <button type="button" className="fup-field__seg fup-field__seg--btn" onClick={open}>
            Choose File
          </button>
        )}
        <div className="fup-field__seg fup-field__seg--main">
          {variant === 'drag-drop' && <FupIcon name="file" />}
          {text}
        </div>
        {variant !== 'default' && (
          <button type="button" className="fup-field__seg fup-field__seg--btn fup-field__seg--trail" onClick={open}>
            Browse
          </button>
        )}
        <input ref={inputRef} id={`${uid}-file`} className="fup-sr" type="file" onChange={(e) => take(e.target.files)} />
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- Avatar

export type FupAvatarVariant = 'user-avatar' | 'company'

interface FupAvatarProps {
  label?: string
  description?: string
  variant?: FupAvatarVariant
  detailed?: boolean
  state?: 'empty' | 'uploaded'
}

const MAX_AVATAR = 5 * 1024 * 1024

/** Avatar uploader: 48px avatar (initials or image), title, hint and an Upload button that previews the chosen image. */
export function FupAvatar({
  label = 'Upload Image',
  description = 'Preferred size 1:1, up to 5MB',
  variant = 'user-avatar',
  detailed = true,
  state = 'empty',
}: FupAvatarProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [src, setSrc] = useState<string | null>(null)
  const [error, setError] = useState('')
  const objectUrl = useRef<string | null>(null)

  useEffect(() => () => {
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current)
  }, [])

  const choose = (file?: File) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return setError('Choose an image file')
    if (file.size > MAX_AVATAR) return setError('Image is larger than 5MB')
    setError('')
    if (objectUrl.current) URL.revokeObjectURL(objectUrl.current)
    objectUrl.current = URL.createObjectURL(file)
    setSrc(objectUrl.current)
  }

  const shown = src ?? (state === 'uploaded' ? avatarUser : null)
  const initials = variant === 'company' ? 'Co' : 'AB'

  return (
    <div className="fup-avatar">
      <span className={`fup-avatar__pic${variant === 'company' ? ' is-company' : ''}`}>
        {shown ? <img src={shown} alt="" width={48} height={48} /> : <span className="fup-avatar__fallback">{initials}</span>}
      </span>
      <div className="fup-avatar__body">
        <div className="fup-avatar__text">
          <p className="fup-avatar__label">{label}</p>
          {detailed && <p className="fup-avatar__desc">{description}</p>}
        </div>
        <button type="button" className="fup-btn fup-btn--icon" onClick={() => inputRef.current?.click()}>
          <FupIcon name="upload" size={16} />
          {shown ? 'Replace' : 'Upload'}
        </button>
        {error && (
          <p className="fup-avatar__error" role="alert">
            {error}
          </p>
        )}
        <input ref={inputRef} className="fup-sr" type="file" accept="image/*" aria-label={label} onChange={(e) => choose(e.target.files?.[0])} />
      </div>
    </div>
  )
}

