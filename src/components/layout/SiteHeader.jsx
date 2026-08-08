import { externalLinks } from '../../config/externalLinks'
import { internalTargets, primaryNavigation } from '../../config/navigation'
import { getContent } from '../../content/pageContent'
import { assetRegistry } from '../../config/assetRegistry'
import './SiteHeader.css'

const navLabel = (item) => getContent(item.labelRecordId).value

const NavigationLink = ({ item }) => {
  const destination = item.external ? externalLinks[item.targetKey] : internalTargets[item.targetKey]
  const LinkElement = destination?.href ? 'a' : 'span'

  return (
    <LinkElement
      className={`site-header__link${item.id === 'nav-order' ? ' site-header__link--order' : ''}${destination?.href ? '' : ' site-header__link--disabled'}`}
      href={destination?.href || undefined}
      aria-disabled={destination?.href ? undefined : 'true'}
      data-content-id={item.labelRecordId}
      data-measurement-id={item.id === 'nav-order' ? 'M-SITE-HEADER-022' : undefined}
    >
      {navLabel(item)}
    </LinkElement>
  )
}

export function AnnouncementBar() {
  const announcement = getContent('C-ANN-001')

  return (
    <div id="announcement" className="announcement-bar" data-content-id={announcement.id} data-measurement-id="M-ANNOUNCEMENT-010">
      <span className="announcement-bar__trace announcement-bar__trace--top" aria-hidden="true" data-measurement-id="M-ANNOUNCEMENT-001" />
      <span className="announcement-bar__trace announcement-bar__trace--bottom" aria-hidden="true" data-measurement-id="M-ANNOUNCEMENT-002" />
      <p>{announcement.value}</p>
    </div>
  )
}

export default function SiteHeader() {
  const leftItems = primaryNavigation.filter((item) => item.placement === 'left')
  const rightItems = primaryNavigation.filter((item) => item.placement === 'right')
  const brand = getContent('C-NAV-004')
  const brandLogo = assetRegistry['brand.logo.header']?.path

  return (
    <header id="site-header" className="site-header" data-measurement-id="M-SITE-HEADER-010">
      <nav className="site-header__nav" aria-label="Primary navigation" data-measurement-id="M-SITE-HEADER-020">
        <div className="site-header__group site-header__group--left">
          {leftItems.map((item) => <NavigationLink item={item} key={item.id} />)}
        </div>

        <a className="site-header__brand" href="#top" aria-label="Bonafide Bakes home" data-content-id={brand.id} data-measurement-id="M-SITE-HEADER-021">
          {brandLogo ? (
            <img src={brandLogo} alt="Bonafide Bakes" data-asset-key="brand.logo.header" />
          ) : (
            <><span>{brand.lines[0]}</span><small>{brand.lines[1]}</small></>
          )}
        </a>

        <div className="site-header__group site-header__group--right">
          {rightItems.map((item) => <NavigationLink item={item} key={item.id} />)}
        </div>
      </nav>
    </header>
  )
}
