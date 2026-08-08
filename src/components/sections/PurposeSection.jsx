import { externalLinks } from '../../config/externalLinks'
import { getContent } from '../../content/pageContent'
import { assetFor } from './sectionAsset'
import './PurposeSection.css'

const PurposeImage = ({ assetKey, alt = '', className, measurementId }) => {
  const source = assetFor(assetKey)
  return source
    ? <img className={className} src={source} alt={alt} data-asset-key={assetKey} data-measurement-id={measurementId} />
    : <span className={`${className} purpose__asset-pending`} aria-hidden="true" data-asset-key={assetKey} data-measurement-id={measurementId} />
}

const Lines = ({ record }) => record.lines.map((line) => <span key={line}>{line}</span>)

const OrderCta = ({ record, className, measurementId, dotAssetKey }) => {
  const OrderElement = externalLinks.order.href ? 'a' : 'span'
  return (
    <OrderElement
      className={`${className}${externalLinks.order.href ? '' : ' purpose__cta--disabled'}`}
      href={externalLinks.order.href || undefined}
      aria-disabled={externalLinks.order.href ? undefined : 'true'}
      data-content-id={record.id}
      data-measurement-id={measurementId}
    >
      <span className="purpose__cta-dot" aria-hidden="true" data-asset-key={dotAssetKey} />{record.value}
    </OrderElement>
  )
}

export default function PurposeSection() {
  const content = Object.fromEntries(
    Array.from({ length: 14 }, (_, index) => {
      const id = `C-PURPOSE-${String(index + 1).padStart(3, '0')}`
      return [id, getContent(id)]
    }),
  )

  return (
    <section id="purpose" className="purpose" aria-labelledby="purpose-title" data-measurement-id="M-PURPOSE-010">
      <span className="purpose__boundary-trace" aria-hidden="true" data-measurement-id="M-PURPOSE-001" />
      <div className="purpose__title-composition">
        <span className="purpose__title-envelope-trace" aria-hidden="true" data-measurement-id="M-PURPOSE-020" />
        <p className="purpose__vertical purpose__vertical--upper" data-content-id="C-PURPOSE-001">{content['C-PURPOSE-001'].value}</p>
        <PurposeImage assetKey="purpose.illustration.eater.left" className="purpose__eater" />
        <PurposeImage assetKey="purpose.illustration.baker-scale.right" className="purpose__baker-scale" />
        <PurposeImage assetKey="purpose.mark.green-loop" className="purpose__green-loop" />
        <h2 id="purpose-title" className="purpose__title" data-content-id="C-PURPOSE-002"><Lines record={content['C-PURPOSE-002']} /></h2>
        <p className="purpose__title-support" data-content-id="C-PURPOSE-003"><Lines record={content['C-PURPOSE-003']} /></p>
        <p className="purpose__title-continuation" data-content-id="C-PURPOSE-004"><Lines record={content['C-PURPOSE-004']} /></p>
        <span className="purpose__underline" data-asset-key="purpose.heading.underline" aria-hidden="true" />
      </div>

      <div className="purpose__editorial">
        <PurposeImage assetKey="purpose.bread" alt="Fresh bread being sliced on a wooden board" className="purpose__bread" measurementId="M-PURPOSE-021" />
        <PurposeImage assetKey="purpose.granola" alt="Tray of freshly baked granola" className="purpose__granola" measurementId="M-PURPOSE-022" />
        <PurposeImage assetKey="purpose.mark.vegetarian" className="purpose__vegetarian" />
        <PurposeImage assetKey="purpose.brownie" alt="Chocolate brownies on a plate" className="purpose__brownie" measurementId="M-PURPOSE-023" />
        <p className="purpose__vertical purpose__vertical--brownie" data-content-id="C-PURPOSE-005">{content['C-PURPOSE-005'].value}</p>
        <OrderCta record={content['C-PURPOSE-006']} className="purpose__cta purpose__cta--bread" measurementId="M-PURPOSE-024" />
        <p className="purpose__caption purpose__caption--bread purpose__temporary-crop-copy" data-content-id="C-PURPOSE-007">{content['C-PURPOSE-007'].value}</p>
        <p className="purpose__caption purpose__caption--brownie purpose__temporary-crop-copy" data-content-id="C-PURPOSE-008">{content['C-PURPOSE-008'].value}</p>
      </div>

      <div id="values" className="purpose__principles">
        <p className="purpose__principles-lead" data-content-id="C-PURPOSE-009" data-measurement-id="M-PURPOSE-025"><Lines record={content['C-PURPOSE-009']} /></p>
        <p className="purpose__vertical purpose__vertical--lower" data-content-id="C-PURPOSE-012">{content['C-PURPOSE-012'].value}</p>
        <div className="purpose__lower-left" data-measurement-id="M-PURPOSE-026">
          <PurposeImage assetKey="purpose.blondie.left" className="purpose__blondie" />
          <PurposeImage assetKey="purpose.brownie.right" className="purpose__brownie-small" />
        </div>
        <p className="purpose__support-copy purpose__temporary-crop-copy" data-content-id="C-PURPOSE-013"><Lines record={content['C-PURPOSE-013']} /></p>
        <OrderCta record={content['C-PURPOSE-014']} className="purpose__cta purpose__cta--lower" measurementId="M-PURPOSE-028" dotAssetKey="purpose.cta-dot" />
        <div className="purpose__lower-right" data-measurement-id="M-PURPOSE-027">
          <p className="purpose__body" data-content-id="C-PURPOSE-010"><Lines record={content['C-PURPOSE-010']} /></p>
          <p className="purpose__emphasis purpose__temporary-crop-copy" data-content-id="C-PURPOSE-011">{content['C-PURPOSE-011'].value}</p>
          <PurposeImage assetKey="purpose.cookie" alt="Stack of freshly baked cookies" className="purpose__cookie" />
          <PurposeImage assetKey="purpose.biscotti" alt="Biscotti in a small cup" className="purpose__biscotti" />
        </div>
      </div>
    </section>
  )
}
