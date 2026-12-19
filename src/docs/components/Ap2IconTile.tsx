import type { CSSProperties, ReactNode } from "react";
import { RouteIcon } from "./Ap2Icons";
import "./Ap2IconTile.css";

export type Ap2Tone = "primary" | "success" | "warning" | "neutral";

export interface Ap2IconTileProps {
  /** The icon to show. Defaults to a route icon. */
  icon?: ReactNode;
  /** Square size in px; the radius and icon scale with it. */
  size?: 36 | 40 | 48 | 56 | 64;
  tone?: Ap2Tone;
  className?: string;
}

/** Rounded icon container used for path icons, auth screens and onboarding. */
export function Ap2IconTile({ icon, size = 36, tone = "primary", className = "" }: Ap2IconTileProps) {
  const style = { "--ap2-tile": `${size}px` } as CSSProperties;
  return (
    <span className={`ap2-tile ap2-tile--${tone} ${className}`} style={style}>
      {icon ?? <RouteIcon size={Math.round(size / 2)} />}
    </span>
  );
}
