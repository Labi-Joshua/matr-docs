import upload from '../../assets/docs/using-the-system/upload.svg'
import chevronDown from '../../assets/docs/using-the-system/chevron-down.svg'
import resize from '../../assets/docs/using-the-system/resize.svg'
import './UtsSubmitForm.css'

function Glyph({ src, size }: { src: string; size: number }) {
  const value = `url("${src.replace(/"/g, '%22')}")`
  return <span aria-hidden="true" className="uts-form__glyph" style={{ width: size, height: size, WebkitMaskImage: value, maskImage: value }} />
}

/** Decorative "Form / Submit Resource" illustration (Figma 49:3969). Purely visual, so it is hidden from assistive tech. */
export function UtsSubmitForm() {
  return (
    <div className="uts-form" aria-hidden="true">
      <div className="uts-form__header">
        <span className="uts-form__badge">
          <Glyph src={upload} size={12.4} />
        </span>
        <div className="uts-form__text">
          <p className="uts-form__title">Submit a resource</p>
          <p className="uts-form__desc">Share a free video, article or tool. Our curators review every submission before it goes live.</p>
        </div>
        <span className="uts-form__divider" />
      </div>

      <div className="uts-form__fields">
        <div className="uts-form__field">
          <span className="uts-form__label">Resource link</span>
          <span className="uts-form__input">
            <span className="uts-form__placeholder">https://</span>
          </span>
        </div>
        <div className="uts-form__field">
          <span className="uts-form__label">Title</span>
          <span className="uts-form__input">
            <span className="uts-form__placeholder">e.g. Intro to UX research</span>
          </span>
        </div>
        <div className="uts-form__field">
          <span className="uts-form__label">Type</span>
          <span className="uts-form__input">
            <span className="uts-form__placeholder">Video, article or tool</span>
            <Glyph src={chevronDown} size={12.4} />
          </span>
        </div>
        <div className="uts-form__field">
          <span className="uts-form__label">Topic</span>
          <span className="uts-form__input">
            <span className="uts-form__placeholder">Choose a topic</span>
            <Glyph src={chevronDown} size={12.4} />
          </span>
        </div>
        <div className="uts-form__field uts-form__field--area">
          <span className="uts-form__label">Why is it useful?</span>
          <span className="uts-form__textarea">
            <span className="uts-form__placeholder">Tell learners what they will get from it</span>
            <span className="uts-form__resize">
              <Glyph src={resize} size={6.2} />
            </span>
          </span>
        </div>
        <div className="uts-form__check">
          <span className="uts-form__checkbox" />
          <span className="uts-form__label">I made this resource</span>
        </div>
      </div>

      <div className="uts-form__footer">
        <span className="uts-form__btn uts-form__btn--secondary">Cancel</span>
        <span className="uts-form__btn uts-form__btn--primary">Submit for review</span>
      </div>
    </div>
  )
}
