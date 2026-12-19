import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { isExternal, navigate } from '../router'

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string
}

/** Anchor that navigates client-side for in-app paths and opens external URLs in a new tab. */
export function Link({ to, onClick, target, rel, children, ...rest }: LinkProps) {
  const external = isExternal(to)
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || external || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || target === '_blank') return
    e.preventDefault()
    navigate(to)
  }
  return (
    <a
      href={to}
      onClick={handle}
      target={external ? '_blank' : target}
      rel={external ? 'noopener noreferrer' : rel}
      {...rest}
    >
      {children}
    </a>
  )
}
