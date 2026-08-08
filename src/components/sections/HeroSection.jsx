import { externalLinks } from '../../config/externalLinks'
import { getContent } from '../../content/pageContent'
import { assetFor } from './sectionAsset'
import './HeroSection.css'

const ManifestImage = ({ assetKey, alt = '', className, measurementId }) => {
  const source = assetFor(assetKey)
  if (!source) return <span className={`${className} manifest-image--pending`} aria-hidden="true" data-asset-key={assetKey} />

  return <img className={className} src={source} alt={alt} data-asset-key={assetKey} data-measurement-id={measurementId} />
}

export default function HeroSection() {
  const display = getContent('C-HERO-001')
  const support = getContent('C-HERO-002')
  const order = getContent('C-HERO-003')
  const destination = externalLinks.order
  const OrderElement = destination.href ? 'a' : 'span'

  return (
    <section id="hero" className="hero-section" aria-labelledby="hero-title" data-measurement-id="M-HERO-010">
      <h1 id="hero-title" className="hero-section__display" data-content-id={display.id} data-measurement-id="M-HERO-020">
        {display.lines.map((line, index) => <span key={line}>{index === 2 ? '100%' : line}</span>)}
      </h1>

      <ManifestImage
        assetKey="hero.jar.nut-seed-choco"
        alt="Nut and Seed Choco Butter jar"
        className="hero-section__jar"
        measurementId="M-HERO-021"
      />
      <ManifestImage assetKey="hero.nuts.foreground" className="hero-section__nuts" measurementId="M-HERO-022" />
      <span className="hero-section__composition-trace" aria-hidden="true" data-measurement-id="M-HERO-023" />
      <ManifestImage assetKey="hero.mark.vegetarian" className="hero-section__mark" measurementId="M-HERO-024" />

      <div className="hero-section__action-row">
        <p data-content-id={support.id} data-measurement-id="M-HERO-025">{support.value}</p>
        <OrderElement
          className={`hero-section__cta${destination.href ? '' : ' hero-section__cta--disabled'}`}
          href={destination.href || undefined}
          aria-disabled={destination.href ? undefined : 'true'}
          data-content-id={order.id}
          data-measurement-id="M-HERO-026"
        >
          <span aria-hidden="true" data-asset-key="hero.cta.dot" />{order.value}
        </OrderElement>
      </div>
    </section>
  )
}
