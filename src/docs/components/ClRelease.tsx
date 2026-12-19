import type { Release } from '../pages/changelog.data'
import { ClBadge } from './ClBadge'
import { ClChangeGroup } from './ClChangeGroup'

/** One release: anchored version heading with its date badge, headline, summary and grouped changes. */
export function ClRelease({ release }: { release: Release }) {
  return (
    <section className="cl-release" aria-labelledby={release.id}>
      <header className="cl-release__header">
        <div className="cl-release__title-row">
          <h2 id={release.id} className="cl-release__name">
            {release.name}
          </h2>
          <ClBadge latest={release.latest}>{release.badge}</ClBadge>
        </div>
        <p className="cl-release__headline">{release.headline}</p>
        <p className="cl-release__summary">{release.summary}</p>
      </header>
      {release.groups.map((group) => (
        <ClChangeGroup key={group.title} group={group} />
      ))}
    </section>
  )
}
