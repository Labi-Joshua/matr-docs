import { useState } from 'react'
import { Button } from '../components/Button'
import './ReleaseNotes.css'

export function ReleaseNotes() {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <section className="release" aria-labelledby="release-title">
      <div className="container">
        <div className="release__card">
          <div className="release__copy">
            <h2 className="release__title" id="release-title">Get the release notes</h2>
            <p className="release__sub">
              Be the first to know when new components, patterns and fixes land. One short email per release.
            </p>
          </div>
          <form
            className="release__form"
            onSubmit={(e) => {
              e.preventDefault()
              setSubscribed(true)
            }}
          >
            <label className="release__sr" htmlFor="release-email">Email address</label>
            <input
              id="release-email"
              className="release__input"
              type="email"
              required
              placeholder="you@example.com"
              autoComplete="email"
            />
            <Button variant="primary" size="sm" type="submit">{subscribed ? 'Subscribed' : 'Subscribe'}</Button>
          </form>
        </div>
      </div>
    </section>
  )
}
