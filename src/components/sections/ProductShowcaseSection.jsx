import { assetRegistry as defaultAssetRegistry } from '../../config/assetRegistry'
import { pageContent } from '../../content/pageContent'
import { productRows, products } from '../../data/products'
import { CtaLink } from '../ui/CtaLink'
import { ProductTile } from '../ui/ProductTile'
import styles from './Agent4Sections.module.css'

const assetSource = (assetRegistry, key) => {
  const asset = assetRegistry?.[key]
  return asset?.path ?? asset?.url ?? asset?.src ?? asset?.file ?? null
}

const productAssetKeys = Object.freeze({
  oats: 'products.oats.edge',
  redGrain: 'products.red-grain.edge',
})

export function ProductShowcaseSection({ assetRegistry = defaultAssetRegistry }) {
  const [sideLabel, heading, , statement] = pageContent.products
  const oatsSource = assetSource(assetRegistry, productAssetKeys.oats)
  const grainSource = assetSource(assetRegistry, productAssetKeys.redGrain)

  return (
    <section
      id="products"
      className={styles.products}
      aria-labelledby="products-heading"
      data-product-count={products.length}
      data-row-pattern="4-3-4"
      data-measurement-id="M-PRODUCTS-010"
    >
      <span className={styles.transitionTrace} data-measurement-id="M-PRODUCTS-001" aria-hidden="true" />
      <p className={styles.productSideLabel} data-content-id="C-PRODUCTS-001">{sideLabel.value}</p>

      <h2 id="products-heading" className={styles.headingTabs} data-content-id="C-PRODUCTS-002" data-measurement-id="M-PRODUCTS-020" data-asset-key="products.heading.tabs">
        {heading.lines.map((line) => <span key={line} className={styles.headingTab}>{line}</span>)}
      </h2>

      {oatsSource && <img className={`${styles.edgeAsset} ${styles.oats}`} src={oatsSource} alt="" aria-hidden="true" data-asset-key={productAssetKeys.oats} data-measurement-id="M-PRODUCTS-034" />}
      {grainSource && <img className={`${styles.edgeAsset} ${styles.redGrain}`} src={grainSource} alt="" aria-hidden="true" data-asset-key={productAssetKeys.redGrain} data-measurement-id="M-PRODUCTS-035" />}

      <div className={styles.productGrid} data-asset-key="products.tile.grid" data-measurement-id="M-PRODUCTS-021">
        {productRows.map((row, rowIndex) => (
          <div
            className={`${styles.productRow} ${rowIndex === 1 ? styles.productRowMiddle : ''}`}
            data-product-row={rowIndex + 1}
            key={`product-row-${rowIndex + 1}`}
          >
            {row.map((product) => <ProductTile key={product.id} product={product} />)}
          </div>
        ))}
      </div>

      <p className={styles.productStatement} data-content-id="C-PRODUCTS-004" data-measurement-id="M-PRODUCTS-036">
        {statement.lines[0]}<br />
        <strong>{statement.lines[1]}</strong>
      </p>

      <CtaLink
        className={styles.orderPill}
        contentId="C-PRODUCTS-005"
        destinationKey="order"
        external
        measurementId="M-PRODUCTS-037"
      />
      <span className={styles.orderDot} data-asset-key="products.cta-dot" aria-hidden="true" />
    </section>
  )
}
