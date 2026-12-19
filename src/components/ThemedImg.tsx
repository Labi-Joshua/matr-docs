import type { ImgHTMLAttributes } from 'react'
import { useThemed } from '../theme'

interface ThemedImgProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  dark: string
  light: string
}

/** <img> that swaps between dark and light artwork with the active theme. */
export function ThemedImg({ dark, light, alt = '', ...rest }: ThemedImgProps) {
  return <img src={useThemed(dark, light)} alt={alt} decoding="async" {...rest} />
}
