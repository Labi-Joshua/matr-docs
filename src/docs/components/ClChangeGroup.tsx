import type { ChangeGroup } from '../pages/changelog.data'

/** One group of changes in a release: heading, optional note, then bullets or a single paragraph. */
export function ClChangeGroup({ group }: { group: ChangeGroup }) {
  return (
    <div className="cl-group">
      <h3 className="cl-group__title">{group.title}</h3>
      {group.note && <p className="cl-group__note">{group.note}</p>}
      {group.items && (
        <ul className="cl-changes">
          {group.items.map((item) => (
            <li key={item} className="cl-changes__item">
              {item}
            </li>
          ))}
        </ul>
      )}
      {group.text && <p className="cl-changes__text">{group.text}</p>}
    </div>
  )
}
