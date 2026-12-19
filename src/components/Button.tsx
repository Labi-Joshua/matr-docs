import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { ThemedImg } from './ThemedImg'
import { Link } from './Link'
import './Button.css'

export type ButtonVariant = 'primary' | 'secondary' | 'strong'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  /** sm = 8px radius / 40px tall form button, md = pill nav button, lg = 48px pill CTA */
  size?: ButtonSize
  icon?: string
  /** Optional light-theme variant of `icon`. */
  iconLight?: string
  /** When set, renders a link styled as the button: an in-app path, or an external URL that opens in a new tab. */
  href?: string
  children: ReactNode
}

export function Button({ variant = 'primary', size = 'lg', icon, iconLight, href, children, className = '', ...rest }: ButtonProps) {
  const classes = `btn btn--${variant} btn--${size} ${className}`
  const content = (
    <>
      {icon && <ThemedImg className="btn__icon" dark={icon} light={iconLight ?? icon} width={20} height={20} />}
      <span className="btn__label">{children}</span>
    </>
  )
  if (href) {
    return (
      <Link to={href} className={classes}>
        {content}
      </Link>
    )
  }
  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  )
}
