import { classNames } from './classNames.js'

export function ManifestImage({ alt = '', assetKey, className, decorative = false, measurementId, src, ...imageProps }) {
  if (!src) {
    const informative = !decorative && Boolean(alt)

    return (
      <span
        aria-hidden={informative ? undefined : 'true'}
        aria-label={informative ? alt : undefined}
        className={classNames('manifest-image--pending', decorative && 'decorative-layer', className)}
        data-asset-key={assetKey}
        data-measurement-id={measurementId}
        role={informative ? 'img' : undefined}
      />
    )
  }

  return (
    <img
      {...imageProps}
      alt={decorative ? '' : alt}
      aria-hidden={decorative || undefined}
      className={classNames(decorative && 'decorative-layer', className)}
      data-asset-key={assetKey}
      data-measurement-id={measurementId}
      src={src}
    />
  )
}
