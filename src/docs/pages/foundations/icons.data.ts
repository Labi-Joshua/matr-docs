// Icon library shown on the Icons page, in the same order as the Figma grid (47:5212).
// To add an icon: drop its SVG into src/assets/docs/foundations/icons/ and add one import + one entry below.
import search from '../../../assets/docs/foundations/icons/search.svg'
import settings from '../../../assets/docs/foundations/icons/settings.svg'
import user from '../../../assets/docs/foundations/icons/user.svg'
import users from '../../../assets/docs/foundations/icons/users.svg'
import bell from '../../../assets/docs/foundations/icons/bell.svg'
import mail from '../../../assets/docs/foundations/icons/mail.svg'
import calendar from '../../../assets/docs/foundations/icons/calendar.svg'
import bookmark from '../../../assets/docs/foundations/icons/bookmark.svg'
import heart from '../../../assets/docs/foundations/icons/heart.svg'
import star from '../../../assets/docs/foundations/icons/star.svg'
import share2 from '../../../assets/docs/foundations/icons/share-2.svg'
import download from '../../../assets/docs/foundations/icons/download.svg'
import upload from '../../../assets/docs/foundations/icons/upload.svg'
import link from '../../../assets/docs/foundations/icons/link.svg'
import lock from '../../../assets/docs/foundations/icons/lock.svg'
import eye from '../../../assets/docs/foundations/icons/eye.svg'
import pencil from '../../../assets/docs/foundations/icons/pencil.svg'
import trash2 from '../../../assets/docs/foundations/icons/trash-2.svg'
import plus from '../../../assets/docs/foundations/icons/plus.svg'
import check from '../../../assets/docs/foundations/icons/check.svg'
import x from '../../../assets/docs/foundations/icons/x.svg'
import chevronRight from '../../../assets/docs/foundations/icons/chevron-right.svg'
import arrowRight from '../../../assets/docs/foundations/icons/arrow-right.svg'
import externalLink from '../../../assets/docs/foundations/icons/external-link.svg'
import menu from '../../../assets/docs/foundations/icons/menu.svg'
import sunMoon from '../../../assets/docs/foundations/icons/sun-moon.svg'
import globe from '../../../assets/docs/foundations/icons/globe.svg'
import layers from '../../../assets/docs/foundations/icons/layers.svg'
import palette from '../../../assets/docs/foundations/icons/palette.svg'
import component from '../../../assets/docs/foundations/icons/component.svg'
import route from '../../../assets/docs/foundations/icons/route.svg'
import graduationCap from '../../../assets/docs/foundations/icons/graduation-cap.svg'
import bookOpen from '../../../assets/docs/foundations/icons/book-open.svg'
import circlePlay from '../../../assets/docs/foundations/icons/circle-play.svg'
import fileText from '../../../assets/docs/foundations/icons/file-text.svg'
import messageSquare from '../../../assets/docs/foundations/icons/message-square.svg'
import sparkles from '../../../assets/docs/foundations/icons/sparkles.svg'
import zap from '../../../assets/docs/foundations/icons/zap.svg'
import clock from '../../../assets/docs/foundations/icons/clock.svg'
import flame from '../../../assets/docs/foundations/icons/flame.svg'
import trophy from '../../../assets/docs/foundations/icons/trophy.svg'
import rocket from '../../../assets/docs/foundations/icons/rocket.svg'

export interface IconEntry {
  /** Figma layer name, also what you search for in the Assets panel. */
  name: string
  src: string
}

export const icons: IconEntry[] = [
  { name: 'search', src: search },
  { name: 'settings', src: settings },
  { name: 'user', src: user },
  { name: 'users', src: users },
  { name: 'bell', src: bell },
  { name: 'mail', src: mail },
  { name: 'calendar', src: calendar },
  { name: 'bookmark', src: bookmark },
  { name: 'heart', src: heart },
  { name: 'star', src: star },
  { name: 'share-2', src: share2 },
  { name: 'download', src: download },
  { name: 'upload', src: upload },
  { name: 'link', src: link },
  { name: 'lock', src: lock },
  { name: 'eye', src: eye },
  { name: 'pencil', src: pencil },
  { name: 'trash-2', src: trash2 },
  { name: 'plus', src: plus },
  { name: 'check', src: check },
  { name: 'x', src: x },
  { name: 'chevron-right', src: chevronRight },
  { name: 'arrow-right', src: arrowRight },
  { name: 'external-link', src: externalLink },
  { name: 'menu', src: menu },
  { name: 'sun-moon', src: sunMoon },
  { name: 'globe', src: globe },
  { name: 'layers', src: layers },
  { name: 'palette', src: palette },
  { name: 'component', src: component },
  { name: 'route', src: route },
  { name: 'graduation-cap', src: graduationCap },
  { name: 'book-open', src: bookOpen },
  { name: 'circle-play', src: circlePlay },
  { name: 'file-text', src: fileText },
  { name: 'message-square', src: messageSquare },
  { name: 'sparkles', src: sparkles },
  { name: 'zap', src: zap },
  { name: 'clock', src: clock },
  { name: 'flame', src: flame },
  { name: 'trophy', src: trophy },
  { name: 'rocket', src: rocket },
]
