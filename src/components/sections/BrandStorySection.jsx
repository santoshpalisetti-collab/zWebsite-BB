import { externalLinks } from '../../config/externalLinks'
import { getContent } from '../../content/pageContent'
import { assetFor } from './sectionAsset'
import './BrandStorySection.css'

const image = (key) => assetFor(key)

export default function BrandStorySection() {
  const edgeOrder = getContent('C-STORY-001')
  const statement = getContent('C-STORY-002')
  const about = getContent('C-STORY-003')
  const orderHref = externalLinks.order.href
  const EdgeOrderElement = orderHref ? 'a' : 'span'

  return (
    <section id="about" className="brand-story" aria-labelledby="about-title" data-measurement-id="M-ABOUT-010">
      <div className="brand-story__navy" aria-hidden="true" />
      <span className="brand-story__boundary-trace" aria-hidden="true" data-measurement-id="M-ABOUT-001" />
      <span className="brand-story__envelope-trace" aria-hidden="true" data-measurement-id="M-ABOUT-020" />

      <div className="brand-story__badge" data-asset-key="about.badge.round" data-measurement-id="M-ABOUT-021">
        {image('about.badge.round') && <img src={image('about.badge.round')} alt="Bonafide Bakes circular grain emblem" />}
      </div>

      <div className="brand-story__media" data-asset-key="about.granola.packaging-bowl" data-associated-asset-key="about.granola.scatter" data-measurement-id="M-ABOUT-022">
        {image('about.granola.packaging-bowl') && <img src={image('about.granola.packaging-bowl')} alt="Bonafide granola package with bowl of granola" />}
      </div>

      <div className="brand-story__attributes" data-asset-key="about.attribute.badges" data-measurement-id="M-ABOUT-023">
        {image('about.attribute.badges') && <img src={image('about.attribute.badges')} alt="" />}
      </div>

      <h2 id="about-title" className="brand-story__statement" data-content-id={statement.id} data-measurement-id="M-ABOUT-024">
        {statement.lines.map((line) => <span key={line}>{line}</span>)}
      </h2>

      <EdgeOrderElement
        className={`brand-story__edge-order${orderHref ? '' : ' brand-story__edge-order--disabled'}`}
        href={orderHref || undefined}
        aria-disabled={orderHref ? undefined : 'true'}
        data-asset-key="about.edge-order-tab"
        data-content-id={edgeOrder.id}
        data-measurement-id="M-ABOUT-025"
      >
        {edgeOrder.value}
      </EdgeOrderElement>

      <a className="brand-story__about-cta" href="#about" data-content-id={about.id} data-measurement-id="M-ABOUT-026">
        <span aria-hidden="true" data-asset-key="about.cta-dot" />{about.value}
      </a>
    </section>
  )
}
