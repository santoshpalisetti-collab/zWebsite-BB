import { assetRegistry as defaultAssetRegistry } from '../../config/assetRegistry'
import { getContent } from '../../content/pageContent'
import { testimonials } from '../../data/testimonials'
import styles from './Agent4Sections.module.css'

const assetSource = (assetRegistry, key) => {
  const asset = assetRegistry?.[key]
  return asset?.path ?? asset?.url ?? asset?.src ?? asset?.file ?? null
}

const testimonialAssetKeys = Object.freeze({
  pattern: 'testimonials.botanical.pattern',
  brownieLeft: 'testimonials.brownie.left',
  brownieRight: 'testimonials.brownie.right',
})

export function TestimonialsSection({ assetRegistry = defaultAssetRegistry }) {
  const testimonial = testimonials[0]
  const quote = getContent(testimonial.quoteRecordId)
  const rating = getContent(testimonial.ratingRecordId)
  const author = getContent(testimonial.authorRecordId)
  const patternSource = assetSource(assetRegistry, testimonialAssetKeys.pattern)
  const leftBrownieSource = assetSource(assetRegistry, testimonialAssetKeys.brownieLeft)
  const rightBrownieSource = assetSource(assetRegistry, testimonialAssetKeys.brownieRight)

  return (
    <section
      id="testimonials"
      className={styles.testimonials}
      aria-label="Customer testimonial"
      data-testimonial-count={testimonials.length}
      data-measurement-id="M-TESTIMONIALS-010 M-TESTIMONIALS-020"
    >
      {patternSource && <img className={styles.pattern} src={patternSource} alt="" aria-hidden="true" data-asset-key={testimonialAssetKeys.pattern} />}
      <div className={styles.testimonialCard} data-asset-key="testimonials.card" data-measurement-id="M-TESTIMONIALS-021" />
      {leftBrownieSource && <img className={`${styles.brownie} ${styles.brownieLeft}`} src={leftBrownieSource} alt="" aria-hidden="true" data-asset-key={testimonialAssetKeys.brownieLeft} data-measurement-id="M-TESTIMONIALS-022" />}
      {rightBrownieSource && <img className={`${styles.brownie} ${styles.brownieRight}`} src={rightBrownieSource} alt="" aria-hidden="true" data-asset-key={testimonialAssetKeys.brownieRight} data-measurement-id="M-TESTIMONIALS-023" />}

      <figure className={styles.testimonialContent} data-measurement-id="M-TESTIMONIALS-024">
        <blockquote className={styles.quote} data-content-id="C-TESTIMONIAL-001">{quote.value}</blockquote>
        <figcaption>
          <span className={styles.stars} role="img" aria-label={testimonial.ratingLabel} data-content-id="C-TESTIMONIAL-002" data-asset-key="testimonials.stars">{rating.value}</span>
          <p className={styles.author} data-content-id="C-TESTIMONIAL-003">{author.value}</p>
        </figcaption>
      </figure>

      <div className={styles.testimonialControls} aria-label="Testimonial controls" data-measurement-id="M-TESTIMONIALS-025">
        <button className={styles.testimonialButton} type="button" disabled aria-label="Previous testimonial" data-asset-key="testimonials.arrow.previous">‹</button>
        <button className={styles.testimonialButton} type="button" disabled aria-label="Next testimonial" data-asset-key="testimonials.arrow.next">›</button>
      </div>
    </section>
  )
}
