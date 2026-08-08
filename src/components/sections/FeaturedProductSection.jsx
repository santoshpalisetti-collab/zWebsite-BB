import { assetRegistry as defaultAssetRegistry } from '../../config/assetRegistry'
import { pageContent } from '../../content/pageContent'
import styles from './Agent4Sections.module.css'

const assetSource = (assetRegistry, key) => {
  const asset = assetRegistry?.[key]
  return asset?.path ?? asset?.url ?? asset?.src ?? asset?.file ?? null
}

const featureAssets = [
  ['featured-product.badge.round', styles.featureBadge, 'Bonafide Bakes circular grain emblem', 'M-FEATURED-PRODUCT-024', null],
  ['featured-product.jar.real-butter', styles.realButterJar, 'Real Butter nut butter jar', 'M-FEATURED-PRODUCT-021', null],
  ['featured-product.jar.nut-seed-choco', styles.chocoJar, 'Nut and Seed Choco Butter jar', 'M-FEATURED-PRODUCT-022', 'C-FEATURE-002'],
  ['featured-product.nuts.foreground', styles.featureNuts, '', null, null],
  ['featured-product.baker.left', styles.bakerLeft, '', 'M-FEATURED-PRODUCT-025', null],
  ['featured-product.baker.right', styles.bakerRight, '', 'M-FEATURED-PRODUCT-026', null],
]

export function FeaturedProductSection({ assetRegistry = defaultAssetRegistry }) {
  const [claim] = pageContent.featuredProduct

  return (
    <section
      id="featured-product"
      className={styles.featured}
      aria-labelledby="featured-product-heading"
      data-measurement-id="M-FEATURED-PRODUCT-010"
    >
      <div className={styles.featureComposition} data-measurement-id="M-FEATURED-PRODUCT-020">
        {featureAssets.map(([key, className, alt, measurementId, contentId]) => {
          const source = assetSource(assetRegistry, key)
          return source ? (
            <img
              key={key}
              className={`${styles.featureAsset} ${className}`}
              src={source}
              alt={alt}
              aria-hidden={alt ? undefined : 'true'}
              data-asset-key={key}
              data-content-id={contentId || undefined}
              data-measurement-id={measurementId || undefined}
            />
          ) : null
        })}

        <span className={styles.featureNutsTrace} data-measurement-id="M-FEATURED-PRODUCT-023" aria-hidden="true" />

        <h2 id="featured-product-heading" className={styles.featureClaim} data-content-id="C-FEATURE-001" data-measurement-id="M-FEATURED-PRODUCT-027">
          <span className={styles.featureClaimLead}>{claim.lines[0]}</span>
          {claim.lines.slice(1).join('\n')}
        </h2>
      </div>
    </section>
  )
}
