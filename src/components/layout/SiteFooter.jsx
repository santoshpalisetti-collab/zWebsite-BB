import { externalLinks } from '../../config/externalLinks.js'
import { assetRegistry } from '../../config/assetRegistry.js'
import { footerNavigation, internalTargets } from '../../config/navigation.js'
import { getContent } from '../../content/pageContent.js'
import '../sections/faq-footer.css'

const assetSource = (assets, key) => {
  const asset = assets?.[key] ?? assetRegistry[key]
  if (!asset || asset.quality === 'layout-only' || asset.quality === 'not-viable') return null
  return asset.path ?? asset.src ?? (typeof asset === 'string' ? asset : null)
}

function FooterNavigationLink({ item }) {
  const content = getContent(item.labelRecordId)

  if (item.external) {
    const destination = externalLinks[item.targetKey]
    if (!destination?.enabled || !destination.href) {
      return <span className="site-footer__pending-link" aria-disabled="true" data-content-id={content.id} data-pending-ids={destination?.pendingIds.join(' ')}>{content.value}</span>
    }
    return <a href={destination.href} data-content-id={content.id}>{content.value}</a>
  }

  return <a href={internalTargets[item.targetKey].href} data-content-id={content.id}>{content.value}</a>
}

function FooterContact({ assetKey, icon, recordId, destinationKey }) {
  const content = getContent(recordId)
  const destination = externalLinks[destinationKey]

  return (
    <div className="site-footer__contact-row">
      <span className={`site-footer__contact-icon site-footer__contact-icon--${icon}`} aria-hidden="true" data-asset-key={assetKey} />
      {destination?.enabled && destination.href ? (
        <a href={destination.href} data-content-id={recordId}>{content.value}</a>
      ) : (
        <span aria-disabled="true" data-content-id={recordId} data-pending-ids={destination?.pendingIds.join(' ')}>{content.value}</span>
      )}
    </div>
  )
}

export default function SiteFooter({ assets }) {
  const logoSource = assetSource(assets, 'footer.logo.inverse')
  const patternSource = assetSource(assets, 'footer.botanical.pattern')
  const brand = getContent('C-FOOTER-001')
  const address = getContent('C-FOOTER-002')
  const licence = getContent('C-FOOTER-010')

  return (
    <footer
      className="site-footer"
      id="site-footer"
      data-measurement-ids="M-FOOTER-001 M-FOOTER-002 M-FOOTER-003 M-FOOTER-010"
    >
      <div className="site-footer__field" data-measurement-id="M-FOOTER-020">
        {patternSource ? <img className="site-footer__pattern" src={patternSource} alt="" data-asset-key="footer.botanical.pattern" data-measurement-id="M-FOOTER-025" /> : <div className="site-footer__pattern-fallback" aria-hidden="true" data-asset-key="footer.botanical.pattern" data-measurement-id="M-FOOTER-025" />}
        <div className="site-footer__content" data-measurement-id="M-FOOTER-021">
          <section className="site-footer__brand" aria-label="Bonafide Bakes contact information" data-content-id={brand.id} data-measurement-id="M-FOOTER-022">
            {logoSource ? (
              <img src={logoSource} alt="Bonafide Bakes" data-asset-key="footer.logo.inverse" />
            ) : (
              <div className="site-footer__wordmark">
                <span>{brand.lines[0]}</span>
                <small>{brand.lines[1]}</small>
              </div>
            )}
            <address data-content-id={address.id} data-pending-ids="P-013 P-035">
              {address.lines.map((line) => <span key={line}>{line}</span>)}
            </address>
          </section>

          <nav className="site-footer__navigation" aria-label="Footer navigation" data-measurement-id="M-FOOTER-023">
            {footerNavigation.map((item) => <FooterNavigationLink item={item} key={item.id} />)}
          </nav>

          <section className="site-footer__details" aria-label="Business and social details" data-measurement-id="M-FOOTER-024">
            <p className="site-footer__licence" data-content-id={licence.id} data-pending-ids="P-013 P-035">
              <span className="site-footer__fssai-mark" aria-hidden="true">fssai</span>
              {licence.value.replace('FSSAI ', '')}
            </p>
            <FooterContact assetKey="footer.social.instagram-icon" icon="instagram" recordId="C-FOOTER-011" destinationKey="socialInstagram" />
            <FooterContact assetKey="footer.social.facebook-icon" icon="mail" recordId="C-FOOTER-012" destinationKey="email" />
            <FooterContact icon="phone" recordId="C-FOOTER-013" destinationKey="phone" />
          </section>
        </div>
      </div>
      <div className="site-footer__closing-strip" data-asset-key="footer.closing-strip" data-measurement-id="M-FOOTER-026" aria-hidden="true" />
    </footer>
  )
}
