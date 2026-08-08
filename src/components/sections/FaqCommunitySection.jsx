import { externalLinks } from '../../config/externalLinks.js'
import { assetRegistry } from '../../config/assetRegistry.js'
import { getContent } from '../../content/pageContent.js'
import { faqs } from '../../data/faqs.js'
import FaqItem from '../ui/FaqItem.jsx'
import './faq-footer.css'

const assetSource = (assets, key) => {
  if (!key) return null
  const asset = assets?.[key] ?? assetRegistry[key]
  if (!asset || asset.quality === 'layout-only' || asset.quality === 'not-viable') return null
  return asset.path ?? asset.src ?? (typeof asset === 'string' ? asset : null)
}

function PendingAction({ className, contentId, destination, iconKey, measurementId, assets, children }) {
  const iconSource = assetSource(assets, iconKey)

  if (destination.enabled && destination.href) {
    return (
      <a
        className={className}
        href={destination.href}
        target={destination.openMode === 'new-tab' ? '_blank' : undefined}
        rel={destination.openMode === 'new-tab' ? 'noopener noreferrer' : undefined}
        data-content-id={contentId}
        data-measurement-id={measurementId}
      >
        {iconSource ? <img src={iconSource} alt="" data-asset-key={iconKey} /> : <span className="community-action__dot" aria-hidden="true" data-asset-key={iconKey || undefined} />}
        <span>{children}</span>
      </a>
    )
  }

  return (
    <span
      className={`${className} is-pending`}
      role="link"
      aria-disabled="true"
      data-content-id={contentId}
      data-measurement-id={measurementId}
      data-pending-ids={destination.pendingIds.join(' ')}
    >
      {iconSource ? <img src={iconSource} alt="" data-asset-key={iconKey} /> : <span className="community-action__dot" aria-hidden="true" data-asset-key={iconKey || undefined} />}
      <span>{children}</span>
    </span>
  )
}

export default function FaqCommunitySection({ assets }) {
  const heading = getContent('C-FAQ-001')
  const label = getContent('C-FAQ-002')
  const whatsapp = getContent('C-FAQ-012')
  const order = getContent('C-FAQ-013')
  const follow = getContent('C-FAQ-014')
  const bakerSource = assetSource(assets, 'faq.baker.whisk')

  return (
    <section
      className="faq-community"
      id="faq"
      aria-labelledby="faq-heading"
      data-measurement-id="M-FAQ-010"
    >
      <div className="faq-community__inner" data-measurement-id="M-FAQ-020">
        <h2 className="faq-community__heading" id="faq-heading" data-content-id={heading.id} data-measurement-id="M-FAQ-021" data-asset-key="faq.heading.underline">
          {heading.value}
        </h2>

        <div className="faq-community__label" data-content-id={label.id} data-measurement-id="M-FAQ-022" data-pending-ids="P-032 P-035">
          <span aria-hidden="true" data-asset-key="faq.label.dot" />
          {label.value}
        </div>

        <div className="faq-community__list" data-measurement-id="M-FAQ-023" data-asset-key="faq.row.rules">
          {faqs.map((item) => <FaqItem key={item.id} item={item} />)}
        </div>

        <div className="faq-community__actions" aria-label="Community and ordering links">
          <PendingAction
            className="community-action community-action--whatsapp"
            contentId={whatsapp.id}
            destination={externalLinks.whatsappCommunity}
            iconKey="faq.community.whatsapp-icon"
            measurementId="M-FAQ-024"
            assets={assets}
          >
            {whatsapp.value}
          </PendingAction>
          <div className="community-action__order-rings" data-asset-key="faq.order.cta-rings">
            <PendingAction
              className="community-action community-action--order"
              contentId={order.id}
              destination={externalLinks.order}
              iconKey={null}
              measurementId="M-FAQ-025"
              assets={assets}
            >
              {order.value}
            </PendingAction>
          </div>
          <PendingAction
            className="community-action community-action--follow"
            contentId={follow.id}
            destination={externalLinks.socialPrimary}
            iconKey="faq.social.instagram-icon"
            measurementId="M-FAQ-026"
            assets={assets}
          >
            {follow.value}
          </PendingAction>
        </div>

        {bakerSource ? (
          <img
            className="faq-community__baker"
            src={bakerSource}
            alt=""
            data-asset-key="faq.baker.whisk"
            data-measurement-id="M-FAQ-027"
          />
        ) : (
          <div className="faq-community__baker-placeholder" aria-hidden="true" data-asset-key="faq.baker.whisk" data-measurement-id="M-FAQ-027">
            <span />
          </div>
        )}
      </div>
    </section>
  )
}
