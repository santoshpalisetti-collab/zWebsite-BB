import { getContent } from '../../content/pageContent'
import styles from '../sections/Agent4Sections.module.css'

export function ProductTile({ product }) {
  const productName = product.nameRecordId ? getContent(product.nameRecordId) : null

  return (
    <article
      className={styles.productTile}
      data-product-id={product.id}
      data-product-position={product.position}
      data-measurement-id={product.measurementId}
      data-content-id={product.nameRecordId || undefined}
      aria-label={productName?.value ?? `Product display ${product.position}`}
    >
      {productName && <h3 className={styles.productName}>{productName.value}</h3>}
      {product.position === 1 && (
        <span className={styles.wheatGlyph} data-asset-key="products.tile.wheat-glyph" aria-hidden="true">
          <i /><i /><i /><i />
        </span>
      )}
    </article>
  )
}
