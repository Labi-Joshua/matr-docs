import { useState } from "react";
import type { ReactNode } from "react";
import { Ap2FilterChip } from "./Ap2FilterChip";
import { Ap2IconButton } from "./Ap2IconButton";
import { ArrowLeftIcon, CircleAlertIcon, CircleCheckIcon, RouteIcon } from "./Ap2Icons";
import type { Ap2Tone } from "./Ap2IconTile";
import { Ap2NotificationItem } from "./Ap2NotificationItem";
import "./Ap2NotificationsPanel.css";

type Filter = "all" | "unread" | "submissions";

interface Notification {
  id: string;
  group: "Today" | "Earlier";
  title: string;
  body: string;
  time: string;
  tone: Ap2Tone;
  icon: ReactNode;
  submission?: boolean;
  unread: boolean;
}

const initial: Notification[] = [
  {
    id: "approved",
    group: "Today",
    title: "Your resource was approved",
    body: "“Figma auto layout guide” is now in the library. Thanks for sharing.",
    time: "2h ago",
    tone: "success",
    icon: <CircleCheckIcon size={14} />,
    submission: true,
    unread: true,
  },
  {
    id: "lesson",
    group: "Today",
    title: "New lesson in UI/UX Design Foundations",
    body: "Lesson 4, Usability testing basics, has been added to your path.",
    time: "5h ago",
    tone: "primary",
    icon: <RouteIcon size={14} />,
    unread: true,
  },
  {
    id: "started",
    group: "Earlier",
    title: "You started Design Systems 101",
    body: "Nice. 11 lessons, about 9 hours. We’ll nudge you when it’s time for the next one.",
    time: "Yesterday",
    tone: "primary",
    icon: <RouteIcon size={14} />,
    unread: false,
  },
  {
    id: "change",
    group: "Earlier",
    title: "Your submission needs a change",
    body: "Add a short note on why “Colour theory 101” helps beginners, then resubmit.",
    time: "2 days ago",
    tone: "warning",
    icon: <CircleAlertIcon size={14} />,
    submission: true,
    unread: false,
  },
];

export interface Ap2NotificationsPanelProps {
  /** Desktop is a popover; Mobile is the full-screen version with a back button. */
  platform?: "desktop" | "mobile";
}

/** Popover on desktop, full screen on mobile web. Filter chips narrow the list; items mark themselves read on click. */
export function Ap2NotificationsPanel({ platform = "desktop" }: Ap2NotificationsPanelProps) {
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<Filter>("all");

  const unreadCount = items.filter((n) => n.unread).length;
  const visible = items.filter((n) => (filter === "unread" ? n.unread : filter === "submissions" ? n.submission : true));
  const markRead = (id: string) => setItems((all) => all.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  const markAllRead = () => setItems((all) => all.map((n) => ({ ...n, unread: false })));

  return (
    <section className={`ap2-np ap2-np--${platform}`} aria-label="Notifications">
      <header className="ap2-np__header">
        {platform === "mobile" && <Ap2IconButton size={36} label="Back" icon={<ArrowLeftIcon size={16} />} />}
        <h3 className="ap2-np__title">Notifications</h3>
        <button type="button" className="ap2-np__mark" onClick={markAllRead} disabled={unreadCount === 0}>
          Mark all as read
        </button>
      </header>
      <div className="ap2-np__filters" role="group" aria-label="Filter notifications">
        <Ap2FilterChip compact active={filter === "all"} onClick={() => setFilter("all")}>All</Ap2FilterChip>
        <Ap2FilterChip compact active={filter === "unread"} count={unreadCount || undefined} onClick={() => setFilter("unread")}>
          Unread
        </Ap2FilterChip>
        <Ap2FilterChip compact active={filter === "submissions"} onClick={() => setFilter("submissions")}>
          Submissions
        </Ap2FilterChip>
      </div>
      <div className="ap2-np__list" aria-live="polite">
        {visible.length === 0 && <p className="ap2-np__empty">You’re all caught up.</p>}
        {(["Today", "Earlier"] as const).map((group) => {
          const rows = visible.filter((n) => n.group === group);
          if (rows.length === 0) return null;
          return (
            <div key={group} className="ap2-np__group">
              <p className="ap2-np__label">{group}</p>
              {rows.map((n) => (
                <Ap2NotificationItem
                  key={n.id}
                  compact
                  title={n.title}
                  body={n.body}
                  time={n.time}
                  tone={n.tone}
                  icon={n.icon}
                  unread={n.unread}
                  onClick={() => markRead(n.id)}
                />
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
