import art from '../../assets/docs/patterns/onboarding-auth/sign-in-art.webp'
import './ObaSignInArt.css'

export interface ObaSignInArtProps {
  /** Accessible description; the ribbon is decorative, so the default is empty. */
  alt?: string
  className?: string
}

/** Brand ribbon artwork for the right-hand panel of the split-screen sign-in and sign-up layouts (300 × 320 at 1x). */
export function ObaSignInArt({ alt = '', className = '' }: ObaSignInArtProps) {
  return <img className={`oba-art ${className}`} src={art} alt={alt} width={300} height={320} loading="lazy" decoding="async" />
}
