import type { ReactNode } from "react";
import { Link } from "../../components/Link";
import { Ap2IconTile } from "./Ap2IconTile";
import "./Ap2NoPathsCard.css";

export interface Ap2NoPathsCardProps {
  title?: string;
  body?: string;
  /** The link text, shown with a trailing arrow as written. */
  link?: string;
  /** Where the link goes. */
  href?: string;
  /** The icon inside the tile. Defaults to a route icon. */
  icon?: ReactNode;
}

/** Empty state in Your paths before a learner starts or stars any path. */
export function Ap2NoPathsCard({
  title = "No paths yet",
  body = "Start a path, or star one to save it for later. It’ll show up here.",
  link = "Browse paths →",
  href = "/docs/patterns/learning-paths",
  icon,
}: Ap2NoPathsCardProps) {
  return (
    <div className="ap2-nopaths">
      <div className="ap2-nopaths__head">
        <Ap2IconTile size={36} icon={icon} />
        <p className="ap2-nopaths__title">{title}</p>
      </div>
      <p className="ap2-nopaths__body">{body}</p>
      <Link to={href} className="ap2-nopaths__link">{link}</Link>
    </div>
  );
}
