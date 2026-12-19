import { useId, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import adaPhoto from "../../assets/docs/patterns/app-shell/ada.webp";
import { BellIcon, ChevronRightIcon, SlidersIcon, UserCogIcon } from "./Ap2Icons";
import "./Ap2ProfileDropdown.css";

type Theme = "dark" | "light" | "system";
const themes: { id: Theme; label: string }[] = [
  { id: "dark", label: "Dark" },
  { id: "light", label: "Light" },
  { id: "system", label: "System" },
];

const stats = [
  { value: "14", label: "Lessons done" },
  { value: "5 days", label: "Streak" },
  { value: "3", label: "Paths started" },
];

const links: { icon: ReactNode; title: string; sub: string }[] = [
  { icon: <UserCogIcon size={20} />, title: "Account settings", sub: "Name, email and password" },
  { icon: <BellIcon size={20} />, title: "Notification settings", sub: "Email and in-app alerts" },
  { icon: <SlidersIcon size={20} />, title: "Learning preferences", sub: "Goal, level and topics" },
];

export interface Ap2ProfileDropdownProps {
  name?: string;
  email?: string;
  /** Desktop popover, Mobile (compact, with a drag handle) or Panel (the flat phone drawer panel). */
  platform?: "desktop" | "mobile" | "panel";
  /** The selected theme; uncontrolled starting value when `onThemeChange` is not used. */
  defaultTheme?: Theme;
  onThemeChange?: (theme: Theme) => void;
}

/** Desktop popover under the top-bar avatar, and the panel for the phone drawer. */
export function Ap2ProfileDropdown({
  name = "Ada Lovelace",
  email = "ada@example.com",
  platform = "desktop",
  defaultTheme = "light",
  onThemeChange,
}: Ap2ProfileDropdownProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme);
  const groupId = useId();
  const choose = (next: Theme) => {
    setTheme(next);
    onThemeChange?.(next);
  };

  // Radio-group keyboard behaviour: arrows move and select, the selected option is the tab stop.
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    const next = themes[(index + step + themes.length) % themes.length].id;
    choose(next);
    document.getElementById(`${groupId}-${next}`)?.focus();
  };

  return (
    <div className={`ap2-pd ap2-pd--${platform}`} role="group" aria-label={`${name} profile menu`}>
      {platform === "mobile" && <span className="ap2-pd__handle" aria-hidden="true" />}
      <div className="ap2-pd__head">
        <img className="ap2-pd__avatar" src={adaPhoto} alt="" width={44} height={44} />
        <div className="ap2-pd__who">
          <p className="ap2-pd__name">{name}</p>
          <p className="ap2-pd__email">{email}</p>
          <span className="ap2-pd__badge">Beginner</span>
        </div>
      </div>
      <button type="button" className="ap2-pd__profile">View profile</button>
      <dl className="ap2-pd__stats">
        {stats.map((s) => (
          <div key={s.label} className="ap2-pd__stat">
            <dd className="ap2-pd__stat-value">{s.value}</dd>
            <dt className="ap2-pd__stat-label">{s.label}</dt>
          </div>
        ))}
      </dl>
      <div className="ap2-pd__section">
        <p className="ap2-pd__label">Account &amp; preferences</p>
        <ul className="ap2-pd__links">
          {links.map((l) => (
            <li key={l.title}>
              <button type="button" className="ap2-pd__link">
                <span className="ap2-pd__link-icon">{l.icon}</span>
                <span className="ap2-pd__link-text">
                  <span className="ap2-pd__link-title">{l.title}</span>
                  <span className="ap2-pd__link-sub">{l.sub}</span>
                </span>
                <ChevronRightIcon size={16} className="ap2-pd__chev" />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="ap2-pd__section ap2-pd__section--theme">
        <p className="ap2-pd__label" id={`${groupId}-label`}>Theme</p>
        <div className="ap2-pd__themes" role="radiogroup" aria-labelledby={`${groupId}-label`}>
          {themes.map((t, i) => (
            <button
              key={t.id}
              id={`${groupId}-${t.id}`}
              type="button"
              role="radio"
              aria-checked={theme === t.id}
              tabIndex={theme === t.id ? 0 : -1}
              className={`ap2-pd__theme${theme === t.id ? " is-selected" : ""}`}
              onClick={() => choose(t.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
